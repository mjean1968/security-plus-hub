// AI tutor: (1) an audio CLASS for each notes section: Claude writes a lecture that teaches the
// section (not a read-aloud), and the device's voice speaks it; (2) a chat box for any Security+
// question. Both can be turned off in Settings, and the class can be stopped at any time.
// The voice is the browser's built-in speech (no audio leaves the device). The AI runs in the
// "tutor" Supabase function.
window.makeTutor = ctx => {
"use strict";
const { icon, esc, load, save } = ctx;
const $ = (s, r = document) => r.querySelector(s);
const synth = window.speechSynthesis;
const LESSON_KEY = "secplus-lesson-cache-v1", CHAT_KEY = "secplus-chat-v1";

// ═════════════ voice ═════════════
// Voices are ranked by how human they sound. The best free ones are built into the browser or OS:
// Edge's "Online (Natural)" voices (Ava, Andrew, Emma, Brian...), Apple's Premium/Enhanced voices,
// and Google's voices in Chrome. The old desktop voices (David, Zira, Mark) sound robotic.
const ROBOT = /\b(david|zira|mark|hazel|george|susan|james|catherine|linda|richard|sean|heera|ravi)\b(?!.*natural)|desktop|espeak|compact|fred|albert|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|kathy|ralph/i;
function score(v) {
  const n = v.name;
  let s = 0;
  if (/natural|neural/i.test(n)) s += 100;           // Edge online neural voices
  if (/premium/i.test(n)) s += 90;                   // Apple downloaded voices
  if (/enhanced|siri/i.test(n)) s += 70;
  if (/^google/i.test(n)) s += 40;                   // Chrome's voices
  if (/\b(ava|andrew|emma|brian|jenny|aria|guy|michelle|christopher|eric|steffan|roger|zoe|evan|nathan|samantha|allison|tom|serena)\b/i.test(n)) s += 15;
  if (/en-US/i.test(v.lang)) s += 5;
  if (ROBOT.test(n)) s -= 200;
  return s;
}
const voices = () => (synth ? synth.getVoices() : []).filter(v => /^en(-|_|$)/i.test(v.lang)).sort((a, b) => score(b) - score(a));
const goodVoices = () => voices().filter(v => score(v) > 0);
function pickVoice() {
  const vs = voices(), want = ctx.settings().voice;
  return vs.find(v => v.name === want) || vs[0] || null;
}
if (synth) synth.onvoiceschanged = () => { const sel = $("#setVoice"); if (sel) sel.closest(".voicebox").outerHTML = voiceSelectHTML(); bindVoiceSelect(); };
const UA = navigator.userAgent, IS_EDGE = /Edg\//.test(UA), IS_APPLE = /Mac|iPhone|iPad/.test(UA);
function voiceTip() {
  if (goodVoices().some(v => score(v) >= 90)) return "";
  if (IS_APPLE) return `For a much more human voice: open <b>Settings → Accessibility → Spoken Content → Voices → English</b> (on a Mac: System Settings → Accessibility → Spoken Content → System voice → Manage Voices) and download a <b>Premium</b> voice such as Ava or Zoe. Then pick it here.`;
  if (!IS_EDGE) return `For a much more human voice, open this site in <b>Microsoft Edge</b> (it's already on your Windows PC). Edge has free natural voices like Ava, Andrew, and Emma that sound like real people. Chrome only has the robotic ones.`;
  return "";
}
function voiceSelectHTML() {
  if (!synth) return `<span class="hint">This browser can't speak. Try Edge, Safari, or Chrome.</span>`;
  const vs = voices(), cur = pickVoice(), tip = voiceTip();
  const label = v => esc(v.name.replace(/^Microsoft |^Google /, "").replace(/ Online \(Natural\)/, "").replace(/ - English.*$/, "")) + (score(v) >= 90 ? " ★ natural" : score(v) <= 0 ? " (robotic)" : "");
  return `<span class="voicebox"><select id="setVoice">${vs.map(v => `<option value="${esc(v.name)}"${cur && v.name === cur.name ? " selected" : ""}>${label(v)} · ${esc(v.lang)}</option>`).join("")}</select>${tip ? `<span class="hint voicetip">${tip}</span>` : ""}</span>`;
}
function bindVoiceSelect() { const s = $("#setVoice"); if (s) s.onchange = () => ctx.setSetting("voice", s.value); }
function sayTest() {
  if (!synth) return; synth.cancel();
  const u = new SpeechSynthesisUtterance("Welcome to class. Today we're going to make cryptography make sense.");
  const v = pickVoice(); if (v) u.voice = v; u.rate = ctx.settings().rate || 1; synth.speak(u);
}

// ═════════════ audio class ═════════════
// Each paragraph is spoken sentence by sentence (long utterances get cut off in some browsers).
let L = null; // { id, title, paras, sents: [[...]], p, s, playing, loading, token }
const splitSentences = t => (t.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [t]).map(x => x.trim()).filter(Boolean)
  .flatMap(x => x.length < 260 ? [x] : x.split(/(?<=[,;:])\s+/));

function notesText(s) {
  const d = new DOMParser().parseFromString(s.html, "text/html");
  d.querySelectorAll("li").forEach(li => li.prepend("- "));
  d.querySelectorAll("p,li,h1,h2,h3,h4,tr,div,pre,blockquote").forEach(e => e.append("\n"));
  d.querySelectorAll("td,th").forEach(e => e.append(" | "));
  return (d.body.textContent || "").replace(/\n{3,}/g, "\n\n").trim();
}
const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

// Recorded classes: audio/index.json lists the sections that have a pre-recorded class (natural
// AI voice, same on every browser). Other sections fall back to a live class + the device voice.
let recIndex = null;
const recorded = () => recIndex ||= Promise.resolve().then(() => fetch("audio/index.json", { cache: "no-cache" })).then(r => r.ok ? r.json() : {}).catch(() => ({}));
recorded();

async function startRecorded(s, m) {
  const token = Math.random();
  const audio = new Audio("audio/" + encodeURIComponent(m.id) + ".mp3");
  audio.preload = "auto"; audio.preservesPitch = true; audio.playbackRate = ctx.settings().rate || 1;
  L = { id: s.id, title: s.title, paras: m.paras.map(x => x.text), times: m.paras.map(x => x.t), p: 0, playing: false, loading: false, token, open: false, audio };
  audio.ontimeupdate = () => {
    if (!L || L.token !== token) return;
    let p = 0; while (p + 1 < L.times.length && audio.currentTime >= L.times[p + 1]) p++;
    if (p !== L.p) { L.p = p; drawPlayer(); }
  };
  audio.onended = () => { if (L && L.token === token) { L.playing = false; L.done = true; drawPlayer(); } };
  audio.onerror = () => { if (L && L.token === token) { L.error = "The recorded class couldn't load. Check your connection and try again."; L.playing = false; drawPlayer(); } };
  play();
}

async function startLesson(s) {
  stopLesson();
  const idx = await recorded();
  if (idx[s.id]) return startRecorded(s, idx[s.id]);
  if (!synth) { ctx.toast("This browser can't speak. Try Safari, Chrome, or Edge."); return; }
  const text = notesText(s), key = s.id + ":" + hash(text);
  const token = Math.random();
  L = { id: s.id, title: s.title, paras: [], sents: [], p: 0, s: 0, playing: false, loading: true, token, open: false };
  drawPlayer();
  const cache = load(LESSON_KEY, {});
  let script = cache[key];
  if (!script) {
    try {
      const r = await Cloud.ai("lesson", { title: s.title, text });
      script = r.script;
      const keep = Object.fromEntries(Object.entries({ ...cache, [key]: script }).slice(-25));
      save(LESSON_KEY, keep);
    } catch (e) {
      if (!L || L.token !== token) return;
      L.loading = false; L.error = e.message; drawPlayer(); return;
    }
  }
  if (!L || L.token !== token) return;
  L.paras = script; L.sents = script.map(splitSentences); L.loading = false;
  play();
}
function speakNext() {
  if (!L || !L.playing) return;
  if (L.p >= L.sents.length) { L.playing = false; L.done = true; drawPlayer(); return; }
  const list = L.sents[L.p];
  if (L.s >= list.length) { L.p++; L.s = 0; drawPlayer(); return speakNext(); }
  const u = new SpeechSynthesisUtterance(list[L.s]);
  const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
  u.rate = ctx.settings().rate || 1;
  const token = L.token;
  u.onend = () => { if (L && L.token === token && L.playing && L.utt === u) { L.s++; speakNext(); } };
  u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled" && L && L.token === token && L.utt === u) { L.s++; speakNext(); } };
  L.utt = u; synth.speak(u);
}
function play() {
  if (!L || L.loading) return;
  if (L.audio) {
    if (L.done) { L.audio.currentTime = 0; L.p = 0; L.done = false; }
    L.error = ""; L.playing = true; drawPlayer();
    L.audio.play().catch(() => { if (L) { L.playing = false; drawPlayer(); } });
    return;
  }
  if (L.done) { L.p = 0; L.s = 0; L.done = false; } L.playing = true; synth.cancel(); drawPlayer(); speakNext();
}
function pause() { if (!L) return; L.playing = false; if (L.audio) { L.audio.pause(); drawPlayer(); return; } L.utt = null; synth.cancel(); drawPlayer(); }
function jump(p) {
  if (!L || L.loading) return;
  L.p = Math.max(0, Math.min(L.paras.length - 1, p)); L.done = false;
  if (L.audio) { L.audio.currentTime = L.times[L.p]; if (L.playing) L.audio.play().catch(() => {}); drawPlayer(); return; }
  L.s = 0; L.utt = null; synth.cancel(); if (L.playing) speakNext(); drawPlayer();
}
function stopLesson() { if (L && L.audio) { L.audio.pause(); L.audio.removeAttribute("src"); L.audio.load(); } if (synth) synth.cancel(); L = null; drawPlayer(); }

function drawPlayer() {
  let bar = $("#lessonBar");
  if (!L) { if (bar) bar.remove(); document.body.classList.remove("has-player"); syncNoteButton(); return; }
  if (!bar) { bar = document.createElement("div"); bar.id = "lessonBar"; bar.className = "lessonbar"; $("#app").appendChild(bar); }
  document.body.classList.add("has-player");
  const n = L.paras.length;
  const rate = ctx.settings().rate || 1;
  bar.innerHTML = `
    ${L.open && n ? `<div class="lbtrans" id="lbTrans">${L.paras.map((p, i) => `<p data-p="${i}" class="${i === L.p ? "on" : ""}">${esc(p)}</p>`).join("")}</div>` : ""}
    <div class="lbrow">
      <span class="lbic">${icon("headphones")}</span>
      <div class="lbtitle"><b>Class: ${esc(L.title)}</b><span class="hint">${L.loading ? "Your instructor is preparing the class. This takes about 20 to 40 seconds the first time." : L.error ? esc(L.error) : L.done ? "Class finished. Press play to hear it again." : `Part ${L.p + 1} of ${n}${L.playing ? "" : " · paused"}`}${!L.audio && !L.loading && !L.error && pickVoice() && score(pickVoice()) < 90 ? ` · <a href="#/settings">Voice sounds robotic? Get a natural one</a>` : ""}</span>
        ${n ? `<div class="prog lbprog"><div style="width:${(L.p + (L.done ? 1 : 0)) / n * 100}%"></div></div>` : ""}</div>
      <div class="lbbtns">
        ${L.loading ? `<span class="spin" aria-label="Loading"></span>` : L.error ? `<button class="btn ghost" id="lbRetry" type="button">Try again</button>` : `
        <button class="ib" id="lbPrev" type="button" aria-label="Previous part" ${L.p === 0 ? "disabled" : ""}>${icon("left")}</button>
        <button class="ib big" id="lbPlay" type="button" aria-label="${L.playing ? "Pause" : "Play"}">${icon(L.playing ? "pause" : "play")}</button>
        <button class="ib" id="lbNext" type="button" aria-label="Next part" ${L.p >= n - 1 ? "disabled" : ""}>${icon("right")}</button>
        <select id="lbRate" aria-label="Speed">${[0.8, 0.9, 1, 1.1, 1.25, 1.5].map(r => `<option value="${r}"${r === rate ? " selected" : ""}>${r}×</option>`).join("")}</select>
        <button class="ib" id="lbText" type="button" aria-label="Show transcript" aria-pressed="${!!L.open}">${icon("book")}</button>`}
        <button class="ib" id="lbClose" type="button" aria-label="Stop the class">${icon("x")}</button>
      </div>
    </div>`;
  const on = (id, fn) => { const b = $("#" + id, bar); if (b) b.onclick = fn; };
  on("lbPlay", () => L.playing ? pause() : play());
  on("lbPrev", () => jump(L.p - 1));
  on("lbNext", () => jump(L.p + 1));
  on("lbClose", stopLesson);
  on("lbText", () => { L.open = !L.open; drawPlayer(); });
  on("lbRetry", () => { const s = ctx.section(L.id); if (s) startLesson(s); });
  const rs = $("#lbRate", bar); if (rs) rs.onchange = () => { ctx.setSetting("rate", +rs.value); if (L.audio) L.audio.playbackRate = +rs.value; else if (L.playing) { L.utt = null; synth.cancel(); speakNext(); } };
  const tr = $("#lbTrans", bar);
  if (tr) { tr.querySelectorAll("p").forEach(p => p.onclick = () => { if (!L.playing) L.playing = true; jump(+p.dataset.p); }); const cur = tr.querySelector("p.on"); if (cur) cur.scrollIntoView({ block: "nearest" }); }
  syncNoteButton();
}
function syncNoteButton() {
  document.querySelectorAll("[data-lesson]").forEach(b => {
    const mine = L && L.id === b.dataset.lesson;
    b.innerHTML = mine ? `${icon("stop")} Stop the class` : `${icon("headphones")} Listen to the class`;
    b.classList.toggle("on", !!mine);
  });
}

// ═════════════ chat ═════════════
let chat = { open: false, busy: false, msgs: load(CHAT_KEY, []) };
const saveChat = () => save(CHAT_KEY, chat.msgs.slice(-30));

// Small, safe markdown: everything is escaped first, then **bold**, `code`, and lists.
function md(t) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>");
  const out = []; let list = null;
  for (const raw of t.split("\n")) {
    const line = raw.trimEnd(), ul = line.match(/^\s*[-*•]\s+(.*)/), ol = line.match(/^\s*\d+[.)]\s+(.*)/);
    if (ul || ol) {
      const kind = ul ? "ul" : "ol";
      if (!list || list.kind !== kind) { if (list) out.push(`</${list.kind}>`); list = { kind }; out.push(`<${kind}>`); }
      out.push(`<li>${inline((ul || ol)[1])}</li>`); continue;
    }
    if (list) { out.push(`</${list.kind}>`); list = null; }
    if (line.trim()) out.push(`<p>${inline(line.replace(/^#+\s*/, ""))}</p>`);
  }
  if (list) out.push(`</${list.kind}>`);
  return out.join("");
}

function drawChat() {
  let fab = $("#chatFab"), panel = $("#chatPanel");
  if (!ctx.settings().aiChat) { if (fab) fab.remove(); if (panel) panel.remove(); return; }
  if (!fab) {
    fab = document.createElement("button"); fab.id = "chatFab"; fab.type = "button"; fab.className = "chatfab";
    fab.onclick = () => { chat.open = !chat.open; drawChat(); if (chat.open) setTimeout(() => { const i = $("#chatIn"); if (i) i.focus(); }, 30); };
    $("#app").appendChild(fab);
  }
  fab.innerHTML = chat.open ? icon("x") : `${icon("chat")}<span>Ask the tutor</span>`;
  fab.setAttribute("aria-label", chat.open ? "Close the tutor chat" : "Ask the AI tutor a question");
  fab.classList.toggle("open", chat.open);
  if (!chat.open) { if (panel) panel.remove(); return; }
  if (!panel) { panel = document.createElement("section"); panel.id = "chatPanel"; panel.className = "chatpanel"; panel.setAttribute("aria-label", "AI tutor chat"); $("#app").appendChild(panel); }
  const blocked = ctx.blocked();
  const sec = ctx.currentSection();
  panel.innerHTML = `
    <div class="between chathead"><div><b class="ih">${icon("chat")} AI tutor</b><div class="hint">Ask anything about Security+ SY0-701${sec ? ` · reading <b>${esc(sec.title)}</b>` : ""}</div></div>
      ${chat.msgs.length ? `<button class="btn ghost" id="chatClear" type="button">Clear</button>` : ""}</div>
    <div class="chatlog" id="chatLog">${chat.msgs.length ? chat.msgs.map(m => `<div class="msg ${m.role}">${m.role === "user" ? esc(m.content).replace(/\n/g, "<br>") : md(m.content)}</div>`).join("")
      : `<div class="chatempty"><p class="muted">Try one of these:</p>${["What's the difference between IDS and IPS?", "Explain PKI like I'm new to it", "Give me a tricky question on hashing vs encryption", "How do I tell MAC, DAC, and RBAC apart on the exam?"].map(q => `<button type="button" class="chip" data-ask="${esc(q)}">${esc(q)}</button>`).join("")}</div>`}</div>
    ${blocked ? `<div class="callout warn" style="margin:10px">${icon("lock")} ${esc(blocked)}</div>` : `
    <form class="chatform" id="chatForm"><textarea id="chatIn" rows="1" maxlength="2000" placeholder="Ask a Security+ question…" ${chat.busy ? "disabled" : ""}></textarea>
      <button class="btn" type="submit" ${chat.busy ? "disabled" : ""} aria-label="Send">${icon("send")}</button></form>
    <div class="hint chatnote">AI answers can be wrong. Check them against your notes.</div>`}`;
  const log = $("#chatLog", panel); log.scrollTop = log.scrollHeight;
  const cl = $("#chatClear", panel); if (cl) cl.onclick = () => { chat.msgs = []; saveChat(); drawChat(); };
  panel.querySelectorAll("[data-ask]").forEach(b => b.onclick = () => send(b.dataset.ask));
  const f = $("#chatForm", panel);
  if (f) {
    const ta = $("#chatIn", panel);
    ta.oninput = () => { ta.style.height = "auto"; ta.style.height = Math.min(140, ta.scrollHeight) + "px"; };
    ta.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
    f.onsubmit = e => { e.preventDefault(); send(ta.value); };
  }
}
async function send(text) {
  text = String(text || "").trim();
  if (!text || chat.busy || ctx.blocked()) return;
  chat.msgs.push({ role: "user", content: text });
  const reply = { role: "assistant", content: "" };
  chat.msgs.push(reply); chat.busy = true; drawChat();
  const bubble = () => { const all = document.querySelectorAll("#chatLog .msg.assistant"); return all[all.length - 1]; };
  const b0 = bubble(); if (b0) b0.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`;
  const sec = ctx.currentSection();
  try {
    await Cloud.ai("chat", { messages: chat.msgs.slice(0, -1).slice(-20), section: sec ? sec.title : "" }, all => {
      reply.content = all;
      const b = bubble(); if (b) { b.innerHTML = md(all); const log = $("#chatLog"); if (log) log.scrollTop = log.scrollHeight; }
    });
    if (!reply.content.trim()) reply.content = "(No answer came back. Try again.)";
  } catch (e) {
    reply.content = "Sorry, I couldn't answer that: " + e.message;
  }
  chat.busy = false; saveChat(); drawChat();
}

// ═════════════ hooks for the app ═════════════
return {
  // Button for the notes page.
  noteButton(s) { return ctx.settings().lessonAudio ? `<button class="btn ghost lessonbtn" type="button" data-lesson="${s.id}">${icon("headphones")} Listen to the class</button>` : ""; },
  bindNotes() {
    document.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => {
      if (L && L.id === b.dataset.lesson) stopLesson(); else { const s = ctx.section(b.dataset.lesson); if (s) startLesson(s); }
    });
    syncNoteButton();
  },
  // Called on every page change: the class stops when you leave its section.
  onRoute(path) {
    if (L && path !== "/notes/" + L.id) stopLesson();
    drawChat();
  },
  stopAll() { stopLesson(); chat.open = false; drawChat(); },
  refresh() { if (!ctx.settings().lessonAudio) stopLesson(); drawChat(); },
  settingsHTML: () => voiceSelectHTML(),
  bindSettings() { bindVoiceSelect(); const t = $("#voiceTest"); if (t) t.onclick = sayTest; },
};
};
