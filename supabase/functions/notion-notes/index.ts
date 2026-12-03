// Supabase Edge Function: reads the "CompTIA Security+ Notebook" from Notion and returns it as
// sections the site can show. Only signed-in users can call it: the gateway checks the JWT, and
// the function then asks Supabase Auth who the token belongs to, so the public anon key alone
// (which is also a valid JWT) is refused.
//
// Secrets (Supabase dashboard → Edge Functions → Secrets):
//   NOTION_TOKEN      the Notion integration's secret (the notebook page must be shared with it)
//   NOTION_ROOT_PAGE  optional; defaults to the notebook's page id below
//
// Notebook layout it expects (the way the notebook is already written):
//   root page:  "## Exam Watchlist" followed by a bulleted list, and one child page per day
//   day page:   title "Day N — Name", a first callout "Day N in one sentence: ...",
//               then one "## heading" per section (e.g. "## 4. Authorization Models ⭐ ...").

const ROOT = Deno.env.get("NOTION_ROOT_PAGE") ?? "3fc3f5d2-676a-81e4-a7cb-d0dd72d1d036";
const TOKEN = Deno.env.get("NOTION_TOKEN") ?? "";
const CACHE_MS = 5 * 60 * 1000;

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const ANON = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
// Sites allowed to call this from a browser. Add the new address here if the site moves.
const ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "https://lectern-secplus.vercel.app,https://mjean1968.github.io,http://localhost:8765").split(",").map((o) => o.trim());

function corsFor(req: Request) {
  const o = req.headers.get("Origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Vary": "Origin",
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
}

// A real signed-in user, not just the public anon key.
async function isUser(req: Request): Promise<boolean> {
  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return false;
  const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { Authorization: auth, apikey: ANON } });
  if (!r.ok) return false;
  const u = await r.json().catch(() => null);
  return !!(u && u.id && u.role === "authenticated");
}

let cache: { at: number; body: string } | null = null;

// deno-lint-ignore no-explicit-any
type Block = any;

async function notion(path: string): Promise<Block> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await fetch("https://api.notion.com/v1/" + path, {
      headers: { Authorization: `Bearer ${TOKEN}`, "Notion-Version": "2022-06-28" },
    });
    if (r.status === 429) { await new Promise((res) => setTimeout(res, 800 * (attempt + 1))); continue; }
    if (!r.ok) throw new Error(`Notion ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return r.json();
  }
  throw new Error("Notion rate limit");
}

async function children(id: string): Promise<Block[]> {
  const out: Block[] = [];
  let cursor: string | undefined;
  do {
    const j = await notion(`blocks/${id}/children?page_size=100${cursor ? "&start_cursor=" + cursor : ""}`);
    out.push(...j.results);
    cursor = j.has_more ? j.next_cursor : undefined;
  } while (cursor);
  // fetch nested children (lists, tables, toggles, callouts with content) in parallel
  await Promise.all(out.map(async (b) => {
    if (b.has_children && b.type !== "child_page" && b.type !== "child_database") b._kids = await children(b.id);
  }));
  return out;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
const plain = (rt: Block[] = []) => rt.map((t) => t.plain_text).join("");

function rich(rt: Block[] = []): string {
  return rt.map((t) => {
    let s = esc(t.plain_text).replace(/\n/g, "<br>");
    const a = t.annotations || {};
    if (a.code) s = `<code>${s}</code>`;
    if (a.bold) s = `<b>${s}</b>`;
    if (a.italic) s = `<i>${s}</i>`;
    if (a.strikethrough) s = `<s>${s}</s>`;
    if (a.underline) s = `<u>${s}</u>`;
    const href = t.href || t.text?.link?.url;
    if (href && /^https?:/.test(href)) s = `<a href="${esc(href)}" target="_blank" rel="noopener">${s}</a>`;
    return s;
  }).join("");
}

function calloutClass(color = "") {
  if (color.startsWith("yellow") || color.startsWith("orange")) return "callout tip";
  if (color.startsWith("blue") || color.startsWith("purple")) return "callout info";
  if (color.startsWith("red") || color.startsWith("pink")) return "callout warn";
  return "callout";
}

// The site draws its own line icons instead of emoji: map a callout's emoji to an icon name.
function iconFor(emoji = "", color = "") {
  const m: [RegExp, string][] = [
    [/🧠|💡|✨/u, "bulb"], [/⚠|❗|🚨|⛔|🛑/u, "alert"], [/⭐|🌟/u, "star"], [/🎯/u, "target"],
    [/🔑|🗝/u, "key"], [/🔒|🔐|🛡/u, "lock"], [/📌|📍/u, "pin"], [/📝|✏|🖊/u, "pencil"],
    [/✅|✔/u, "check"], [/❌|✖/u, "x"], [/⏱|⏰|🕒/u, "timer"], [/📊|📈/u, "chart"], [/📚|📖/u, "book"],
  ];
  for (const [re, name] of m) if (re.test(emoji)) return name;
  if (color.startsWith("yellow") || color.startsWith("orange")) return "bulb";
  if (color.startsWith("red") || color.startsWith("pink")) return "alert";
  return "info";
}
const noEmoji = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{FE0F}]/gu, "").replace(/\s{2,}/g, " ").trim();

function render(blocks: Block[] = []): string {
  let html = "";
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i], t = b.type, v = b[t] || {};
    if (t === "bulleted_list_item" || t === "numbered_list_item") {
      const tag = t === "bulleted_list_item" ? "ul" : "ol";
      html += `<${tag}>`;
      while (i < blocks.length && blocks[i].type === t) {
        const li = blocks[i];
        html += `<li>${rich(li[t].rich_text)}${render(li._kids)}</li>`;
        i++;
      }
      i--;
      html += `</${tag}>`;
      continue;
    }
    switch (t) {
      case "paragraph": { const r = rich(v.rich_text); html += r ? `<p>${r}</p>` : ""; html += render(b._kids); break; }
      case "heading_1": case "heading_2": case "heading_3": html += `<h3>${rich(v.rich_text)}</h3>`; break;
      case "callout": {
        const ic = iconFor(v.icon?.type === "emoji" ? v.icon.emoji : "", v.color);
        html += `<div class="${calloutClass(v.color)}"><span class="ci" data-i="${ic}"></span><div class="cb">${rich(v.rich_text)}${render(b._kids)}</div></div>`;
        break;
      }
      case "quote": html += `<div class="callout">${rich(v.rich_text)}${render(b._kids)}</div>`; break;
      case "code": {
        const code = esc(plain(v.rich_text));
        html += v.language === "mermaid" ? `<pre class="mermaid">${code}</pre>` : `<pre>${code}</pre>`;
        break;
      }
      case "divider": html += "<hr>"; break;
      case "toggle": html += `<details><summary>${rich(v.rich_text)}</summary>${render(b._kids)}</details>`; break;
      case "to_do": html += `<p class="todo${v.checked ? " done" : ""}">${rich(v.rich_text)}</p>`; break;
      case "image": {
        const url = v.type === "external" ? v.external.url : v.file?.url;
        if (url) html += `<img src="${esc(url)}" alt="${esc(plain(v.caption))}" loading="lazy">`;
        break;
      }
      case "table": {
        const rows: Block[] = b._kids || [];
        html += "<table>" + rows.map((r, ri) => {
          const tag = ri === 0 && v.has_column_header ? "th" : "td";
          return "<tr>" + r.table_row.cells.map((c: Block[], ci: number) =>
            `<${ci === 0 && v.has_row_header ? "th" : tag}>${rich(c)}</${ci === 0 && v.has_row_header ? "th" : tag}>`).join("") + "</tr>";
        }).join("") + "</table>";
        break;
      }
      case "column_list": html += (b._kids || []).map((c: Block) => render(c._kids)).join(""); break;
      case "synced_block": html += render(b._kids); break;
      default: break; // table_of_contents, child pages, embeds, etc. are skipped
    }
  }
  return html;
}

async function build() {
  const root = await children(ROOT);

  // Exam Watchlist: bullets after the "Exam Watchlist" heading
  const watchlist: string[] = [];
  let inWatch = false;
  for (const b of root) {
    if (b.type.startsWith("heading_")) inWatch = /watchlist/i.test(plain(b[b.type].rich_text));
    else if (inWatch && b.type === "bulleted_list_item") watchlist.push(noEmoji(rich(b.bulleted_list_item.rich_text)));
  }

  const dayPages = root.filter((b) => b.type === "child_page")
    .map((b) => ({ id: b.id, title: b.child_page.title as string, m: (b.child_page.title as string).match(/Day\s*(\d+)\s*[—–-]\s*(.+)/i) }))
    .filter((p) => p.m);

  const days: Record<number, { name: string; summary: string }> = {};
  const sections: Block[] = [];

  await Promise.all(dayPages.map(async (p) => {
    const day = Number(p.m![1]), name = p.m![2].trim();
    const blocks = await children(p.id);
    let summary = "";
    const secs: Block[] = [];
    let cur: Block | null = null;
    for (const b of blocks) {
      if (b.type === "heading_2" || b.type === "heading_1") {
        const raw = plain(b[b.type].rich_text).trim();
        const num = raw.match(/^(\d+)\.\s*/);
        const fixes = /corrected/i.test(raw);
        const title = noEmoji(raw.replace(/^\d+\.\s*/, "").replace(/\s*⭐.*$/, ""));
        cur = { day, num: num ? Number(num[1]) : null, fixes, title, w: raw.includes("⭐"), blocks: [] };
        secs.push(cur);
      } else if (!cur) {
        if (b.type === "callout" && !summary) summary = plain(b.callout.rich_text).replace(/^.*?in one sentence:\s*/i, "");
      } else cur.blocks.push(b);
    }
    days[day] = { name, summary };
    secs.forEach((s, i) => sections.push({ day, order: i, num: s.num, fixes: s.fixes, title: s.title, w: s.w, html: render(s.blocks) }));
  }));

  sections.sort((a, b) => a.day - b.day || a.order - b.order);
  return { updated: new Date().toISOString(), days, sections, watchlist };
}

Deno.serve(async (req) => {
  const cors = corsFor(req);
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });
  if (!(await isUser(req))) return new Response(JSON.stringify({ error: "Sign in to see your notes" }), { status: 401, headers: { ...cors, "Content-Type": "application/json" } });
  if (!TOKEN) return new Response(JSON.stringify({ error: "NOTION_TOKEN secret is not set" }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  try {
    const fresh = new URL(req.url).searchParams.has("fresh");
    if (!cache || fresh || Date.now() - cache.at > CACHE_MS) cache = { at: Date.now(), body: JSON.stringify(await build()) };
    return new Response(cache.body, { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (e) {
    if (cache) return new Response(cache.body, { headers: { ...cors, "Content-Type": "application/json", "X-Stale": "1" } });
    console.error(e);
    return new Response(JSON.stringify({ error: "Couldn't reach Notion right now" }), { status: 502, headers: { ...cors, "Content-Type": "application/json" } });
  }
});
