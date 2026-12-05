// Supabase Edge Function: the AI side of the study hub, powered by Claude.
//
//   POST { action: "chat",     messages: [{role, content}], section?: string }  → streamed plain text
//   POST { action: "lesson",   title, text }                                    → { script: [paragraphs] }
//   POST { action: "generate", items: [...] }                                   → { questions: [...] }
//
// Only signed-in users can call it (the anon key alone is refused), only from the allowed sites,
// and each account has a soft daily limit per action (kept in memory).
//
// Secret (Supabase dashboard → Edge Functions → Secrets):
//   ANTHROPIC_API_KEY   your Claude API key (console.anthropic.com → API keys)

import Anthropic from "npm:@anthropic-ai/sdk";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const ANON = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
const ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "https://lectern-secplus.vercel.app,https://mjean1968.github.io,http://localhost:8765").split(",").map((o) => o.trim());
const MODEL = "claude-opus-5-5";
// Requests per account per day.
const LIMITS: Record<string, number> = { chat: 150, lesson: 40, generate: 60 };

// Created on first use, so the function still starts (and says what's missing) before the key is set.
let _client: Anthropic | null = null;
const client = { get beta() { return (_client ??= new Anthropic()).beta; } }; // reads ANTHROPIC_API_KEY

function cors(req: Request) {
  const o = req.headers.get("Origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
}
const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

// A real signed-in user (not just the public anon key). Returns their user id, or "".
async function userOf(req: Request): Promise<string> {
  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return "";
  const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { Authorization: auth, apikey: ANON } });
  if (!r.ok) return "";
  const u = await r.json().catch(() => null);
  return u && u.id && u.role === "authenticated" ? String(u.id) : "";
}

// Simple daily limit per account, kept in memory (no database needed). It resets when the
// function restarts, so it's a soft guard against runaway use, not an exact count.
const usage = new Map<string, number>();
function underLimit(uid: string, kind: string): boolean {
  const key = `${new Date().toISOString().slice(0, 10)}|${uid}|${kind}`;
  if (usage.size > 5000) usage.clear();
  const n = (usage.get(key) ?? 0) + 1;
  usage.set(key, n);
  return n <= LIMITS[kind];
}

const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

const TUTOR = `You are a CompTIA Security+ (SY0-701) instructor helping one student prepare for the exam.
Teach clearly and accurately, the way a good classroom instructor would: plain language, concrete
real-world examples, and the exam angle (what CompTIA tends to ask, common distractors, keywords that
point to the right answer). Correct the student kindly if they have something wrong. If a question is
outside Security+, answer briefly and steer back to the exam. Never claim to know actual exam questions:
CompTIA exam content is confidential, so you write original examples instead.`;

const fallback = { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" } as const;

// ── chat: streamed answer ──
async function chat(req: Request, body: Record<string, unknown>) {
  const raw = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
  const messages = raw
    .filter((m: { role?: string }) => m && (m.role === "user" || m.role === "assistant"))
    .map((m: { role: "user" | "assistant"; content: string }) => ({ role: m.role, content: clip(m.content, 4000) }))
    .filter((m) => m.content.trim());
  if (!messages.length || messages[messages.length - 1].role !== "user") return json(req, { error: "Ask a question." }, 400);
  const section = clip(body.section, 200);
  const system = TUTOR + `\n\nAnswer in a chat window: keep it focused (usually under 250 words), use short paragraphs, and use
**bold** and simple "- " bullet lists only when they help. No tables or headings.` + (section ? `\nThe student is currently reading the notes section: "${section}".` : "");

  const stream = client.beta.messages.stream({
    model: MODEL, max_tokens: 4000, system, messages,
    output_config: { effort: "low" },
    ...fallback,
  });
  const enc = new TextEncoder();
  const out = new ReadableStream({
    async start(ctrl) {
      try {
        for await (const ev of stream) {
          if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") ctrl.enqueue(enc.encode(ev.delta.text));
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") ctrl.enqueue(enc.encode("\n\n(I can't help with that one. Try asking it a different way.)"));
      } catch (e) {
        console.error("chat", e);
        ctrl.enqueue(enc.encode("\n\n(Something went wrong on the AI side. Try again in a moment.)"));
      }
      ctrl.close();
    },
  });
  return new Response(out, { headers: { ...cors(req), "Content-Type": "text/plain; charset=utf-8" } });
}

// Runs a request that must return JSON matching `schema`.
async function structured(system: string, user: string, schema: Record<string, unknown>, maxTokens: number) {
  const stream = client.beta.messages.stream({
    model: MODEL, max_tokens: maxTokens, system,
    messages: [{ role: "user", content: user }],
    output_config: { effort: "medium", format: { type: "json_schema", schema } },
    ...fallback,
  });
  const msg = await stream.finalMessage();
  if (msg.stop_reason === "refusal") throw new Error("The AI declined this request.");
  if (msg.stop_reason === "max_tokens") throw new Error("The AI's answer was cut off. Try again.");
  const text = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  return JSON.parse(text);
}

// ── lesson: a spoken class for one notes section ──
async function lesson(req: Request, body: Record<string, unknown>) {
  const title = clip(body.title, 200), text = clip(body.text, 20000);
  if (!title || !text.trim()) return json(req, { error: "No notes to teach from." }, 400);
  const system = TUTOR + `

You are now writing the SCRIPT for a spoken class that will be read aloud by a text-to-speech voice.
Don't read the notes back. Teach the material like a live class: open with why this topic matters,
explain each idea in your own words with analogies and real-world scenarios, connect ideas to each
other, call out exam traps and memory tricks, pose a quick "pause and think" question now and then and
answer it, and finish with a short recap of what to remember for the exam.
The goal is passing SY0-701: if the notes get something wrong, teach the correct version (and say so
briefly), and add anything the exam commonly tests on this topic that the notes leave out.
Write for the ear: conversational sentences, no markdown, no bullet symbols, no emoji, no URLs, spell
out symbols ("and" not "&"). Say acronyms the way an instructor would the first time, then use them.
Aim for roughly 6 to 10 minutes of speech (about 900 to 1500 words), split into 8 to 20 paragraphs.`;
  const out = await structured(system, `Section: ${title}\n\nThe student's notes for this section:\n\n${text}`, {
    type: "object",
    properties: { script: { type: "array", items: { type: "string" } } },
    required: ["script"],
    additionalProperties: false,
  }, 12000);
  return json(req, { script: (out.script || []).map((p: string) => clip(p, 3000)).filter((p: string) => p.trim()) });
}

// ── generate: brand-new exam questions, or rewordings of ones the student has seen ──
// items: [{ mode: "new", topic, notes? } | { mode: "reword", topic, q, c, e, n? }], at most 12 per call.
async function generate(req: Request, body: Record<string, unknown>) {
  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 12).map((it: Record<string, unknown>) => ({
    mode: it.mode === "reword" ? "reword" : "new",
    topic: clip(it.topic, 80),
    notes: clip(it.notes, 3000),
    q: clip(it.q, 800),
    c: Array.isArray(it.c) ? it.c.slice(0, 6).map((x) => clip(x, 300)) : [],
    e: clip(it.e, 800),
    n: it.n === 2 ? 2 : 1,
  }));
  if (!items.length) return json(req, { error: "Nothing to generate." }, 400);
  const avoid = (Array.isArray(body.avoid) ? body.avoid : []).slice(0, 60).map((s: unknown) => "- " + clip(s, 200)).join("\n");

  const system = TUTOR + `

You now write ORIGINAL multiple-choice practice questions in the style of the SY0-701 exam: mostly short
scenarios ("A security analyst notices...", "Which of the following BEST..."), four answer choices,
plausible distractors drawn from related concepts, exactly one defensible correct answer (or exactly two
when asked for a "choose two"). Vary question shapes: scenario, definition-in-context, "which is NOT",
"MOST likely", "FIRST step", comparing two similar terms. Never copy real exam items.

For each requested item, in the same order:
- mode "new": write a fresh question on that topic aimed at what the real SY0-701 exam is MOST likely to
  ask about it under the official objectives, not only what the notes say. The student's goal is to pass
  the exam, so favor high-yield material: commonly confused term pairs, "BEST/MOST likely/FIRST" judgment
  calls, attack-to-defense matching, and scenario identification. The notes excerpt shows what the student
  studied; go beyond it when the exam would. If the notes contain an error, write the question on the
  correct fact. It must not resemble the "already used" questions listed.
- mode "reword": write a question that tests the SAME concept and has the SAME correct idea as the
  original, but is reworded so it looks different: a new scenario or framing, reordered or rephrased
  choices, and different distractors where sensible. It should feel like a trickier cousin of the
  original, not a copy, while staying fair.
Output fields: q (the question), c (the choices, with the correct choice or choices FIRST; they are
shuffled before display), n (1, or 2 for "choose two"), e (a 1 to 3 sentence explanation of why the
answer is right and why the tempting distractor is wrong).`;

  const lines = items.map((it, i) => it.mode === "reword"
    ? `${i + 1}. mode: reword | topic: ${it.topic}\n   original question: ${it.q}\n   original choices (correct first, ${it.n} correct): ${it.c.join(" | ")}\n   original explanation: ${it.e}`
    : `${i + 1}. mode: new | topic: ${it.topic}${it.n === 2 ? " | make it a choose-two" : ""}${it.notes ? `\n   notes excerpt: ${it.notes.replace(/\s+/g, " ")}` : ""}`).join("\n\n");
  const user = `Write ${items.length} questions, one per item below.\n\n${lines}${avoid ? `\n\nAlready used, don't repeat these:\n${avoid}` : ""}`;

  const out = await structured(system, user, {
    type: "object",
    properties: {
      questions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            q: { type: "string" },
            c: { type: "array", items: { type: "string" } },
            n: { type: "integer" },
            e: { type: "string" },
          },
          required: ["q", "c", "n", "e"],
          additionalProperties: false,
        },
      },
    },
    required: ["questions"],
    additionalProperties: false,
  }, 16000);

  const qs = (out.questions || []).slice(0, items.length).map((x: { q: string; c: string[]; n: number; e: string }) => ({
    q: clip(x.q, 800), c: (x.c || []).slice(0, 6).map((s) => clip(s, 300)), n: x.n === 2 ? 2 : 1, e: clip(x.e, 1000),
  })).filter((x: { q: string; c: string[]; n: number }) => x.q && x.c.length >= 3 && x.c.length > x.n);
  return json(req, { questions: qs });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  const origin = req.headers.get("Origin");
  if (origin && !ORIGINS.includes(origin)) return json(req, { error: "Not allowed from this site." }, 403);
  if (!Deno.env.get("ANTHROPIC_API_KEY")) return json(req, { error: "The AI isn't set up yet: add the ANTHROPIC_API_KEY secret in Supabase." }, 503);
  const uid = await userOf(req);
  if (!uid) return json(req, { error: "Sign in first." }, 401);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  const action = String(body.action || "");
  if (!(action in LIMITS)) return json(req, { error: "Unknown action." }, 400);
  if (!underLimit(uid, action)) return json(req, { error: `You've hit today's limit for this AI feature (${LIMITS[action]}/day). It resets tomorrow.` }, 429);

  try {
    if (action === "chat") return await chat(req, body);
    if (action === "lesson") return await lesson(req, body);
    return await generate(req, body);
  } catch (e) {
    console.error(action, e);
    return json(req, { error: e instanceof Error ? e.message : "The AI request failed." }, 502);
  }
});
