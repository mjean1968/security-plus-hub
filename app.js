window.startApp = () => {
"use strict";

// ═════════════════════════ helpers & data ═════════════════════════
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = n => [...Array(n).keys()];
const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
const fmtDate = t => new Date(t).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
// Every key is stored per account (Cloud.ns = "u:<user id>:") and synced to Supabase.
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(Cloud.ns + k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(Cloud.ns + k, JSON.stringify(v)); Cloud.touch(k); if (STUDY_KEYS.includes(k)) markActive(); return true; } catch { return false; } };

const K = { stats: "secplus-testing-stats-v1", passed: "secplus-passed-v1", best: "secplus-quiz-best-v1", attempts: "secplus-attempts-v2", active: "secplus-active-exam-v2", settings: "secplus-settings-v1", activity: "secplus-activity-v1", seen: "secplus-seen-v1", srs: "secplus-srs-v1" };
// Days you studied (for streaks). Any quiz answer, section pass, or exam counts.
const STUDY_KEYS = [K.stats, K.passed, K.best, K.attempts];
const today = (d = new Date()) => d.toLocaleDateString("en-CA"); // YYYY-MM-DD, local time
function markActive() {
  const days = load(K.activity, []);
  if (days[days.length - 1] === today()) return;
  days.push(today());
  try { localStorage.setItem(Cloud.ns + K.activity, JSON.stringify(days.slice(-400))); Cloud.touch(K.activity); } catch {}
}
function streaks() {
  const set = new Set(load(K.activity, [])), d = new Date();
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  let cur = 0; while (set.has(today(d))) { cur++; d.setDate(d.getDate() - 1); }
  let best = 0, run = 0, prev = null;
  [...set].sort().forEach(x => { const t = new Date(x + "T12:00:00"); run = prev && (t - prev) / 864e5 < 1.5 ? run + 1 : 1; best = Math.max(best, run); prev = t; });
  return { cur, best: Math.max(best, cur), days: set.size };
}
const PASS = 750, MAX_STRIKES = 3, PBQ_PTS = 3;
const EXAMS = { 50: { min: 60, pbq: 3 }, 85: { min: 90, pbq: 4 }, 100: { min: 90, pbq: 5 } };

// The main bank (bank*.js). On topics that have a notes section, questions alternate between that
// section's quiz and the exams; on topics whose notes aren't in yet, they're exam-only.
if (typeof BANK !== "undefined" && !BANK.merged) {
  BANK.merged = true;
  const secTopics = new Set(Object.values(SECTION_MAP).flatMap(m => m[1])), n = {};
  BANK.forEach(q => { const i = n[q.t] = (n[q.t] || 0) + 1; (secTopics.has(q.t) && i % 2 ? QUESTIONS : EXAM_QUESTIONS).push(q); });
}
const SECTION = Object.fromEntries(NOTES.map(s => [s.id, s]));
const TOPIC_SECTION = {};
NOTES.forEach(s => s.topics.forEach(t => TOPIC_SECTION[t] = s));
const qid = q => q.d + "|" + q.q;
// Stats key: an AI rewording counts toward the question it came from; brand-new AI questions have none.
const statKey = q => q.of || (q.ai ? null : qid(q));
// Every bank question you've been shown (quiz, practice, or exam). Shown again = reworded by the AI.
const seen = new Set(load(K.seen, []));
const markSeen = qs => { let ch = false; qs.forEach(q => { const k = statKey(q); if (k && !seen.has(k)) { seen.add(k); ch = true; } }); if (ch) save(K.seen, [...seen].slice(-3000)); };
const nCorrect = q => q.n || 1;
const isWatch = q => q.w || (TOPIC_SECTION[q.t] && TOPIC_SECTION[q.t].w);

let stats = load(K.stats, {});
// Section progress: a section counts as read ONLY when its quiz is passed (80%+).
// Sections are unlocked in order: you can't open the next one until this one is passed.
const QUIZ_PASS = 0.8, QUIZ_MAX = 10;
let passed = new Set(load(K.passed, []));
let quizBest = load(K.best, {});
const savePassed = () => save(K.passed, [...passed]);
const hasQuiz = s => s.topics.length > 0;
const secPool = s => [...QUESTIONS.filter(q => s.topics.includes(q.t)), ...PBQS.filter(p => s.topics.includes(p.t))];
const quizSize = s => Math.min(QUIZ_MAX, secPool(s).length);
const frontier = () => { const i = NOTES.findIndex(s => !passed.has(s.id)); return i < 0 ? NOTES.length : i; };
// Track gate: sections in track N+1 stay locked until the Track N exam is passed (see the roadmap below).
const trackGate = s => { const ti = trackOfDay(s.day); return ti <= 0 || examPassed("t" + ti); };
const isUnlocked = s => passed.has(s.id) || (NOTES.indexOf(s) <= frontier() && trackGate(s));

// theme
// ── settings & device features ──
const UA = navigator.userAgent;
const IS_IPAD = /iPad/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
const IS_IOS = /iPhone|iPod/.test(UA) || IS_IPAD;
const IS_MAC = /Macintosh/.test(UA) && !IS_IPAD;
const IS_APPLE = IS_IOS || IS_MAC;
const IS_SAFARI = /Safari\//.test(UA) && !/Chrome|Chromium|CriOS|FxiOS|Edg\//.test(UA);
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const DEFAULT_SETTINGS = { theme: "lectern", textSize: "md", font: "system", p3: true, dynType: false, pencilOnly: true, haptics: true, avatar: "cat", avatarImg: "", lessonAudio: true, aiChat: true, voice: "", rate: 1 };
let settings = { ...DEFAULT_SETTINGS, ...load(K.settings, {}) };
settings.theme = { auto: "lectern", dark: "lectern", light: "paper" }[settings.theme] || settings.theme;

// Themes: each has its own surfaces and a three-color accent palette (used as gradients).
// surf = bg panel card card2 line ink muted faint · acc = three accent colors · link = accent text color · on = text on accent
const th = (id, name, light, surf, acc, link, on, vibe) => ({ id, name, light, surf: surf.split(" "), acc: acc.split(" "), link, on, vibe });
const THEMES = [
  { id: "lectern", name: "Lectern", auto: true, acc: ["#fb7185", "#ef2d3a", "#f97316"], vibe: "The original. Follows your device's light or dark mode." },
  th("synthwave", "Synthwave", 0, "#0d0221 #150533 #1c0a3f #261252 #3b1f6e #f5e9ff #c4b0e0 #8f7ab3", "#ff2fb4 #9d4dff #22d3ee", "#ff7fd4", "#fff", "Neon pink, violet, and cyan."),
  th("aurora", "Aurora", 0, "#04110f #071a17 #0b221e #102c27 #1b3d36 #e6fff8 #9fd3c4 #6b9c8f", "#10b981 #22d3ee #a78bfa", "#5eead4", "#032119", "Northern lights over a dark sea."),
  th("sunset", "Sunset Strip", 0, "#140a0a #1d0f10 #241314 #2e191a #45262a #fff1ec #f0b9a8 #b07f74", "#f97316 #ec4899 #8b5cf6", "#fdba74", "#fff", "Orange to pink to purple."),
  th("ocean", "Deep Ocean", 0, "#03111f #06192b #0a2236 #0f2c44 #1a3d5c #e6f4ff #9cc3e0 #6a8fae", "#0ea5e9 #6366f1 #14b8a6", "#7dd3fc", "#fff", "Blues and teals."),
  th("matrix", "Matrix", 0, "#020a04 #041208 #06180b #0a2110 #12351b #d9ffe3 #86d69c #4f9461", "#22c55e #a3e635 #10b981", "#4ade80", "#021a08", "Green terminal glow."),
  th("nebula", "Nebula", 0, "#0a0618 #110b24 #17102f #1f163d #2f2457 #f0ebff #b9acdf #8577ad", "#6366f1 #d946ef #38bdf8", "#c4b5fd", "#fff", "Indigo, magenta, and starlight blue."),
  th("ember", "Ember", 0, "#120804 #1a0d06 #22110a #2c170e #452616 #fff4e6 #f2c49b #b38660", "#ef4444 #f59e0b #fde047", "#fdba74", "#1a0800", "Fire red, amber, and gold."),
  th("midnight", "Midnight Gold", 0, "#070b16 #0c1222 #111a2e #17223a #243352 #eef2ff #a8b6d6 #7484a8", "#fbbf24 #f472b6 #3b82f6", "#fcd34d", "#1a1205", "Navy with gold, rose, and blue."),
  th("glacier", "Glacier", 1, "#f2f8fd #e7f1fa #ffffff #edf5fc #d3e3f2 #0f2133 #4a6178 #6f8499", "#0284c7 #7c3aed #0d9488", "#0369a1", "#fff", "Light: ice blue, lavender, and mint."),
  th("sakura", "Sakura", 1, "#fdf4f7 #fbe8ef #ffffff #fdf0f4 #f3d3df #3a1424 #7a4b5e #9a7383", "#db2777 #9333ea #0d9488", "#be185d", "#fff", "Light: cherry blossom pink and plum."),
  th("citrus", "Citrus", 1, "#fbfbf1 #f3f5e1 #ffffff #f6f8e8 #e3e8c6 #1f2410 #565f36 #7a825c", "#ea580c #ca8a04 #65a30d", "#c2410c", "#fff", "Light: orange, mustard, and lime."),
  th("paper", "Paper & Ink", 1, "#f8f5ef #f0ebe1 #fffdf8 #f5f0e6 #e3dccd #1d1a16 #5b544a #857c6f", "#1d4ed8 #dc2626 #0f766e", "#1d4ed8", "#fff", "Light: notebook paper with blue and red ink."),
  th("arcade", "Arcade", 0, "#0b0b10 #12121a #181822 #20202d #30304a #f4f4ff #b4b4d6 #7c7ca6", "#facc15 #ef4444 #3b82f6", "#fde047", "#14110a", "Primary colors, retro arcade style."),
];
const THEME_VARS = ["--bg", "--panel", "--card", "--card2", "--line", "--ink", "--muted", "--faint"];
function applySettings() {
  const h = document.documentElement, t = THEMES.find(x => x.id === settings.theme) || THEMES[0];
  const light = t.auto ? !matchMedia("(prefers-color-scheme: dark)").matches : !!t.light;
  h.classList.toggle("light", light);
  h.dataset.theme = t.id;
  const extra = ["--a1", "--a2", "--a3", "--red", "--red2", "--bar", "--on", "--red-bg"];
  if (t.surf) {
    t.surf.forEach((v, i) => h.style.setProperty(THEME_VARS[i], v));
    [["--a1", t.acc[0]], ["--a2", t.acc[1]], ["--a3", t.acc[2]], ["--red", t.acc[0]], ["--red2", t.link], ["--bar", t.acc[1]], ["--on", t.on],
     ["--red-bg", `color-mix(in srgb, ${t.acc[0]} 15%, transparent)`]].forEach(([k, v]) => h.style.setProperty(k, v));
  } else [...THEME_VARS, ...extra].forEach(k => h.style.removeProperty(k));
  h.dataset.size = settings.textSize;
  h.dataset.font = IS_APPLE ? settings.font : "system";
  h.classList.toggle("p3", IS_APPLE && settings.p3 && !!t.auto);
  h.classList.toggle("dyn", IS_IOS && settings.dynType);
  h.classList.toggle("apple", IS_APPLE);
  const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = t.surf ? t.surf[0] : light ? "#fafafa" : "#0a0a0a";
  drawWho();
}
function drawWho() {
  const el = document.getElementById("who"); if (!el || !Cloud.user) return;
  const st = el.querySelector("#syncState");
  el.href = "#/profile";
  el.innerHTML = `${avatarHTML(settings, 34)}<div style="min-width:0"><div class="whoname">${esc(displayName())}</div><div class="hint" id="syncState">${st ? esc(st.textContent) : ""}</div></div>`;
}
const displayName = () => { const u = Cloud.user; return (u && u.user_metadata && u.user_metadata.name) || (u && u.email ? u.email.split("@")[0] : "You"); };

// ── XP, levels, badges ──
const RANKS = ["Recruit", "Analyst I", "Analyst II", "Defender", "Threat Hunter", "Incident Responder", "Security Engineer", "Security Architect", "CISO", "Legend"];
// XP (and so levels) only comes from PASSING a test: a section quiz at 80%+ or a practice exam at 750+.
const LEVEL_XP = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500];
const XP = { quiz: 100, perfect: 50, exam: 300 };
function progress() {
  const at = load(K.attempts, []);
  const answered = Object.values(stats).reduce((a, x) => a + (x.seen || 0), 0);
  const quizPasses = [...passed].filter(id => SECTION[id] && hasQuiz(SECTION[id])).length;
  const xp = quizPasses * XP.quiz + Object.entries(quizBest).filter(([id, v]) => v >= 100 && passed.has(id)).length * XP.perfect + at.filter(a => a.scaled >= PASS).length * XP.exam;
  const lv = LEVEL_XP.filter(x => xp >= x).length, cur = LEVEL_XP[lv - 1], nxt = LEVEL_XP[lv];
  return { xp, lv, rank: RANKS[lv - 1], into: xp - cur, need: nxt != null ? nxt - cur : 0, next: nxt, answered, at, st: streaks() };
}
function badges(p) {
  const list = [
    ["First Steps", "Pass your first section quiz", "shield", passed.size >= 1],
    ["Flawless", "Score 100% on a section quiz", "star", Object.values(quizBest).some(v => v >= 100)],
    ["Century", "Answer 100 practice questions", "target", p.answered >= 100],
    ["Question Grinder", "Answer 500 practice questions", "bolt", p.answered >= 500],
    ["Exam Day", "Finish a practice exam", "receipt", p.at.length >= 1],
    ["Passing Grade", "Score 750+ on a practice exam", "trophy", p.at.some(a => a.scaled >= PASS)],
    ["Elite", "Score 850+ on a practice exam", "crown", p.at.some(a => a.scaled >= 850)],
    ["Clean Record", "Finish an exam with zero proctor violations", "eye", p.at.some(a => a.endReason === "submitted" && !a.log.some(l => l.strike))],
    ["Marathon", "Finish a 100-question exam", "medal", p.at.some(a => a.len === 100)],
    ["On a Roll", "Study 3 days in a row", "flame", p.st.best >= 3],
    ["Unstoppable", "Study 7 days in a row", "flame", p.st.best >= 7],
  ];
  noteDays().forEach(([d, n]) => list.push([`Day ${d} Cleared`, `Pass every section of ${n}`, "layers", NOTES.filter(x => x.day == d).every(x => passed.has(x.id))]));
  return list.map(([name, how, ic, got]) => ({ name, how, ic, got }));
}
function levelBar(p) {
  return `<div class="lvbar"><div class="between hint"><span><b class="lvtag">Lv ${p.lv}</b> ${esc(p.rank)}</span><span>${p.next != null ? `${p.into}/${p.need} XP to Lv ${p.lv + 1}` : `${p.xp} XP · max level`}</span></div>
    <div class="prog"><div style="width:${p.next != null ? p.into / p.need * 100 : 100}%"></div></div></div>`;
}
// A burst of confetti in the theme's colors (skipped if the device asks for reduced motion).
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cs = getComputedStyle(document.documentElement), cols = ["--a1", "--a2", "--a3", "--good"].map(v => cs.getPropertyValue(v).trim() || "#ef2d3a");
  const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
  const W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext("2d");
  const ps = Array.from({ length: 160 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, s: 6 + Math.random() * 6, c: cols[Math.random() * cols.length | 0] }));
  const t0 = performance.now();
  const step = t => {
    x.clearRect(0, 0, W, H);
    ps.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
    if (t - t0 < 2600) requestAnimationFrame(step); else c.remove();
  };
  requestAnimationFrame(step);
}
// After a passed test: confetti, plus an inline "level up" line (no popup).
function celebrate() { confetti(); }
function levelUpHTML(prevLv) {
  const p = progress();
  return p.lv > prevLv ? `<div class="levelup">${icon("trophy")} <b>Level up!</b> You're now Lv ${p.lv}: ${esc(p.rank)}.</div>` : "";
}
const setSetting = (k, v) => { settings[k] = v; settings._at = Date.now(); save(K.settings, settings); applySettings(); };
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applySettings);

// ═════════════════════════ grading ═════════════════════════
function grade(it) {
  if (it.k === "mcq") {
    const n = nCorrect(it.q), p = it.pick.slice().sort();
    const ok = p.length === n && p.every((v, i) => v === i);
    return { pts: ok ? 1 : 0, max: 1, frac: ok ? 1 : 0 };
  }
  const p = it.p;
  let right = 0;
  if (p.type === "match") p.items.forEach(([, a], i) => { if (it.ans[i] === a) right++; });
  else it.arr.forEach((v, pos) => { if (v === pos) right++; });
  const frac = right / p.items.length;
  return { pts: frac * PBQ_PTS, max: PBQ_PTS, frac, right, of: p.items.length };
}
const answered = it => it.k === "mcq" ? it.pick.length === nCorrect(it.q) : it.p.type === "match" ? it.ans.every(a => a) : true;
const topicOf = it => it.k === "mcq" ? it.q.t : it.p.t;
const dayOf = it => it.k === "mcq" ? it.q.d : it.p.d;

function newItem(x, isPbq) {
  if (!isPbq) return { k: "mcq", q: x, order: shuffle(range(x.c.length)), pick: [] };
  if (x.type === "match") return { k: "pbq", p: x, order: shuffle(range(x.items.length)), ans: x.items.map(() => "") };
  let arr; do { arr = shuffle(range(x.items.length)); } while (arr.every((v, i) => v === i));
  return { k: "pbq", p: x, arr };
}

// ═════════════════════════ shared question renderer ═════════════════════════
// Renders an interactive question into `box`. onChange() fires after every edit.
function renderInteractive(it, box, onChange) {
  box.innerHTML = "";
  if (it.k === "mcq") {
    const q = it.q, n = nCorrect(q);
    box.insertAdjacentHTML("beforeend", `<p class="qtext">${esc(q.q)}</p>${n > 1 ? `<p class="hint" style="margin-top:-8px">Select ${n} answers.</p>` : ""}<div class="choices"></div>`);
    const list = $(".choices", box);
    it.order.forEach((ci, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "choice" + (n > 1 ? " multi" : "") + (it.pick.includes(ci) ? " sel" : "");
      b.innerHTML = `<span class="k">${"ABCDEF"[i]}</span><span></span>`;
      b.lastChild.textContent = q.c[ci];
      b.onclick = () => {
        if (n === 1) it.pick = [ci];
        else if (it.pick.includes(ci)) it.pick = it.pick.filter(x => x !== ci);
        else if (it.pick.length < n) it.pick = [...it.pick, ci];
        else it.pick = [...it.pick.slice(1), ci];
        $$(".choice", list).forEach((el, j) => el.classList.toggle("sel", it.pick.includes(it.order[j])));
        onChange();
      };
      list.appendChild(b);
    });
    return;
  }
  const p = it.p;
  box.insertAdjacentHTML("beforeend", `<div class="pbqhead"><span class="tag red">Performance-based</span><span class="tag">${p.type === "match" ? "Match" : "Order"}</span></div>
    <p class="qtext" style="margin-bottom:6px">${esc(p.title)}</p><p class="muted" style="margin-top:0">${esc(p.prompt)}</p>`);
  if (p.type === "match") {
    const tbl = document.createElement("table"); tbl.className = "match";
    it.order.forEach(i => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td></td><td><select><option value="">Select…</option>${p.options.map(o => `<option${it.ans[i] === o ? " selected" : ""}>${esc(o)}</option>`).join("")}</select></td>`;
      tr.firstChild.textContent = p.items[i][0];
      const sel = $("select", tr); sel.classList.toggle("filled", !!it.ans[i]);
      sel.onchange = () => { it.ans[i] = sel.value; sel.classList.toggle("filled", !!sel.value); onChange(); };
      tbl.appendChild(tr);
    });
    box.appendChild(tbl);
  } else {
    const ol = document.createElement("ol"); ol.className = "order";
    box.insertAdjacentHTML("beforeend", `<p class="hint">Drag the steps, or use the arrows. First step goes at the top.</p>`);
    const draw = () => {
      ol.innerHTML = "";
      it.arr.forEach((v, pos) => {
        const li = document.createElement("li"); li.draggable = true; li.dataset.pos = pos;
        li.innerHTML = `<span class="pos">${pos + 1}</span><span class="txt"></span><span class="mv"><button type="button" aria-label="Move up">${icon("up")}</button><button type="button" aria-label="Move down">${icon("down")}</button></span>`;
        $(".txt", li).textContent = p.items[v];
        const [up, dn] = $$("button", li);
        up.disabled = pos === 0; dn.disabled = pos === it.arr.length - 1;
        const mv = d => { const a = it.arr; [a[pos], a[pos + d]] = [a[pos + d], a[pos]]; draw(); onChange(); };
        up.onclick = () => mv(-1); dn.onclick = () => mv(1);
        li.ondragstart = e => { li.classList.add("drag"); e.dataTransfer.setData("text/plain", pos); };
        li.ondragend = () => li.classList.remove("drag");
        li.ondragover = e => { e.preventDefault(); li.classList.add("over"); };
        li.ondragleave = () => li.classList.remove("over");
        li.ondrop = e => {
          e.preventDefault(); const from = +e.dataTransfer.getData("text/plain"); const a = it.arr;
          const [x] = a.splice(from, 1); a.splice(pos, 0, x); draw(); onChange();
        };
        ol.appendChild(li);
      });
    };
    draw(); box.appendChild(ol);
  }
}

// Read-only review of an answered item (used in results + practice feedback).
function reviewHTML(it, num) {
  const g = grade(it), topic = topicOf(it), sec = TOPIC_SECTION[topic];
  const status = g.frac === 1 ? `<span class="tag good">${icon("check")} Correct</span>` : g.frac > 0 ? `<span class="tag" style="color:var(--warn);background:var(--warn-bg);border-color:transparent">${icon("target")} Partial ${g.right}/${g.of}</span>` : `<span class="tag bad">${icon("x")} ${it.k === "mcq" && !it.pick.length ? "Unanswered" : "Incorrect"}</span>`;
  const beyond = (it.k === "mcq" && it.q.x ? `<span class="tag info">Beyond your notes</span>` : "") +
    (it.k === "mcq" && it.q.ai ? `<span class="tag" title="${it.q.ai === "reword" ? "A reworded version of a question you saw before" : "A new question written for you by the AI"}">${icon("sparkles")} ${it.q.ai === "reword" ? "Reworded" : "New"}</span>` : "");
  let body = "", ex;
  if (it.k === "mcq") {
    const q = it.q, n = nCorrect(q);
    body = `<p class="qtext" style="font-size:1rem">${esc(q.q)}</p><div class="choices">` + it.order.map((ci, i) => {
      const correct = ci < n, mine = it.pick.includes(ci);
      const cls = correct ? "right" : mine ? "wrong" : "";
      const who = correct && mine ? icon("check") + " Your answer" : correct ? icon("check") + " Correct answer" : mine ? icon("x") + " Your answer" : "";
      return `<button class="choice ${cls}" disabled><span class="k">${"ABCDEF"[i]}</span><span>${esc(q.c[ci])}</span><span class="who">${who}</span></button>`;
    }).join("") + `</div>`;
    ex = q.e;
  } else {
    const p = it.p;
    body = `<p class="qtext" style="font-size:1rem">${esc(p.title)}</p><p class="muted" style="margin-top:-8px">${esc(p.prompt)}</p>`;
    if (p.type === "match") {
      body += `<table class="rvtable"><tr><th>Item</th><th>Your answer</th><th>Correct answer</th></tr>` + p.items.map(([txt, a], i) => {
        const ok = it.ans[i] === a;
        return `<tr><td>${esc(txt)}</td><td class="${ok ? "ok" : "no"}">${icon(ok ? "check" : "x")} ${esc(it.ans[i] || "(blank)")}</td><td>${esc(a)}</td></tr>`;
      }).join("") + `</table>`;
    } else {
      body += `<table class="rvtable"><tr><th>#</th><th>Your order</th><th>Correct order</th></tr>` + p.items.map((txt, pos) => {
        const ok = it.arr[pos] === pos;
        return `<tr><td>${pos + 1}</td><td class="${ok ? "ok" : "no"}">${icon(ok ? "check" : "x")} ${esc(p.items[it.arr[pos]])}</td><td>${esc(txt)}</td></tr>`;
      }).join("") + `</table>`;
    }
    ex = p.e;
  }
  const cls = g.frac === 1 ? "good" : g.frac > 0 ? "part" : "bad";
  return `<div class="rv" data-st="${g.frac === 1 ? "right" : "wrong"}" data-k="${it.k}">
    <div class="top">${num != null ? `<b style="color:var(--ink)">Q${num}</b>` : ""} ${status} ${beyond} <span>Day ${dayOf(it)} · ${esc(topic)}</span>${sec && sec.obj ? `<span class="faint">· Obj ${sec.obj}</span>` : ""}</div>
    ${body}
    <div class="explain ${cls}"><b>Why:</b> ${esc(ex)}</div>
    ${sec ? `<a class="notelink" href="#/notes/${sec.id}">${icon("book")} Go to your notes: Day ${sec.day} · ${esc(sec.title)} →</a>` : ""}
  </div>`;
}

// ═════════════════════════ router ═════════════════════════
const view = $("#view");
const routes = [];
const route = (re, fn) => routes.push([re, fn]);

function navHTML(path) {
  const on = p => path === p || (p !== "/" && path.startsWith(p)) ? " on" : "";
  const days = noteDays().map(([d, n]) => `<a class="sub${path.startsWith("/notes") && curDay === +d ? " on" : ""}" href="#/notes/${NOTES.find(s => s.day == d).id}">Day ${d}: ${esc(n)}</a>`).join("");
  return `<a class="${on("/") && path === "/" ? "on" : ""}" href="#/">${icon("home")} Dashboard</a>
    <div class="grp">Course</div>
    <a class="${on("/notes")}" href="#/notes">${icon("book")} Notes</a>${days}
    <a class="${on("/watchlist")}" href="#/watchlist">${icon("star")} Exam Watchlist</a>
    <a class="${on("/roadmap")}" href="#/roadmap">${icon("map")} Course roadmap</a>
    <a class="${on("/grades")}" href="#/grades">${icon("receipt")} My grades</a>
    <a class="${on("/memorize")}" href="#/memorize">${icon("bulb")} Memorize</a>
    <a class="${on("/glossary")}" href="#/glossary">${icon("book")} Glossary</a>
    <div class="grp">Test yourself</div>
    <a class="${on("/practice")}" href="#/practice">${icon("pencil")} Practice quiz</a>
    <a class="${on("/exam")}" href="#/exam">${icon("shield")} Practice exam</a>
    <a class="${on("/results")}" href="#/results">${icon("chart")} Score reports</a>
    <div class="grp">Account</div>
    <a class="${on("/profile") || on("/train")}" href="#/profile">${icon("user")} Operator profile</a>
    <a class="${on("/settings")}" href="#/settings">${icon("gear")} Settings</a>`;
}
let curDay = 1;
const noteDays = () => Object.entries(DAYS).filter(([d]) => NOTES.some(s => s.day == d));

function router() {
  if (activeExam()) { enforceExamRoute(); return; }
  const path = location.hash.replace(/^#/, "") || "/";
  stopCheckMedia();
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (m) { fn(...m.slice(1)); $("#nav").innerHTML = navHTML(path); tutor.onRoute(path); window.scrollTo(0, 0); return; }
  }
  location.hash = "#/";
}
window.addEventListener("hashchange", router);

// ═════════════════════════ dashboard ═════════════════════════
const attempts = () => load(K.attempts, []);

route(/^\/$/, () => {
  const at = attempts();
  const best = at.length ? Math.max(...at.map(a => a.scaled)) : null;
  const last = at[0];
  const readPct = NOTES.length ? Math.round(passed.size / NOTES.length * 100) : 0;

  // weakest topics across all exams + practice stats
  const tp = {};
  at.forEach(a => a.items.forEach(it => { const t = topicOf(it); const g = grade(it); (tp[t] ||= { r: 0, n: 0 }); tp[t].r += g.frac; tp[t].n++; }));
  const weak = Object.entries(tp).filter(([, v]) => v.n >= 2).map(([t, v]) => [t, v.r / v.n]).sort((a, b) => a[1] - b[1]).slice(0, 5);

  const pr = progress();
  const nextSec = NOTES[frontier()];
  view.innerHTML = `
  <div class="card herocard">
    <div class="heroglow"></div>
    <div class="between" style="position:relative">
      <a class="row herome" href="#/profile" style="gap:16px">${avatarHTML(settings, 68)}<div><div class="muted">Welcome back,</div><h1 style="margin:0">${esc(displayName())}</h1>
        <div class="hint">CompTIA Security+ SY0-701 · Days 1–${Math.max(...Object.keys(DAYS).map(Number))} of your notebook</div></div></a>
      <div class="row">
        <span class="pill" title="Days in a row you've studied">${icon("flame")} ${pr.st.cur}-day streak</span>
        ${nextSec ? `<a class="btn ghost" href="#/notes/${nextSec.id}">${icon("play")} Continue: ${esc(nextSec.title)}</a>` : ""}
        <a class="btn" href="#/exam">${icon("shield")} Start a practice exam</a></div>
    </div>
    <div style="position:relative;margin-top:16px">${levelBar(pr)}</div>
  </div>

  <div class="grid g2">${reportCardHTML()}${memoryCardHTML()}</div>
  <div class="grid g4">
    <div class="card tile"><div class="n">${at.length}</div><div class="l">Practice exams taken</div></div>
    <div class="card tile"><div class="n">${best ?? "—"}</div><div class="l">Best score${best != null ? (best >= PASS ? " · passing" : " · below 750") : ""}</div></div>
    <div class="card tile"><div class="n">${last ? last.scaled : "—"}</div><div class="l">Last score${last ? " · " + fmtDate(last.date) : ""}</div></div>
    <div class="card tile"><div class="n">${readPct}%</div><div class="l">Sections passed (${passed.size}/${NOTES.length})</div></div>
  </div>

  <div class="grid g2" style="margin-top:14px">
    <div class="card"><div class="between"><h2 style="margin:0">Score trend</h2><span class="hint">Scaled 100–900 · pass line 750</span></div>
      <div style="margin-top:16px">${at.length ? trendHTML(at.slice(0, 12).reverse()) : `<p class="muted">No exams yet. Take one and your scores show up here.</p>`}</div></div>
    <div class="card"><h2>Weakest topics</h2>${weak.length ? `<div class="list">${weak.map(([t, p]) => { const s = TOPIC_SECTION[t]; return `<a class="li" href="#/notes/${s ? s.id : ""}"><span>${esc(t)} <span class="faint">· Day ${s ? s.day : "?"}</span></span><span class="muted">${Math.round(p * 100)}%<span class="meter"><div style="width:${p * 100}%"></div></span></span></a>`; }).join("")}</div>`
      : `<p class="muted">After your first exam, the topics you miss most will show up here with links to the notes.</p>`}</div>
  </div>

  <div class="between" style="margin:28px 0 12px"><h2 style="margin:0">Course modules</h2><a href="#/roadmap">Full roadmap (${ROAD_TOTAL} courses) ›</a></div>
  <div class="grid g3">${noteDays().map(([d, name]) => {
    const secs = NOTES.filter(s => s.day == d), r = secs.filter(s => passed.has(s.id)).length;
    const nq = QUESTIONS.filter(q => q.d == d).length + PBQS.filter(p => p.d == d).length;
    return `<a class="card module" href="#/notes/${secs[0].id}"><div class="day">Day ${d}</div><h2 style="margin:4px 0 6px">${esc(name)}</h2>
      <div class="muted" style="font-size:.9rem">${esc(DAY_SUMMARIES[d] || "")}</div>
      <div class="between hint" style="margin-top:12px"><span>${secs.length} sections · ${nq} questions</span><span>${r}/${secs.length} passed</span></div>
      <div class="prog"><div style="width:${r / secs.length * 100}%"></div></div></a>`;
  }).join("")}${(() => { const nd = noteDays().length + 1, flat = ROADMAP.flatMap((t, i) => t.courses.map(c => [c[0], i])), nx = flat[nd - 1];
    return nx ? `<a class="card module upnext" href="#/roadmap"><div class="day">Day ${nd} · up next</div><h2 style="margin:4px 0 6px">${esc(nx[0])}</h2><div class="muted" style="font-size:.9rem">${esc(ROADMAP[nx[1]].track)}. Shows up here as soon as your notes are in Notion.</div><div class="hint" style="margin-top:12px">${icon("lock")} Notes coming</div></a>` : ""; })()}</div>

  <div class="grid g2" style="margin-top:14px">
    <div class="card"><div class="between"><h2 style="margin:0" class="ih">${icon("star")} Exam Watchlist</h2><a href="#/watchlist">See all</a></div>
      <div class="list" style="margin-top:8px">${WATCHLIST.slice(0, 6).map(([t, id]) => `<a class="li" href="#/notes/${id}"><span>${t}</span><span class="faint">›</span></a>`).join("")}</div></div>
    <div class="card"><h2>Question bank</h2>
      <p class="muted" style="margin-top:0">${QUESTIONS.length} quiz questions for the section quizzes and practice, a separate bank of ${EXAM_QUESTIONS.length} exam-only questions, and ${PBQS.length} performance-based questions. Practice exams also get brand-new and reworded questions from the AI every time, so they never repeat what you saw in a quiz. You've seen ${seen.size} bank questions so far.</p>
      <div class="row"><a class="btn ghost" href="#/practice">Practice by topic</a><a class="btn ghost" href="#/results">Score reports</a></div></div>
  </div>`;
  bindTrend();
});

function trendHTML(list) {
  const y = v => (v - 100) / 800 * 100; // % height on 100–900 scale
  return `<div class="trend">
    <div class="axis">${[900, 750, 500, 100].map(v => `<span style="top:${100 - y(v)}%">${v}</span>`).join("")}</div>
    <div class="grid0"></div>
    <div class="ref" style="bottom:calc(22px + (100% - 22px) * ${y(PASS) / 100})"><b>750 pass</b></div>
    ${list.map((a, i) => `<div class="col" data-tip="${esc(`${a.scaled} · ${a.scaled >= PASS ? "Pass" : "Fail"} · ${a.len} Qs · ${fmtDate(a.date)}`)}"><div class="b" style="height:${y(a.scaled)}%"></div><span class="x">#${attempts().length - list.length + i + 1}</span></div>`).join("")}
  </div>`;
}
function bindTrend() {
  let tip;
  $$(".trend .col").forEach(c => {
    c.onmouseenter = () => { tip = document.createElement("div"); tip.className = "charttip"; tip.textContent = c.dataset.tip; document.body.appendChild(tip); };
    c.onmousemove = e => { if (tip) { tip.style.left = e.clientX + 12 + "px"; tip.style.top = e.clientY - 34 + "px"; } };
    c.onmouseleave = () => { tip && tip.remove(); tip = null; };
  });
}

// ═════════════════════════ notes ═════════════════════════
function notesBanner() {
  const st = window.NOTES_STATUS || {};
  if (st.error) return `<div class="callout warn">${icon("alert")} Couldn't load your notes from Notion: ${esc(st.error)}. Check that the <code>NOTION_TOKEN</code> secret is set in Supabase and that the notebook page is shared with the integration.</div>`;
  const when = st.feed && st.feed.updated ? new Date(st.feed.updated).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";
  return `<div class="between hint" style="margin:4px 0 6px"><span class="ih">${icon("refresh")} Synced live from your Notion notebook${when ? " · " + when : ""}</span><button class="btn ghost" id="notesRefresh" style="padding:6px 12px">Check Notion now</button></div>`;
}
document.addEventListener("click", async e => {
  if (e.target.id !== "notesRefresh") return;
  e.target.disabled = true; e.target.textContent = "Checking…";
  try { const f = await Cloud.loadNotes(true); localStorage.setItem(Cloud.ns + "secplus-notion-cache-v1", JSON.stringify(f)); location.reload(); }
  catch (err) { e.target.textContent = "Failed: " + err.message; }
});
let mermaidLoading = null;
function renderMermaid() {
  if (!document.querySelector(".note pre.mermaid")) return;
  mermaidLoading ||= import("https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.esm.min.mjs").then(m => { m.default.initialize({ startOnLoad: false, theme: document.documentElement.classList.contains("light") ? "default" : "dark" }); return m.default; });
  mermaidLoading.then(m => m.run({ querySelector: ".note pre.mermaid" })).then(addDiagramIcons).catch(() => {});
}
// Picture icons on diagram boxes: each node and sequence actor gets an icon badge picked from its label.
const DIAGRAM_ICONS = [
  [/attack|threat|malware|virus|worm|ransom|exploit|hack|adversar|actor/i, "bug"], [/user|employee|people|staff|team|human|client|alice|bob/i, "users"],
  [/server|host|web ?app|application|service|api/i, "server"], [/cloud|saas|iaas|paas|aws|azure/i, "cloud"], [/laptop|endpoint|device|workstation|pc|mobile|phone/i, "laptop"],
  [/internet|network|dns|router|vpn|wan|lan|traffic|packet/i, "globe"], [/data|database|db|storage|backup|log/i, "database"], [/wi-?fi|wireless|access point/i, "wifi"],
  [/firewall|protect|defen|control|secur|shield|waf|ids|ips/i, "shield"], [/key|encrypt|crypt|cipher|hash|sign|cert|pki|ca/i, "key"],
  [/lock|auth|login|password|mfa|identity|access/i, "lock"], [/alert|incident|detect|monitor|siem|warn/i, "alert"], [/policy|document|report|plan|procedure|audit|compliance/i, "doc"],
  [/risk|vulnerab|weak|gap/i, "target"], [/time|schedule|rto|rpo/i, "timer"], [/mail|email|phish/i, "mail"], [/yes|approve|pass|success|allow/i, "check"], [/no|deny|block|fail|reject/i, "ban"],
];
function addDiagramIcons() {
  $$(".note pre.mermaid svg").forEach(svg => {
    if (svg.dataset.icons) return; svg.dataset.icons = "1";
    const NS = "http://www.w3.org/2000/svg";
    const targets = [...svg.querySelectorAll("g.node"), ...svg.querySelectorAll("rect.actor")];
    targets.forEach(el => {
      const label = (el.tagName === "rect" ? (el.parentNode.querySelector("text") || {}).textContent : el.textContent) || "";
      const hit = DIAGRAM_ICONS.find(([re]) => re.test(label)); if (!hit) return;
      let bb; try { bb = el.getBBox(); } catch { return; } if (!bb || !bb.width) return;
      const host = el.tagName === "rect" ? el.parentNode : el, r = 11;
      const g = document.createElementNS(NS, "g"); g.setAttribute("class", "dgicon");
      g.setAttribute("transform", `translate(${bb.x - r * .8},${bb.y - r * .8})`);
      g.innerHTML = `<circle cx="${r}" cy="${r}" r="${r}" style="fill:#ef2d3a;stroke:rgba(0,0,0,.35);stroke-width:2"/><svg x="${r - 7.5}" y="${r - 7.5}" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" style="fill:none;stroke:#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[hit[1]]}</svg>`;
      host.appendChild(g);
    });
  });
}

// ───── Enlarge any diagram: Mermaid charts, text diagrams, and images open full screen with zoom + pan.
function markZoomables() {
  $$(".note pre.mermaid, .note img, .note pre").forEach(el => {
    // Every multi-line <pre> in the notes is a diagram or worked example (the notes have no program code).
    if (el.closest(".zoomable") || (el.tagName === "PRE" && !el.classList.contains("mermaid") && el.textContent.trim().split("\n").length < 2)) return;
    const w = document.createElement("div"); w.className = "zoomable";
    el.replaceWith(w); w.appendChild(el);
    w.insertAdjacentHTML("beforeend", `<button class="zoombtn" type="button" aria-label="Enlarge diagram">${icon("expand")} Enlarge</button>`);
  });
}
document.addEventListener("click", e => {
  const z = e.target.closest(".note .zoomable");
  if (!z || e.target.closest("a")) return;
  openZoom(z.firstElementChild);
});
function openZoom(src) {
  if (!src || $("#zoomBox")) return;
  const box = document.createElement("div");
  box.id = "zoomBox"; box.className = "zoombox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Enlarged diagram");
  box.innerHTML = `<div class="zbar"><span class="hint">Scroll or pinch to zoom · drag to move</span>
    <button class="ib" data-z="out" type="button" aria-label="Zoom out">${icon("zoomout")}</button>
    <button class="ib" data-z="fit" type="button" aria-label="Fit to screen">${icon("expand")}</button>
    <button class="ib" data-z="in" type="button" aria-label="Zoom in">${icon("zoomin")}</button>
    <button class="ib" data-z="x" type="button" aria-label="Close">${icon("x")}</button></div>
    <div class="zstage"><div class="zcontent"></div></div>`;
  const stage = $(".zstage", box), content = $(".zcontent", box);
  const node = src.cloneNode(true);
  node.removeAttribute("id");
  if (node.tagName === "PRE" && node.querySelector("svg")) {
    // A rendered Mermaid chart: show the SVG at its real drawing size.
    const svg = node.querySelector("svg"), vb = svg.viewBox && svg.viewBox.baseVal;
    svg.removeAttribute("style");
    if (vb && vb.width) { svg.setAttribute("width", vb.width); svg.setAttribute("height", vb.height); }
    content.appendChild(svg);
  } else content.appendChild(node);
  document.body.appendChild(box);
  document.body.classList.add("zoom-open");
  let s = 1, x = 0, y = 0, fitS = 1;
  const apply = () => { content.style.transform = `translate(${x}px, ${y}px) scale(${s})`; };
  const fit = () => {
    content.style.transform = "none";
    const w = content.offsetWidth || 1, h = content.offsetHeight || 1;
    fitS = Math.min((stage.clientWidth - 32) / w, (stage.clientHeight - 32) / h, 4);
    s = fitS; x = (stage.clientWidth - w * s) / 2; y = (stage.clientHeight - h * s) / 2; apply();
  };
  const zoomAt = (f, cx = stage.clientWidth / 2, cy = stage.clientHeight / 2) => {
    const ns = Math.min(Math.max(s * f, fitS * 0.5, 0.2), 12);
    x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; apply();
  };
  const img = content.querySelector("img");
  if (img && !img.complete) img.onload = fit;
  requestAnimationFrame(fit);
  const close = () => { box.remove(); document.body.classList.remove("zoom-open"); removeEventListener("keydown", onKey); removeEventListener("resize", fit); src.closest(".zoomable")?.querySelector(".zoombtn")?.focus(); };
  const onKey = e => { if (e.key === "Escape") close(); else if (e.key === "+" || e.key === "=") zoomAt(1.25); else if (e.key === "-") zoomAt(0.8); else if (e.key === "0") fit(); };
  addEventListener("keydown", onKey); addEventListener("resize", fit);
  box.querySelectorAll("[data-z]").forEach(b => b.onclick = () => ({ in: () => zoomAt(1.25), out: () => zoomAt(0.8), fit, x: close })[b.dataset.z]());
  stage.addEventListener("wheel", e => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  stage.addEventListener("click", e => { if (e.target === stage && !moved) close(); });
  // Drag to pan; two fingers to pinch-zoom.
  const pts = new Map(); let last = null, pinch = 0, moved = false;
  stage.addEventListener("pointerdown", e => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = false; last = [e.clientX, e.clientY]; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  stage.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = stage.getBoundingClientRect();
      if (pinch) zoomAt(d / pinch, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
      pinch = d; moved = true; return;
    }
    const dx = e.clientX - last[0], dy = e.clientY - last[1];
    if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
    x += dx; y += dy; last = [e.clientX, e.clientY]; apply();
  });
  const up = e => { pts.delete(e.pointerId); pinch = 0; if (pts.size === 1) last = [...pts.values()][0]; };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  $("[data-z=x]", box).focus();
}
route(/^\/notes$/, () => {
  view.innerHTML = `<h1>Course notes</h1><p class="muted">From your CompTIA Security+ Notebook. One module per class day.</p>
  ${notesBanner()}${noteDays().map(([d, name]) => `<div class="card" style="margin-top:14px"><div class="between"><h2 style="margin:0">Day ${d}: ${esc(name)}</h2><a class="btn ghost" href="#/practice/day-${d}">Quiz me on Day ${d}</a></div>
    <p class="muted">${esc(DAY_SUMMARIES[d] || "")}</p>
    <div class="list">${NOTES.filter(s => s.day == d).map(s => `<a class="li" href="#/notes/${s.id}"><span class="ih${passed.has(s.id) ? " done" : isUnlocked(s) ? "" : " lk"}">${icon(passed.has(s.id) ? "check" : isUnlocked(s) ? "play" : "lock")} ${esc(s.title)} ${s.w ? `<span class="tag star">${icon("star")} Watchlist</span>` : ""}</span><span class="faint">${s.obj ? "Obj " + s.obj : ""}</span></a>`).join("")}</div></div>`).join("")}`;
});

route(/^\/notes\/([\w-]+)$/, id => {
  const s = SECTION[id]; if (!s) { location.hash = "#/notes"; return; }
  curDay = s.day;
  const daySecs = NOTES.filter(x => x.day === s.day), i = daySecs.indexOf(s);
  const gi = NOTES.indexOf(s), prev = NOTES[gi - 1], next = NOTES[gi + 1];
  const tabs = `<div class="faint" style="font-size:.85rem"><a href="#/notes">Notes</a> › Day ${s.day}: ${esc(DAYS[s.day])}</div>
  <div class="tabs">${noteDays().map(([d, n]) => `<a class="${+d === s.day ? "on" : ""}" href="#/notes/${NOTES.find(x => x.day == d).id}">Day ${d} · ${esc(n)}</a>`).join("")}</div>`;

  if (!isUnlocked(s) && !trackGate(s)) {
    const ti = trackOfDay(s.day);
    view.innerHTML = tabs + `<div class="card lockpage"><div class="bigic">${icon("lock")}</div><h1>${esc(s.title)}</h1>
      <p class="muted">This is part of <b>Track ${ti + 1}: ${esc(ROADMAP[ti].track)}</b>. Like a class, you move on to the next track only after you pass the <b>Track ${ti} exam</b> (750 or higher).</p>
      <div class="row" style="justify-content:center"><a class="btn" href="#/exam/track/t${ti}">Go to the Track ${ti} exam ›</a><a class="btn ghost" href="#/grades">My grades</a></div></div>`;
    return;
  }
  if (!isUnlocked(s)) {
    const need = NOTES[frontier()];
    view.innerHTML = tabs + `<div class="card lockpage"><div class="bigic">${icon("lock")}</div><h1>${esc(s.title)}</h1>
      <p class="muted">This section is locked. Sections unlock in order: pass each section's quiz with <b>${QUIZ_PASS * 100}% or higher</b> to open the next one.</p>
      <p>Next up: <b>Day ${need.day} · ${esc(need.title)}</b></p>
      <div class="row" style="justify-content:center"><a class="btn" href="#/notes/${need.id}">Go to ${esc(need.title)} ›</a></div></div>`;
    return;
  }

  const done = passed.has(id), n = quizSize(s), best = quizBest[id];
  const status = done ? `<span class="tag good">${icon("check")} Passed${best != null ? " · best " + best + "%" : ""}</span>`
    : best != null ? `<span class="tag bad">${icon("x")} Not passed yet · best ${best}%</span>` : `<span class="tag">Not attempted</span>`;
  const quizBtn = hasQuiz(s)
    ? `<a class="btn${done ? " ghost" : ""}" href="#/practice/${s.id}">${done ? "Retake section quiz" : `Take the section quiz (${n} Qs)`}</a>`
    : done ? "" : `<button class="btn" id="markDone" type="button">Mark complete &amp; continue ›</button>`;
  const nextBtn = !next ? "<span></span>" : done
    ? `<a class="btn ghost" href="#/notes/${next.id}">${esc(next.title)} ›</a>`
    : `<span class="btn ghost locked" title="Pass this section's quiz to unlock">${icon("lock")} ${esc(next.title)}</span>`;
  const dayDone = daySecs.filter(x => passed.has(x.id)).length;
  const dayWatch = WATCHLIST.filter(([, wid]) => SECTION[wid].day === s.day);

  view.innerHTML = tabs + `
  <div class="reader">
    <div class="toc"><input id="noteSearch" placeholder="Search all notes…" autocomplete="off"><div id="tocList"></div></div>
    <article class="note">
      <div class="row" style="margin-bottom:6px">${s.w ? `<span class="tag star">${icon("star")} Exam Watchlist</span>` : ""}${s.obj ? `<span class="tag">SY0-701 Obj ${s.obj}</span>` : ""}<span class="faint" style="font-size:.85rem">Section ${i + 1} of ${daySecs.length}</span></div>
      <h1>${esc(s.title)}</h1>
      ${tutor.noteButton(s)}
      ${i === 0 && DAY_SUMMARIES[s.day] ? `<div class="callout"><span class="ci">${icon("target")}</span><div class="cb"><b>Day ${s.day} in one sentence:</b> ${esc(DAY_SUMMARIES[s.day])}</div></div>` : ""}
      ${s.html}
      <div class="notefoot">
        ${prev ? `<a class="btn ghost" href="#/notes/${prev.id}">‹ ${esc(prev.title)}</a>` : "<span></span>"}
        ${quizBtn}
        ${nextBtn}
      </div>
    </article>
    <aside class="rail">
      <div class="card">
        <h2>${hasQuiz(s) ? "Section quiz" : "Section status"}</h2>
        <div style="margin-bottom:10px">${status}</div>
        <p class="hint" style="margin-top:0">${hasQuiz(s)
          ? `${n} questions from this section. Score <b>${QUIZ_PASS * 100}%+</b> to mark it read and unlock ${next ? `<b>${esc(next.title)}</b>` : "the end of the course"}.`
          : `This section has no quiz. Mark it complete after reading to unlock ${next ? `<b>${esc(next.title)}</b>` : "the end of the course"}.`}</p>
        ${quizBtn.replace('id="markDone"', 'id="markDone2"')}
      </div>
      <div class="card">
        <div class="between"><h2 style="margin:0">Day ${s.day} progress</h2><span class="hint">${dayDone}/${daySecs.length}</span></div>
        <div class="prog" style="margin:10px 0 6px"><div style="width:${dayDone / daySecs.length * 100}%"></div></div>
        <div class="steps">${daySecs.map(x => { const st = passed.has(x.id) ? "check" : isUnlocked(x) ? "play" : "lock"; return `<a class="${x.id === id ? "on" : ""} ${st === "lock" ? "lk" : ""}" href="#/notes/${x.id}"><span class="ck">${icon(st)}</span><span>${esc(x.title)}</span></a>`; }).join("")}</div>
      </div>
      ${noteCards(s).length ? `<div class="card"><h2 class="ih">${icon("bulb")} Remember it</h2><p class="hint" style="margin-top:0">${noteCards(s).length} fill-in-the-blank flashcards from this section's bold words. Underlined words open the glossary.</p><a class="btn ghost" href="#/memorize/${s.id}">Memorize this section</a></div>` : ""}
      ${dayWatch.length ? `<div class="card"><h2 class="ih">${icon("star")} Day ${s.day} on the exam</h2><div class="list">${dayWatch.map(([t, wid]) => `<a class="li" style="font-size:.86rem" href="#/notes/${wid}"><span>${t}</span></a>`).join("")}</div></div>` : ""}
    </aside>
  </div>`;
  const md = () => { passed.add(id); savePassed(); router(); };
  ["#markDone", "#markDone2"].forEach(sel => { const b = $(sel); if (b) b.onclick = md; });
  const toc = $("#tocList");
  const drawToc = term => {
    const t = term.trim().toLowerCase();
    const list = t ? NOTES.filter(x => (x.title + " " + x.html.replace(/<[^>]+>/g, " ")).toLowerCase().includes(t)) : daySecs;
    toc.innerHTML = (t ? `<div class="hint" style="margin:0 0 6px 4px">${list.length} match${list.length === 1 ? "" : "es"}</div>` : "") +
      list.map(x => { const st = passed.has(x.id) ? "check" : isUnlocked(x) ? "" : "lock"; return `<a class="${x.id === id ? "on" : ""} ${st === "lock" ? "lk" : ""}" href="#/notes/${x.id}"><span class="ck">${st ? icon(st) : ""}</span><span>${t ? `<span class="faint">D${x.day}</span> ` : ""}${esc(x.title)}${x.w ? ` <span class="starmini">${icon("star")}</span>` : ""}</span></a>`; }).join("");
  };
  drawToc("");
  $("#noteSearch").oninput = e => drawToc(e.target.value);
  $$(".note .ci[data-i]").forEach(el => { el.innerHTML = icon(el.dataset.i); });
  linkGlossary($(".note"));
  tutor.bindNotes();
  markZoomables();
  renderMermaid();
});

route(/^\/watchlist$/, () => {
  view.innerHTML = `<h1 class="ih">${icon("star")} Exam Watchlist</h1><p class="muted">The exam-heavy topics flagged in your notebook. Each one links to its notes.</p>
  <div class="card"><div class="list">${WATCHLIST.map(([t, id]) => { const s = SECTION[id]; return `<a class="li" href="#/notes/${id}"><span>${t}</span><span class="faint" style="white-space:nowrap">Day ${s.day} ›</span></a>`; }).join("")}</div></div>
  <div class="row" style="margin-top:16px"><a class="btn" href="#/practice/watchlist">Quiz me on the Watchlist</a></div>`;
});

// ═════════════════════════ practice (untimed, instant feedback) ═════════════════════════
let prac = null;
route(/^\/practice$/, () => {
  const sel = new Set(NOTES.filter(s => s.topics.length).map(s => s.id));
  let count = 20;
  view.innerHTML = `<h1>Practice quiz</h1><p class="muted">Untimed and not proctored. You see the answer and explanation after each question. To take a real-style test, use <a href="#/exam">Practice exam</a>.</p>
  <div class="card"><div class="between"><h2 style="margin:0">Sections</h2><div class="row"><button class="chip" id="pAll">All</button><button class="chip" id="pNone">None</button></div></div>
    <div id="pSecs" style="margin-top:10px"></div></div>
  <div class="card" style="margin-top:14px"><h2>Options</h2>
    <div class="row" id="pCount">${[10, 20, 30, 50, "All"].map(c => `<button class="chip" data-c="${c}" aria-pressed="${c === count}">${c}</button>`).join("")}</div>
    <label class="check" style="margin-top:12px"><input type="checkbox" id="pWeak"> Questions I've missed before come first</label>
    <label class="check" style="margin-top:6px"><input type="checkbox" id="pPbq" checked> Include performance-based questions</label>
    <p class="hint" id="pInfo"></p>
    <button class="btn" id="pGo">Start practice</button></div>`;
  const draw = () => {
    $("#pSecs").innerHTML = noteDays().map(([d, n]) => `<div style="margin:10px 0 4px" class="faint">Day ${d}: ${esc(n)}</div><div class="row">` +
      NOTES.filter(s => s.day == d && s.topics.length).map(s => `<button class="chip" data-id="${s.id}" aria-pressed="${sel.has(s.id)}">${esc(s.title)}</button>`).join("") + `</div>`).join("");
    $$("#pSecs .chip").forEach(b => b.onclick = () => { sel.has(b.dataset.id) ? sel.delete(b.dataset.id) : sel.add(b.dataset.id); draw(); });
    const pool = poolFor([...sel], $("#pPbq").checked);
    $("#pInfo").textContent = `${pool.length} questions available.`;
    $("#pGo").disabled = !pool.length;
  };
  $("#pAll").onclick = () => { NOTES.forEach(s => s.topics.length && sel.add(s.id)); draw(); };
  $("#pNone").onclick = () => { sel.clear(); draw(); };
  $("#pPbq").onchange = draw;
  $$("#pCount .chip").forEach(b => b.onclick = () => { count = b.dataset.c === "All" ? "All" : +b.dataset.c; $$("#pCount .chip").forEach(x => x.setAttribute("aria-pressed", x === b)); });
  $("#pGo").onclick = () => startPractice(poolFor([...sel], $("#pPbq").checked), count, $("#pWeak").checked, "Custom practice");
  draw();
});

function poolFor(secIds, withPbq) {
  const topics = new Set(secIds.flatMap(id => SECTION[id].topics));
  return [...QUESTIONS.filter(q => topics.has(q.t)).map(q => [q, false]), ...(withPbq ? PBQS.filter(p => topics.has(p.t)).map(p => [p, true]) : [])];
}

route(/^\/practice\/([\w-]+)$/, key => {
  let ids, label;
  if (key === "watchlist") { ids = NOTES.filter(s => s.w).map(s => s.id); label = "Exam Watchlist"; }
  else if (key.startsWith("day-")) { const d = +key.slice(4); ids = NOTES.filter(s => s.day === d).map(s => s.id); label = `Day ${d}: ${DAYS[d]}`; }
  else if (key === "missed" && prac && prac.missed) { return startPractice(prac.missed, "All", false, "Retry missed"); }
  else if (key === "weak") {
    const weak = new Set(topicAccuracy().filter(t => t.seen >= 3 && t.acc < .8).map(t => t.t));
    const maxDay = Math.max(0, ...NOTES.map(s => +s.day));
    const pool = QUESTIONS.filter(q => weak.has(q.t) && +q.d <= maxDay).map(q => [q, false]);
    if (!pool.length) { location.hash = "#/grades"; return; }
    return startPractice(pool, 15, true, "Weak spots drill");
  }
  else if (SECTION[key]) {
    const sec = SECTION[key];
    if (!isUnlocked(sec) || !hasQuiz(sec)) { location.hash = "#/notes/" + key; return; }
    return startPractice(poolFor([key], true), QUIZ_MAX, false, "Section quiz · " + sec.title, key);
  }
  else { location.hash = "#/practice"; return; }
  startPractice(poolFor(ids, true), 25, false, label);
});

// ── AI rewording: a question you've already seen comes back reworded, never word for word ──
let aiDown = "";   // set when the AI isn't reachable, so we don't keep waiting on it
const chunk = (a, n) => range(Math.ceil(a.length / n)).map(i => a.slice(i * n, i * n + n));
const plainNotes = t => { const s = TOPIC_SECTION[t]; return s ? s.html.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").slice(0, 1200) : ""; };
async function aiGenerate(reqs) {
  if (aiDown) throw new Error(aiDown);
  try { return (await Cloud.ai("generate", reqs)).questions || []; }
  catch (e) { if (/set up|limit|Sign in/i.test(e.message)) aiDown = e.message; throw e; }
}
// Rewords the given MCQ items in place (batches of 10, in parallel). Returns how many couldn't be.
async function rewordItems(items, onBatch) {
  let failed = 0;
  await Promise.all(chunk(items, 10).map(async group => {
    try {
      const qs = await aiGenerate({ items: group.map(it => ({ mode: "reword", topic: it.q.t, q: it.q.q, c: it.q.c, e: it.q.e, n: nCorrect(it.q) })) });
      group.forEach((it, i) => {
        const x = qs[i]; if (!x) { failed++; return; }
        it.q = { d: it.q.d, t: it.q.t, w: it.q.w, x: it.q.x, q: x.q, c: x.c, e: x.e, ...(x.n === 2 ? { n: 2 } : {}), ai: "reword", of: qid(it.q) };
        it.order = shuffle(range(x.c.length)); it.pick = [];
      });
    } catch { failed += group.length; }
    onBatch && onBatch();
  }));
  return failed;
}
const loadingHTML = (title, msg) => `<div class="card loadcard" id="freshLoad"><span class="spin"></span><div><h2 style="margin:0 0 4px">${esc(title)}</h2><p class="muted" style="margin:0" id="freshMsg">${esc(msg)}</p></div></div>`;

let pracToken = 0;
async function startPractice(pool, count, weakFirst, label, gate) {
  let list = shuffle(pool);
  const wasSeen = ([q, p]) => !p && seen.has(statKey(q)) ? 1 : 0;
  if (weakFirst) { const r = ([q, p]) => { if (p) return .5; const s = stats[statKey(q)]; return s ? (s.miss + 1) / (s.seen + 2) : .5; }; list.sort((a, b) => r(b) - r(a)); }
  else { const bk = ([q, p]) => !p && q.b ? 0 : 1; list.sort((a, b) => wasSeen(a) - wasSeen(b) || bk(a) - bk(b)); } // unseen first, main bank first
  if (count !== "All") list = list.slice(0, count);
  list.sort((a, b) => b[1] - a[1]); // PBQs first
  const items = list.map(([x, p]) => newItem(x, p));
  const stale = items.filter(it => it.k === "mcq" && !it.q.ai && seen.has(statKey(it.q)));
  const my = ++pracToken;
  let note = "";
  if (stale.length && !aiDown) {
    view.innerHTML = loadingHTML("Getting fresh questions ready", `You've seen ${stale.length} of these before, so the AI is rewording ${stale.length === 1 ? "it" : "them"}. This takes a few seconds.`);
    const failed = await rewordItems(stale);
    if (my !== pracToken || !$("#freshLoad")) return; // you went somewhere else
    if (failed) note = `${failed} question${failed === 1 ? " is a repeat" : "s are repeats"} because the AI couldn't reword ${failed === 1 ? "it" : "them"}${aiDown ? ": " + aiDown : "."}`;
  } else if (stale.length) note = `${stale.length} question${stale.length === 1 ? " is a repeat" : "s are repeats"} (AI rewording is unavailable: ${aiDown})`;
  prac = { label, gate, i: 0, items, checked: false, note, before: attributes() };
  drawPractice();
}

function drawPractice() {
  const it = prac.items[prac.i], N = prac.items.length;
  view.innerHTML = `<div class="between"><div><div class="faint" style="font-size:.85rem">Practice · ${esc(prac.label)}</div><h2 style="margin:4px 0 0">Question ${prac.i + 1} of ${N}</h2></div>
    <a class="btn ghost" href="#/practice" id="pQuit">${prac.gate ? "Quit quiz" : "End practice"}</a></div>
    <div class="prog" style="margin:12px 0 18px"><div style="width:${prac.i / N * 100}%"></div></div>
    ${prac.note && prac.i === 0 ? `<p class="hint">${icon("info")} ${esc(prac.note)}</p>` : ""}
    <div class="card"><div id="pQ"></div><div id="pFb"></div>
    <div class="between" style="margin-top:16px"><span class="hint">${it.k === "mcq" ? "Press A–D to pick, then Enter to check." : ""}</span><button class="btn" id="pBtn" disabled>Check answer</button></div></div>`;
  prac.checked = false;
  const btn = $("#pBtn");
  renderInteractive(it, $("#pQ"), () => { btn.disabled = !answered(it); });
  btn.disabled = !answered(it);
  $("#pQuit").onclick = e => { e.preventDefault(); practiceSummary(); };
  btn.onclick = () => {
    if (!prac.checked) {
      prac.checked = true;
      const g = grade(it);
      if (it.k === "mcq") { const k = statKey(it.q); if (k) { const s = stats[k] ||= { seen: 0, miss: 0 }; s.seen++; if (g.frac < 1) s.miss++; save(K.stats, stats); } markSeen([it.q]); }
      it.done = true;
      $("#pQ").innerHTML = ""; $("#pFb").innerHTML = reviewHTML(it);
      btn.textContent = prac.i === N - 1 ? "See summary" : "Next question ›"; btn.focus();
    } else if (prac.i < N - 1) { prac.i++; drawPractice(); }
    else practiceSummary();
  };
}

function practiceSummary() {
  const done = prac.items.filter(i => i.done);
  const gate = prac.gate && SECTION[prac.gate];
  if (!done.length) { location.hash = gate ? "#/notes/" + gate.id : "#/practice"; router(); return; }
  const pts = done.reduce((a, i) => a + grade(i).frac, 0);
  prac.missed = done.filter(i => grade(i).frac < 1).map(i => [i.k === "mcq" ? i.q : i.p, i.k === "pbq"]);
  // Section quizzes are scored over ALL questions (quitting early counts the rest as wrong).
  const pct = Math.round(pts / (gate ? prac.items.length : done.length) * 100);
  let head;
  const lv0 = progress().lv;
  if (gate) {
    const ok = pct >= QUIZ_PASS * 100;
    quizBest[gate.id] = Math.max(quizBest[gate.id] || 0, pct); save(K.best, quizBest);
    const wasNew = ok && !passed.has(gate.id);
    if (ok) { passed.add(gate.id); savePassed(); }
    const next = NOTES[NOTES.indexOf(gate) + 1];
    head = `<div class="card report"><div class="faint" style="font-size:.8rem;letter-spacing:.08em;text-transform:uppercase">Section quiz</div><h1 style="margin-top:4px">${esc(gate.title)}</h1>
      <div class="grid g3" style="align-items:center;margin-top:12px"><div><div class="hint">Your score</div><div class="bigscore">${pct}%</div></div>
      <div><div class="hint">Needed to pass</div><div class="bigscore" style="color:var(--muted)">${QUIZ_PASS * 100}%</div></div>
      <div><div class="verdict ${ok ? "pass" : "fail"}">${icon(ok ? "check" : "x")} ${ok ? "PASSED" : "NOT PASSED"}</div></div></div>
      ${ok ? levelUpHTML(lv0) : ""}
      <p>${ok ? (wasNew ? `This section is now marked as read.${next ? ` <b>${esc(next.title)}</b> is unlocked.` : " You've finished every section."}` : "Passed again. Nice.")
        : `You need ${QUIZ_PASS * 100}% to mark this section as read and unlock the next one. Review what you missed below, re-read the notes, and retake it. Questions you've already seen come back reworded.`}</p>
      <div class="row">${ok && next ? `<a class="btn" href="#/notes/${next.id}">Continue to ${esc(next.title)} ›</a>` : ""}
        <a class="btn${ok ? " ghost" : ""}" href="#/notes/${gate.id}">‹ Back to the notes</a>
        ${!ok ? `<button class="btn ghost" id="pRetake">Retake quiz</button>` : ""}</div></div>`;
  } else {
    head = `<h1>Practice summary</h1><div class="card"><div class="bigscore">${pct}%</div>
    <p class="muted">${esc(prac.label)} · ${done.length} answered · ${prac.missed.length} missed</p>
    <div class="row"><a class="btn ghost" href="#/practice">New practice</a>${prac.missed.length ? `<a class="btn" href="#/practice/missed">Retry the ${prac.missed.length} I missed</a>` : ""}</div></div>`;
  }
  view.innerHTML = head + `
    <div class="card" style="margin-top:14px"><h2>Review</h2>${done.map((it, i) => reviewHTML(it, i + 1)).join("")}</div>`;
  { const r = $("#view .card"); if (r) r.insertAdjacentHTML("beforeend", attrGainHTML(prac.before)); }
  tutor.refresh();
  const rt = $("#pRetake"); if (rt) rt.onclick = () => { location.hash = "#/practice/" + gate.id; router(); };
  window.scrollTo(0, 0);
  if (gate ? pct >= QUIZ_PASS * 100 : pct >= 90 && done.length >= 5) celebrate();
}

document.addEventListener("keydown", e => {
  if (!prac || activeExam() || !$("#pBtn") || e.ctrlKey || e.metaKey || e.altKey || /select|input/i.test(e.target.tagName)) return;
  const idx = "abcdef".indexOf(e.key.toLowerCase());
  const ch = $$("#pQ .choice");
  if (idx >= 0 && ch[idx] && !prac.checked) ch[idx].click();
  else if (e.key === "Enter" && !$("#pBtn").disabled && e.target.id !== "pBtn") { e.preventDefault(); $("#pBtn").click(); }
});

// ═════════════════════════ score reports ═════════════════════════
route(/^\/results$/, () => {
  const at = attempts();
  view.innerHTML = `<h1>Score reports</h1><p class="muted">Every practice exam you've finished, newest first. Saved in this browser.</p>
  <div class="card">${at.length ? `<table class="plain"><tr><th>Date</th><th>Exam</th><th>Result</th><th class="num">Score</th><th></th></tr>${at.map(a => `<tr><td>${fmtDate(a.date)}</td><td>${a.kind ? `<b>${esc(examKind(a.kind))}</b> · ` : ""}${a.len} questions${a.endReason !== "submitted" ? ` <span class="tag ${a.endReason === "terminated" ? "bad" : ""}">${a.endReason === "terminated" ? "Ended by proctor" : "Time expired"}</span>` : ""}</td><td>${a.scaled >= PASS ? `<span class="ok">${icon("check")} Pass</span>` : `<span class="no">${icon("x")} Fail</span>`}</td><td class="num"><b>${a.scaled}</b></td><td class="num"><a href="#/results/${a.id}">View report ›</a></td></tr>`).join("")}</table>`
    : `<p class="muted">No exams yet.</p><a class="btn" href="#/exam">Take a practice exam</a>`}</div>`;
});

route(/^\/results\/(\w+)$/, id => {
  const a = attempts().find(x => x.id === id); if (!a) { location.hash = "#/results"; return; }
  const pass = a.scaled >= PASS;
  // objectives missed (CompTIA reports list the objectives where you missed questions)
  const obj = {};
  a.items.forEach(it => { const s = TOPIC_SECTION[topicOf(it)]; const o = s && s.obj || (it.q && it.q.obj) || "—"; const g = grade(it); (obj[o] ||= { r: 0, n: 0 }); obj[o].n += g.max; obj[o].r += g.pts; });
  const missedObj = Object.entries(obj).filter(([, v]) => v.r < v.n).sort();
  const tp = {};
  a.items.forEach(it => { const t = topicOf(it); const g = grade(it); (tp[t] ||= { r: 0, n: 0, d: dayOf(it) }); tp[t].r += g.frac; tp[t].n++; });
  const mcq = a.items.filter(i => i.k === "mcq"), pbq = a.items.filter(i => i.k === "pbq");
  const mcqRight = mcq.filter(i => grade(i).frac === 1).length;
  const pbqPts = pbq.reduce((s, i) => s + grade(i).pts, 0);
  const strikes = a.log.filter(l => l.strike).length;

  view.innerHTML = `
  <div class="between noprint"><a href="#/results">‹ All score reports</a><button class="btn ghost" id="printBtn">Print / save PDF</button></div>
  <div class="card report" style="margin-top:12px">
    <div class="faint" style="font-size:.8rem;letter-spacing:.08em;text-transform:uppercase">Score report · ${a.kind ? esc(examKind(a.kind)) : "practice exam"}</div>
    <h1 style="margin-top:4px">CompTIA Security+ (SY0-701)</h1>
    <div class="muted">${fmtDate(a.date)} · ${a.len} questions · ${a.minutes} min allowed · time used ${fmtTime(a.usedSec)}</div>
    <div class="grid g3" style="margin-top:20px;align-items:center">
      <div><div class="hint">Your score</div><div class="bigscore">${a.scaled}</div></div>
      <div><div class="hint">Passing score</div><div class="bigscore" style="color:var(--muted)">${PASS}</div></div>
      <div><div class="hint">Result</div><div class="verdict ${pass ? "pass" : "fail"}">${icon(pass ? "check" : "x")} ${pass ? "PASS" : "FAIL"}</div></div>
    </div>
    <div class="scale"><div class="fill" style="width:${(a.scaled - 100) / 8}%"></div>
      <div class="mk" style="left:${(PASS - 100) / 8}%"><b>750</b></div><span class="ends" style="left:0">100</span><span class="ends" style="right:0">900</span></div>
    ${a.kind ? gatedResultHTML(a) : ""}
    ${a.endReason === "terminated" ? `<div class="callout warn">${icon("stop")} <b>Exam ended by the proctor</b> after ${MAX_STRIKES} integrity violations. Unanswered questions were scored as incorrect.</div>` : a.endReason === "time" ? `<div class="callout tip">${icon("timer")} <b>Time expired.</b> Unanswered questions were scored as incorrect.</div>` : ""}
    <p class="hint">Scored like CompTIA's 100–900 scale: multiple choice = 1 point (a "choose two" needs both right), PBQs = ${PBQ_PTS} points with partial credit. CompTIA doesn't publish its exact scaling, so treat this as an estimate. Here, 750 ≈ ${Math.round((PASS - 100) / 8)}% of points.</p>
  </div>

  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2>Exam objectives you missed questions on</h2>
      ${missedObj.length ? `<table class="plain">${missedObj.map(([o, v]) => `<tr><td><b>${o}</b> ${esc(OBJECTIVES[o] || "")}</td><td class="num">${Math.round(v.r / v.n * 100)}%</td></tr>`).join("")}</table>` : `<p class="ok">None. Perfect score.</p>`}
      <p class="hint">This is the same format CompTIA uses on its real score reports.</p></div>
    <div class="card"><h2>Breakdown</h2>
      <table class="plain"><tr><td>Multiple choice</td><td class="num">${mcqRight}/${mcq.length}</td></tr>
      <tr><td>Performance-based</td><td class="num">${pbqPts.toFixed(1)}/${pbq.length * PBQ_PTS} pts</td></tr>
      <tr><td>Unanswered</td><td class="num">${a.items.filter(i => !answered(i)).length}</td></tr>
      <tr><td>Proctor violations</td><td class="num">${strikes}/${MAX_STRIKES}</td></tr></table></div>
  </div>

  <div class="card" style="margin-top:14px"><h2>By topic (weakest first)</h2>
    <table class="plain"><tr><th>Topic</th><th>Notes</th><th class="num">Score</th></tr>${Object.entries(tp).sort((x, y) => x[1].r / x[1].n - y[1].r / y[1].n).map(([t, v]) => { const s = TOPIC_SECTION[t], p = v.r / v.n; return `<tr><td>Day ${v.d} · ${esc(t)}</td><td>${s ? `<a href="#/notes/${s.id}">Read ›</a>` : ""}</td><td class="num">${(+v.r.toFixed(1))}/${v.n}<span class="meter"><div style="width:${p * 100}%"></div></span></td></tr>`; }).join("")}</table></div>

  ${a.log.length ? `<div class="card" style="margin-top:14px"><h2>Proctor log</h2><table class="plain">${a.log.map(l => `<tr><td style="white-space:nowrap" class="faint">${fmtTime((l.at - a.start) / 1000)}</td><td>${l.strike ? '<span class="tag bad">Violation</span>' : '<span class="tag">Flag</span>'}</td><td>${esc(l.msg)}</td></tr>`).join("")}</table></div>` : ""}

  <div class="card" style="margin-top:14px"><div class="between"><h2 style="margin:0">Review every question</h2>
    <div class="row noprint" id="rvF"><button class="chip" data-f="all" aria-pressed="true">All (${a.items.length})</button><button class="chip" data-f="wrong" aria-pressed="false">Missed (${a.items.filter(i => grade(i).frac < 1).length})</button><button class="chip" data-f="right" aria-pressed="false">Correct</button><button class="chip" data-f="pbq" aria-pressed="false">PBQs</button></div></div>
    <div id="rvList">${a.items.map((it, i) => reviewHTML(it, i + 1)).join("")}</div>
    ${a.items.some(i => grade(i).frac < 1) ? `<div class="row noprint" style="margin-top:16px"><button class="btn" id="rvRetry">Practice the ones I missed</button></div>` : ""}
  </div>`;
  $$("#rvF .chip").forEach(b => b.onclick = () => {
    $$("#rvF .chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$("#rvList .rv").forEach(el => el.hidden = !(b.dataset.f === "all" || (b.dataset.f === "pbq" ? el.dataset.k === "pbq" : el.dataset.st === b.dataset.f)));
  });
  $("#printBtn").onclick = () => print();
  const rr = $("#rvRetry");
  if (rr) rr.onclick = () => startPractice(a.items.filter(i => grade(i).frac < 1).map(i => [i.k === "mcq" ? i.q : i.p, i.k === "pbq"]), "All", false, "Missed on exam " + fmtDate(a.date));
});

// ═════════════════════════ profile ═════════════════════════
// Uploaded pictures are cropped to a square and re-drawn as a 256px JPEG on this device, so only
// plain image pixels are ever stored (no SVG/script, no photo location data).
async function shrinkImage(file) {
  if (!file || !/^image\//.test(file.type)) throw new Error("Choose an image file (JPG, PNG, HEIC, WebP).");
  if (file.size > 20e6) throw new Error("That image is over 20 MB. Choose a smaller one.");
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("That image couldn't be opened. Try a JPG or PNG.")); i.src = url; });
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const sz = Math.min(img.naturalWidth, img.naturalHeight);
    c.getContext("2d").drawImage(img, (img.naturalWidth - sz) / 2, (img.naturalHeight - sz) / 2, sz, sz, 0, 0, 256, 256);
    return c.toDataURL("image/jpeg", 0.85);
  } finally { URL.revokeObjectURL(url); }
}

route(/^\/profile$/, () => {
  const p = progress(), bs = badges(p), got = bs.filter(b => b.got).length, u = Cloud.user;
  const since = u.created_at ? new Date(u.created_at).toLocaleDateString([], { month: "long", year: "numeric" }) : "";
  view.innerHTML = `
  <div class="card profcard">
    <div class="banner"></div>
    <div class="profhead">
      <div class="bigav">${avatarHTML(settings, 120)}</div>
      <div class="profname">
        <h1 id="pfName">${esc(displayName())}</h1>
        <div class="hint">${esc(p.rank)} · Lv ${p.lv}${since ? " · studying since " + since : ""}</div>
      </div>
      <button class="btn ghost" id="pfEdit">${icon("pencil")} Edit name</button>
    </div>
    <form id="pfForm" class="row" hidden style="margin-top:12px"><input id="pfInput" maxlength="40" autocomplete="nickname" value="${esc(displayName())}"><button class="btn" type="submit">Save</button><button class="btn ghost" type="button" id="pfCancel">Cancel</button><span class="hint" id="pfMsg"></span></form>
    <div style="margin-top:18px">${levelBar(p)}</div>
  </div>

  <div class="grid g4" style="margin-top:14px">
    <div class="card tile"><div class="ticon">${icon("bolt")}</div><div class="n">${p.xp}</div><div class="l">Total XP</div></div>
    <div class="card tile"><div class="ticon">${icon("flame")}</div><div class="n">${p.st.cur}</div><div class="l">Day streak (best ${p.st.best})</div></div>
    <div class="card tile"><div class="ticon">${icon("target")}</div><div class="n">${p.answered}</div><div class="l">Questions answered</div></div>
    <div class="card tile"><div class="ticon">${icon("medal")}</div><div class="n">${got}/${bs.length}</div><div class="l">Badges earned</div></div>
  </div>

  <div class="card" style="margin-top:14px"><div class="between"><h2 style="margin:0">Profile picture</h2><span class="hint">Pick a character or upload your own</span></div>
    <div class="avgrid" id="avGrid">
      ${AVATARS.map(a => `<button type="button" class="avpick" data-av="${a.id}" aria-pressed="${settings.avatar === a.id}">${avatarSVG(a.id)}<span>${a.name}</span></button>`).join("")}
      <label class="avpick upload" aria-pressed="${settings.avatar === "upload"}">${settings.avatarImg && SAFE_IMG.test(settings.avatarImg) ? `<span class="avatar"><img src="${settings.avatarImg}" alt=""></span>` : `<span class="upic">${icon("upload")}</span>`}<span>${settings.avatarImg ? "Your photo" : "Upload photo"}</span><input type="file" id="avFile" accept="image/*" hidden></label>
    </div>
    <p class="hint" id="avMsg">Uploaded photos are cropped to a square, shrunk to 256 pixels, and saved to your account. Only you can see them.</p>
    ${settings.avatarImg ? `<button class="btn ghost" id="avRemove" type="button">Remove my photo</button>` : ""}
  </div>

  <div class="card" style="margin-top:14px"><h2>Badges</h2>
    <div class="badges">${bs.map(b => `<div class="badge${b.got ? " got" : ""}" title="${esc(b.how)}"><div class="bic">${icon(b.got ? b.ic : "lock")}</div><div><b>${esc(b.name)}</b><div class="hint">${esc(b.how)}</div></div></div>`).join("")}</div>
  </div>

  <div class="card" style="margin-top:14px"><h2>How XP works</h2>
    <p class="hint" style="margin-top:0">You only level up by <b>passing tests</b>. Answering practice questions, or finishing an exam you didn't pass, doesn't give XP.</p>
    <table class="plain"><tr><td>Pass a section quiz (80%+)</td><td class="num">+${XP.quiz}</td></tr>
    <tr><td>Score 100% on a section quiz</td><td class="num">+${XP.perfect}</td></tr><tr><td>Pass a practice exam (750+)</td><td class="num">+${XP.exam} each</td></tr></table>
    <p class="hint">Ranks: ${RANKS.map((r, i) => `<span class="${i + 1 === p.lv ? "ok" : ""}">${i + 1}. ${r}</span>`).join(" · ")}</p></div>`;

  const form = $("#pfForm");
  $("#pfEdit").onclick = () => { form.hidden = false; $("#pfInput").focus(); $("#pfInput").select(); };
  $("#pfCancel").onclick = () => { form.hidden = true; };
  form.onsubmit = async e => {
    e.preventDefault();
    const name = $("#pfInput").value.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 40);
    if (!name) { $("#pfMsg").textContent = "Enter a name."; return; }
    $("#pfMsg").textContent = "Saving…";
    const { error } = await Cloud.updateName(name);
    if (error) { $("#pfMsg").textContent = error.message; return; }
    $("#pfName").textContent = name; form.hidden = true; drawWho();
  };
  $$("#avGrid [data-av]").forEach(b => b.onclick = () => { setSetting("avatar", b.dataset.av); router(); });
  $("#avFile").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    $("#avMsg").textContent = "Processing…";
    try { const data = await shrinkImage(f); settings.avatarImg = data; setSetting("avatar", "upload"); router(); }
    catch (err) { $("#avMsg").textContent = err.message; $("#avMsg").className = "hint no"; }
  };
  const uploadTile = $("#avGrid .upload");
  uploadTile.onclick = e => { if (settings.avatarImg && e.target.id !== "avFile" && settings.avatar !== "upload") { e.preventDefault(); setSetting("avatar", "upload"); router(); } };
  const rm = $("#avRemove"); if (rm) rm.onclick = () => { settings.avatarImg = ""; setSetting("avatar", settings.avatar === "upload" ? "cat" : settings.avatar); router(); };
});


// ═════════════════════════ study tools: glossary + memorize (spaced repetition) ═════════════════════════
const maxStudyDay = () => Math.max(1, ...NOTES.filter(s => isUnlocked(s) || passed.has(s.id)).map(s => +s.day));
const inQuiz = () => { const m = location.hash.match(/^#\/practice\/([\w-]+)$/); return !!(m && SECTION[m[1]] && !$("#view .report")); };
const glText = g => g.a ? `${g.x}. ${g.d}` : g.d;

// ── Glossary links inside the notes: the first mention of each term in a section gets a dotted underline; tap for the meaning.
const GL_INDEX = (() => {
  const by = {}, keys = [];
  GLOSSARY.forEach((g, i) => { by[g.k.toLowerCase()] = i; keys.push(g.k); });
  keys.sort((a, b) => b.length - a.length);
  const re = new RegExp(`(?<![\\w-])(${keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\w-])`, "gi");
  return { by, re };
})();
function linkGlossary(root) {
  if (!root) return;
  const used = new Set();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("pre, code, a, svg, h1, h2, h3, .gl, .zoombtn, button, .tag") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    const txt = node.nodeValue; GL_INDEX.re.lastIndex = 0;
    let m, last = 0, frag = null;
    while ((m = GL_INDEX.re.exec(txt))) {
      const i = GL_INDEX.by[m[1].toLowerCase()], g = GLOSSARY[i];
      // acronyms must match their capitals exactly ("MAC" yes, "mac" no)
      if (i == null || used.has(i) || (g.a && m[1] !== g.k)) continue;
      used.add(i); frag ||= document.createDocumentFragment();
      frag.append(txt.slice(last, m.index));
      const s = document.createElement("span"); s.className = "gl"; s.dataset.g = i; s.tabIndex = 0; s.textContent = m[1]; s.setAttribute("role", "button");
      frag.append(s); last = m.index + m[1].length;
    }
    if (frag) { frag.append(txt.slice(last)); node.replaceWith(frag); }
  });
}
function showGlPop(el) {
  $$(".glpop").forEach(p => p.remove());
  const g = GLOSSARY[+el.dataset.g]; if (!g) return;
  const p = document.createElement("div"); p.className = "glpop"; p.setAttribute("role", "tooltip");
  p.innerHTML = `<b>${esc(g.k)}</b>${g.a ? `<div class="glx">${esc(g.x)}</div>` : ""}<div>${esc(g.d)}</div><div class="hint">Day ${g.day} · <a href="#/glossary?q=${encodeURIComponent(g.k)}">Glossary ›</a></div>`;
  document.body.appendChild(p);
  const r = el.getBoundingClientRect(), w = Math.min(320, innerWidth - 20);
  p.style.width = w + "px";
  p.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + "px";
  const below = r.bottom + 8, h = p.offsetHeight;
  p.style.top = (below + h > innerHeight - 10 ? r.top - h - 8 : below) + scrollY + "px";
}
document.addEventListener("click", e => {
  const el = e.target.closest(".gl"); if (el) { e.preventDefault(); e.stopPropagation(); showGlPop(el); return; }
  if (!e.target.closest(".glpop")) $$(".glpop").forEach(p => p.remove());
}, true);
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("gl")) showGlPop(e.target); if (e.key === "Escape") $$(".glpop").forEach(p => p.remove()); });
addEventListener("hashchange", () => $$(".glpop").forEach(p => p.remove()));

// ── Glossary list (page + slide-out drawer reachable from every page except quizzes/exams)
function glListHTML(q, mode, scope) {
  const t = q.trim().toLowerCase(), md = maxStudyDay();
  const list = GLOSSARY.filter(g => (mode === "all" || (mode === "acr") === !!g.a) && (scope === "all" || g.day <= md)
    && (!t || (g.k + " " + (g.x || "") + " " + g.d).toLowerCase().includes(t)))
    .sort((a, b) => a.k.localeCompare(b.k, "en", { sensitivity: "base" }));
  if (!list.length) return `<p class="muted">No matches${scope !== "all" ? `. Try <b>Whole course</b>: you've studied up to Day ${md}.` : "."}</p>`;
  let letter = "";
  return list.map(g => { const L = g.k[0].toUpperCase(); const head = L !== letter ? `<div class="gletter">${(letter = L)}</div>` : "";
    return head + `<div class="glrow"><div class="glk">${esc(g.k)}${g.a ? "" : ""}</div><div>${g.a ? `<div class="glx">${esc(g.x)}</div>` : ""}<div class="muted">${esc(g.d)}</div></div><span class="faint gld">Day ${g.day}</span></div>`; }).join("");
}
function glControls(id, st) {
  return `<input class="glsearch" id="${id}Q" placeholder="Search ${GLOSSARY.length} terms and acronyms…" autocomplete="off" value="${esc(st.q)}">
    <div class="row" style="margin:10px 0">
      <div class="seg">${[["all", "All"], ["acr", "Acronyms"], ["term", "Key terms"]].map(([v, l]) => `<button type="button" data-gm="${v}" aria-pressed="${st.mode === v}">${l}</button>`).join("")}</div>
      <div class="seg">${[["studied", `Studied (Days 1–${maxStudyDay()})`], ["all", "Whole course"]].map(([v, l]) => `<button type="button" data-gs="${v}" aria-pressed="${st.scope === v}">${l}</button>`).join("")}</div></div>`;
}
function bindGl(host, id, st, draw) {
  const q = $(`#${id}Q`, host); q.oninput = () => { st.q = q.value; draw(false); };
  $$("[data-gm]", host).forEach(b => b.onclick = () => { st.mode = b.dataset.gm; draw(true); });
  $$("[data-gs]", host).forEach(b => b.onclick = () => { st.scope = b.dataset.gs; draw(true); });
}
const glState = { q: "", mode: "all", scope: "studied" };
route(/^\/glossary(?:\?q=(.*))?$/, q => {
  if (q != null) { glState.q = decodeURIComponent(q); glState.scope = "all"; }
  const draw = full => {
    if (full) {
      view.innerHTML = `<h1 class="ih">${icon("book")} Glossary</h1><p class="muted">The acronyms and key terms that matter most for SY0-701. Words from this list are underlined in your notes: tap one to see its meaning. Want to lock them in? <a href="#/memorize">Memorize them with flashcards ›</a></p>
        <div class="card">${glControls("gp", glState)}<div id="gpList" class="gllist"></div></div>`;
      bindGl(view, "gp", glState, draw);
    }
    $("#gpList").innerHTML = glListHTML(glState.q, glState.mode, glState.scope);
  };
  draw(true);
});
const drawerState = { q: "", mode: "all", scope: "studied", open: false };
function drawGlossaryFab() {
  let fab = $("#glFab"), dr = $("#glDrawer");
  const hide = inQuiz() || /^#\/(glossary|exam\/check)/.test(location.hash);
  if (!fab) { fab = document.createElement("button"); fab.id = "glFab"; fab.type = "button"; fab.className = "glfab"; fab.innerHTML = `${icon("book")}<span>Glossary</span>`; fab.setAttribute("aria-label", "Open the glossary");
    fab.onclick = () => { drawerState.open = !drawerState.open; drawGlossaryFab(); }; $("#app").appendChild(fab); }
  fab.hidden = hide;
  if (hide || !drawerState.open) { if (dr) dr.remove(); drawerState.open = false; return; }
  if (!dr) { dr = document.createElement("aside"); dr.id = "glDrawer"; dr.className = "gldrawer"; dr.setAttribute("aria-label", "Glossary");
    dr.innerHTML = `<div class="between"><b class="ih">${icon("book")} Glossary</b><button class="ib" id="glClose" type="button" aria-label="Close">${icon("x")}</button></div>${glControls("gd", drawerState)}<div id="gdList" class="gllist"></div>`;
    $("#app").appendChild(dr);
    $("#glClose").onclick = () => { drawerState.open = false; drawGlossaryFab(); };
    bindGl(dr, "gd", drawerState, full => { if (full) { dr.remove(); drawGlossaryFab(); } else $("#gdList").innerHTML = glListHTML(drawerState.q, drawerState.mode, drawerState.scope); });
    setTimeout(() => { const i = $("#gdQ"); if (i) i.focus(); }, 30);
  }
  $("#gdList").innerHTML = glListHTML(drawerState.q, drawerState.mode, drawerState.scope);
}
addEventListener("hashchange", () => setTimeout(drawGlossaryFab, 0));
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawerState.open) { drawerState.open = false; drawGlossaryFab(); } });

// ── Memorize: flashcards with spaced repetition.
// Each card sits in a box 0–6. Remembering it moves it up a box and pushes the next review further out;
// forgetting drops it back to box 0 and it comes back in this same session.
const SRS_DAYS = [0, 1, 2, 4, 8, 16, 32];
const NEW_PER_DAY = 15;
const srs = load(K.srs, {});
const saveSrs = () => save(K.srs, srs);
const DAY_MS = 864e5;
const strHash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

// Cards made from your own notes: each bolded phrase becomes a fill-in-the-blank.
function noteCards(sec) {
  if (!sec || !sec.html) return [];
  const box = document.createElement("div"); box.innerHTML = sec.html;
  const out = [], seenTxt = new Set();
  box.querySelectorAll("li, p, td, .cb").forEach(el => {
    if (el.querySelector("li, p, table") || el.closest("pre")) return;
    const full = el.textContent.replace(/\s+/g, " ").trim();
    if (full.length < 25 || full.length > 260) return;
    [...el.querySelectorAll("b, strong")].forEach(b => {
      const ans = b.textContent.replace(/\s+/g, " ").trim().replace(/[:.]$/, "");
      if (ans.length < 2 || ans.length > 60 || ans.length > full.length * .7) return;
      const key = full + "|" + ans; if (seenTxt.has(key)) return; seenTxt.add(key);
      const i = full.indexOf(ans); if (i < 0) return;
      const front = full.slice(0, i) + "▁▁▁▁▁" + full.slice(i + ans.length);
      out.push({ id: "n:" + sec.id + ":" + strHash(key), deck: "notes", day: +sec.day, sec: sec.id, front, back: ans, full });
    });
  });
  return out.slice(0, 40);
}
// The 🧠 tips from your notes (the yellow callouts), to reread.
function memoryTips(secs) {
  const out = [];
  secs.forEach(s => { const box = document.createElement("div"); box.innerHTML = s.html; box.querySelectorAll(".callout.tip .cb").forEach(cb => out.push({ s, html: cb.innerHTML })); });
  return out;
}
const glCards = () => GLOSSARY.map((g, i) => g.a
  ? { id: "a:" + g.k, deck: "acr", day: g.day, front: g.k, back: g.x, more: g.d, typeable: true }
  : { id: "t:" + g.k, deck: "term", day: g.day, front: g.d, back: g.k, prompt: "Which term is this?" });
const DECKS = [["notes", "My notes", "Fill in the blank from what you wrote", "pencil"], ["acr", "Acronyms", "What does it stand for?", "key"], ["term", "Key terms", "Name the term from its meaning", "book"]];
function cardPool(decks, secIds) {
  const md = maxStudyDay();
  const secs = NOTES.filter(s => secIds ? secIds.includes(s.id) : (passed.has(s.id) || isUnlocked(s)) && +s.day <= md);
  let all = [];
  if (decks.includes("notes")) secs.forEach(s => all.push(...noteCards(s)));
  if (!secIds) all.push(...glCards().filter(c => decks.includes(c.deck) && c.day <= md));
  return all;
}
const isDue = c => { const r = srs[c.id]; return r && r.due <= Date.now(); };
const isNew = c => !srs[c.id];
const newToday = () => { const t = today(); return Object.values(srs).filter(r => r.first === t).length; };
function srsCounts(pool) { const due = pool.filter(isDue).length, fresh = pool.filter(isNew).length; return { due, fresh, learned: pool.filter(c => srs[c.id] && srs[c.id].b >= 4).length, total: pool.length }; }
function srsGrade(c, g) {
  const r = srs[c.id] || { b: 0, first: today(), n: 0, miss: 0 };
  r.n++;
  if (g === "again") { r.b = 0; r.miss++; r.due = Date.now() + 60e3; }
  else { r.b = Math.min(6, Math.max(1, r.b + (g === "easy" ? 2 : g === "good" ? 1 : 0))); const d = SRS_DAYS[r.b] * (g === "hard" ? .5 : 1); r.due = Date.now() + Math.max(.5, d) * DAY_MS; }
  r.at = Date.now(); srs[c.id] = r; saveSrs();
}
// Loose answer check for typed acronyms: most of the important words must be there.
function closeEnough(typed, answer) {
  const words = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(w => w.length > 2 && !["and", "the", "for", "with"].includes(w));
  const want = words(answer), got = new Set(words(typed));
  if (!want.length) return typed.trim().toLowerCase() === answer.toLowerCase();
  return want.filter(w => got.has(w) || [...got].some(x => x.length > 3 && (w.startsWith(x) || x.startsWith(w)))).length / want.length >= .75;
}

route(/^\/memorize$/, () => {
  const sel = settings.memDecks && settings.memDecks.length ? settings.memDecks : ["notes", "acr", "term"];
  const pool = cardPool(sel), c = srsCounts(pool), left = Math.max(0, NEW_PER_DAY - newToday());
  const per = DECKS.map(([k]) => [k, srsCounts(cardPool([k]))]);
  const tips = memoryTips(NOTES.filter(s => passed.has(s.id) || isUnlocked(s)));
  view.innerHTML = `<h1 class="ih">${icon("bulb")} Memorize</h1>
  <p class="muted">Flashcards that come back right before you'd forget them. Cards you know come back less often (1, 2, 4, 8, 16, then 32 days). Cards you miss come back today. A few minutes every day works much better than cramming.</p>
  <div class="grid g3">
    <div class="card tile"><div class="n">${c.due}</div><div class="l">Due for review now</div></div>
    <div class="card tile"><div class="n">${Math.min(left, c.fresh)}</div><div class="l">New cards today (of ${c.fresh} not started)</div></div>
    <div class="card tile"><div class="n">${c.learned}/${c.total}</div><div class="l">Cards locked in (seen and remembered 4+ times)</div></div></div>
  <div class="card" style="margin-top:14px"><h2 style="margin-top:0">Decks</h2>
    <div class="list">${DECKS.map(([k, name, sub, ic]) => { const x = per.find(p => p[0] === k)[1]; return `<label class="li"><span class="row" style="gap:10px"><input type="checkbox" data-deck="${k}"${sel.includes(k) ? " checked" : ""}>${icon(ic)}<span><b>${name}</b><div class="hint">${sub} · ${x.total} cards · ${x.due} due</div></span></span><span class="muted">${x.learned}/${x.total}<span class="meter"><div style="width:${x.total ? x.learned / x.total * 100 : 0}%"></div></span></span></label>`; }).join("")}</div>
    <div class="row" style="margin-top:14px"><button class="btn" id="memGo" ${c.due || (left && c.fresh) ? "" : "disabled"}>${icon("play")} ${c.due || (left && c.fresh) ? `Start today's review (${c.due + Math.min(left, c.fresh)} cards)` : "All done for today"}</button>
      <button class="btn ghost" id="memCram">Cram all of them now</button></div>
    <p class="hint">Cards only cover Days 1–${maxStudyDay()} (what you've unlocked). "Cram" shows every card in random order and still updates your schedule.</p></div>
  <div class="card" style="margin-top:14px"><h2 style="margin-top:0">Memorize one section</h2><p class="hint" style="margin-top:0">Fill-in-the-blank cards made from the bold words in that section's notes.</p>
    <div class="list">${noteDays().filter(([d]) => +d <= maxStudyDay()).map(([d, n]) => NOTES.filter(s => s.day == d && (passed.has(s.id) || isUnlocked(s))).map(s => { const k = noteCards(s), x = srsCounts(k); return k.length ? `<a class="li" href="#/memorize/${s.id}"><span><span class="faint">Day ${d} ·</span> ${esc(s.title)}</span><span class="muted">${x.learned}/${x.total} locked in</span></a>` : ""; }).join("")).join("")}</div></div>
  ${tips.length ? `<div class="card" style="margin-top:14px"><h2 style="margin-top:0">${icon("bulb")} Memory tricks from your notes</h2><p class="hint" style="margin-top:0">Picture these. A silly image sticks better than a definition.</p>
    <div class="tips">${tips.map(t => `<div class="callout tip"><span class="ci">${icon("bulb")}</span><div class="cb">${t.html}<div class="hint"><a href="#/notes/${t.s.id}">Day ${t.s.day} · ${esc(t.s.title)}</a></div></div></div>`).join("")}</div></div>` : ""}
  <div class="card" style="margin-top:14px"><h2 style="margin-top:0">How to remember more</h2><ul class="rules">
    <li>${icon("timer")} <b>Little and often.</b> 10 minutes a day beats 2 hours once a week. Do your due cards first.</li>
    <li>${icon("target")} <b>Say the answer before you flip.</b> Struggling to recall is what builds memory. Rereading feels productive but sticks less.</li>
    <li>${icon("pencil")} <b>Type it out.</b> For acronyms, type the full words (the app checks you). Writing beats recognizing.</li>
    <li>${icon("bulb")} <b>Make it weird.</b> Link a term to a picture or story (NACL = neighborhood gate, security group = front door).</li>
    <li>${icon("chat")} <b>Teach it.</b> Explain a section out loud, or to the tutor, as if to a friend. Gaps show up fast.</li>
    <li>${icon("check")} <b>Sleep on it.</b> Review before bed and again the next morning.</li></ul></div>`;
  $$("[data-deck]").forEach(b => b.onchange = () => { const v = $$("[data-deck]").filter(x => x.checked).map(x => x.dataset.deck); setSetting("memDecks", v.length ? v : ["notes"]); router(); });
  $("#memGo").onclick = () => runCards(sessionCards(pool), "Today's review");
  $("#memCram").onclick = () => runCards(shuffle(pool.slice()), "Cram session");
});
route(/^\/memorize\/([\w-]+)$/, id => {
  const s = SECTION[id]; if (!s || !(passed.has(s.id) || isUnlocked(s))) { location.hash = "#/memorize"; return; }
  const cards = noteCards(s); if (!cards.length) { location.hash = "#/memorize"; return; }
  runCards([...cards.filter(c => isDue(c) || isNew(c)), ...cards.filter(c => !isDue(c) && !isNew(c))], "Memorize · " + s.title, s);
});
function sessionCards(pool) {
  const due = shuffle(pool.filter(isDue)).sort((a, b) => srs[a.id].due - srs[b.id].due);
  const fresh = pool.filter(isNew).sort((a, b) => a.day - b.day || (a.deck === "notes" ? -1 : 1)).slice(0, Math.max(0, NEW_PER_DAY - newToday()));
  return [...due, ...shuffle(fresh)];
}
function runCards(queue, label, sec) {
  if (!queue.length) { location.hash = "#/memorize"; return; }
  let i = 0, flipped = false, typed = null, right = 0, again = 0;
  const total = queue.length;
  const draw = () => {
    const c = queue[i];
    if (!c) {
      view.innerHTML = `<div class="card memdone"><div class="bigic">${icon("check")}</div><h1>Done!</h1><p class="muted">${right} remembered · ${again} to practice again. ${again ? "The ones you missed come back soon." : "Great job."}</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/memorize">Back to Memorize</a>${sec ? `<a class="btn ghost" href="#/notes/${sec.id}">Back to the notes</a>` : ""}</div></div>`;
      return;
    }
    const deckName = DECKS.find(d => d[0] === c.deck)[1];
    view.innerHTML = `<div class="between"><a href="#/memorize">‹ Memorize</a><span class="hint">${esc(label)} · ${Math.min(i + 1, queue.length)} of ${queue.length}${queue.length > total ? ` (${queue.length - total} repeats)` : ""}</span></div>
      <div class="prog" style="margin:10px 0 16px"><div style="width:${i / queue.length * 100}%"></div></div>
      <div class="card flash ${flipped ? "flipped" : ""}">
        <div class="hint">${esc(deckName)} · Day ${c.day}${isNew(c) ? " · <b>new</b>" : ""}</div>
        <div class="fq ${c.deck === "acr" ? "big" : ""}">${esc(c.front)}</div>
        ${c.prompt && !flipped ? `<div class="hint">${esc(c.prompt)}</div>` : ""}
        ${!flipped ? (c.typeable ? `<form id="fType" class="row" style="margin-top:16px"><input id="fIn" placeholder="Type what it stands for…" autocomplete="off" style="flex:1"><button class="btn" type="submit">Check</button><button class="btn ghost" type="button" id="fShow">Show answer</button></form>`
          : `<div class="row" style="margin-top:18px"><button class="btn" id="fShow">Show answer <span class="kbd">Space</span></button></div><p class="hint">Say your answer out loud first, then flip.</p>`)
        : `<div class="fa">${typed != null ? `<div class="${closeEnough(typed, c.back) ? "ok" : "no"}">${icon(closeEnough(typed, c.back) ? "check" : "x")} You typed: ${esc(typed || "(nothing)")}</div>` : ""}
            <div class="fans">${esc(c.back)}</div>${c.more ? `<div class="muted">${esc(c.more)}</div>` : ""}${c.full ? `<div class="muted">${esc(c.full)}</div>` : ""}
            ${c.sec ? `<a class="hint" href="#/notes/${c.sec}">Open the notes ›</a>` : ""}</div>
          <div class="hint" style="margin-top:14px">How well did you remember it?</div>
          <div class="grades4">${[["again", "Forgot", "1"], ["hard", "Hard", "2"], ["good", "Got it", "3"], ["easy", "Easy", "4"]].map(([g, l, k]) => `<button class="btn ${g === "again" ? "ghost bad" : g === "good" ? "" : "ghost"}" data-gr="${g}">${l} <span class="kbd">${k}</span><div class="hint">${nextLabel(c, g)}</div></button>`).join("")}</div>`}
      </div>`;
    const show = () => { flipped = true; draw(); };
    const sb = $("#fShow"); if (sb) sb.onclick = show;
    const f = $("#fType"); if (f) { $("#fIn").focus(); f.onsubmit = e => { e.preventDefault(); typed = $("#fIn").value; show(); }; }
    $$("[data-gr]").forEach(b => b.onclick = () => rate(b.dataset.gr));
  };
  const rate = g => {
    const c = queue[i]; srsGrade(c, g);
    if (g === "again") { again++; queue.push(c); } else right++;
    i++; flipped = false; typed = null; draw();
  };
  const onKey = e => {
    if (!location.hash.startsWith("#/memorize") || !document.contains(view)) return;
    if (e.target.tagName === "INPUT") return;
    if (!flipped && (e.key === " " || e.key === "Enter")) { e.preventDefault(); const b = $("#fShow"); if (b) b.click(); }
    else if (flipped && ["1", "2", "3", "4"].includes(e.key)) rate(["again", "hard", "good", "easy"][+e.key - 1]);
  };
  document.addEventListener("keydown", onKey);
  addEventListener("hashchange", () => document.removeEventListener("keydown", onKey), { once: true });
  draw();
}
function nextLabel(c, g) {
  if (g === "again") return "again in a minute";
  const r = srs[c.id] || { b: 0 }, b = Math.min(6, Math.max(1, r.b + (g === "easy" ? 2 : g === "good" ? 1 : 0)));
  const d = Math.max(.5, SRS_DAYS[b] * (g === "hard" ? .5 : 1));
  return d < 1 ? "later today" : d === 1 ? "tomorrow" : `in ${Math.round(d)} days`;
}
function memoryCardHTML() {
  const pool = cardPool(settings.memDecks && settings.memDecks.length ? settings.memDecks : ["notes", "acr", "term"]);
  const c = srsCounts(pool), n = c.due + Math.min(Math.max(0, NEW_PER_DAY - newToday()), c.fresh);
  return `<a class="card reportcard" href="#/memorize"><div class="row" style="gap:16px"><div class="bigletter">${icon("bulb")}</div>
    <div style="flex:1"><div class="hint">Memorize · ${c.learned}/${c.total} cards locked in</div><h2 style="margin:2px 0">${n ? `${n} flashcards waiting today` : "Flashcards done for today"}</h2>
    <div class="muted" style="font-size:.9rem">${n ? "About " + Math.max(1, Math.round(n * .25)) + " minutes. Do them every day so it sticks." : "Come back tomorrow. Short daily reviews beat cramming."}</div></div><span class="hint">Start ›</span></div></a>`;
}

// ═════════════════════════ settings ═════════════════════════
// Toggles use Safari's native <input type="checkbox" switch>: on Apple devices they render as
// real iOS-style switches (with haptic feedback on iPhone); other browsers show a checkbox.
const sw = (key, label, help) => `<label class="setrow"><div><div>${label}</div>${help ? `<div class="hint">${help}</div>` : ""}</div><input type="checkbox" switch data-set="${key}"${settings[key] ? " checked" : ""}></label>`;
const seg = (key, opts) => `<div class="seg" data-seg="${key}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${settings[key] === v}">${l}</button>`).join("")}</div>`;
function themeCard(t) {
  const [bg, panel, card, , line, ink, muted] = t.surf || ["#0a0a0a", "#121214", "#18181b", "", "#27272a", "#ededed", "#a1a1aa"];
  const [a1, a2, a3] = t.acc;
  return `<button type="button" class="themecard" data-theme="${t.id}" aria-pressed="${settings.theme === t.id}">
    <div class="tprev" style="background:radial-gradient(circle at 0% 0%, ${a1}55, transparent 55%), radial-gradient(circle at 100% 0%, ${a3}44, transparent 50%), ${bg};border-color:${line}">
      <div class="tside" style="background:${panel};border-color:${line}"><i style="background:linear-gradient(90deg,${a1},${a2})"></i><i style="background:${muted}"></i><i style="background:${muted}"></i></div>
      <div class="tmain"><div class="tcard" style="background:${card};border-color:${line}"><i style="background:${ink}"></i><i style="background:${muted};width:70%"></i><b style="background:linear-gradient(120deg,${a1},${a2},${a3})"></b></div>
        <div class="tdots"><span style="background:${a1}"></span><span style="background:${a2}"></span><span style="background:${a3}"></span></div></div>
    </div>
    <div class="tname">${settings.theme === t.id ? icon("check") : ""} ${t.name}${t.light ? ' <span class="tag">Light</span>' : ""}${t.auto ? ' <span class="tag">Auto</span>' : ""}</div>
    <div class="hint">${t.vibe}</div></button>`;
}
route(/^\/settings$/, () => {
  const u = Cloud.user;
  const p3 = matchMedia("(color-gamut: p3)").matches;
  const device = IS_IPAD ? "iPad" : IS_IOS ? "iPhone" : IS_MAC ? "Mac" : "this device";
  view.innerHTML = `<h1>Settings</h1><p class="muted">Saved to your account, so they follow you to every device.</p>
  <div class="card"><div class="between"><h2 style="margin:0" class="ih">${icon("palette")} Theme</h2><span class="hint">${THEMES.length} themes</span></div>
    <div class="themegrid" id="themeGrid">${THEMES.map(themeCard).join("")}</div>
    <div class="setrow" style="margin-top:8px"><div>Text size</div>${seg("textSize", [["sm", "<small>A</small>"], ["md", "A"], ["lg", "<b style=\"font-size:1.2em\">A</b>"]])}</div></div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2 class="ih">${icon("user")} Account</h2>
      <a class="setrow" href="#/profile" style="color:inherit;text-decoration:none"><div class="row" style="gap:12px">${avatarHTML(settings, 44)}<div><div>${esc(displayName())}</div><div class="hint">${esc(u.email)}</div></div></div><span class="btn ghost">Edit profile</span></a>
      <div class="setrow"><div><div>Password</div><div class="hint">We'll email you a link to change it.</div></div><button class="btn ghost" id="pwReset">Change password</button></div>
      <div class="setrow"><div><div>Sign out</div><div class="hint">Also clears your saved data from this device. It stays in your account.</div></div><button class="btn ghost" id="signOut">${icon("logout")} Sign out</button></div>
      <p class="hint" id="acctMsg"></p></div>
    <div class="card"><h2 class="ih">${icon("headphones")} Audio class &amp; AI tutor</h2>
      ${sw("lessonAudio", "Audio class on notes pages", "Adds a <b>Listen to the class</b> button to each section. An instructor teaches the section out loud, like a class, instead of reading your notes back. Recorded classes use a natural AI voice that sounds the same on every browser. Stop it any time.")}
      <div class="setrow"><div><div>Backup voice</div><div class="hint">Only used for sections that don't have a recorded class yet. These voices come from your device.</div></div><div class="row">${tutor.settingsHTML()}<button class="btn ghost" id="voiceTest" type="button">Test</button></div></div>
      <div class="setrow"><div>Speaking speed</div>${seg("rate", [[0.9, "0.9×"], [1, "1×"], [1.1, "1.1×"], [1.25, "1.25×"]])}</div>
      ${sw("aiChat", "AI tutor chat", "Shows the <b>Ask the tutor</b> button so you can ask any exam question. It's hidden during practice exams and section quizzes.")}</div>
    <div class="card"><h2 class="ih">${icon("layers")} Study data</h2>
      <div class="setrow"><div><div>Reset section progress</div><div class="hint">Re-locks every section so you have to pass the quizzes again. Exam score reports, XP from exams, and badges you earned from exams are kept.</div></div><button class="btn ghost" id="resetProg">Reset</button></div></div>
  </div>
  ${IS_APPLE ? `<div class="card apple-card" style="margin-top:14px"><div class="between"><h2 style="margin:0"> Only on Apple devices</h2><span class="tag">Detected: ${device}</span></div>
    <p class="hint">These use fonts, display tech, and Safari features that Windows and Android devices don't have.</p>
    <div class="setrow"><div><div>App font</div><div class="hint">Apple's system typefaces: SF Pro, SF Pro Rounded, New York, SF Mono</div></div>
      ${seg("font", [["system", "SF Pro"], ["rounded", "Rounded"], ["serif", "New York"], ["mono", "SF Mono"]])}</div>
    <div class="fontprev" data-font-preview>The quick brown fox: AES-256, SHA-2, and PKI.</div>
    ${p3 ? sw("p3", "Vivid colors (Display P3)", "Uses the wider P3 color range of your Retina display for richer reds and greens in the Lectern theme.") : ""}
    ${IS_IOS ? sw("dynType", "Match my text size setting", `Follows the Text Size you set in ${device} Settings → Display &amp; Brightness (Dynamic Type).`) : ""}
    ${IS_IPAD ? sw("pencilOnly", "Apple Pencil only in the exam scratchpad", "After you touch the scratchpad with Apple Pencil, fingers and your palm are ignored. Pencil strokes get thicker the harder you press.") : ""}
    ${IS_IOS && !isStandalone() ? `<div class="setrow"><div><div>Install as an app</div><div class="hint">Tap <b>Share</b> → <b>Add to Home Screen</b>. It opens full screen with its own icon, no Safari bars. ${IS_IPAD ? "" : "On iPhone, that's also how you take the proctored exam."}</div></div></div>` : ""}
    ${IS_MAC && IS_SAFARI && !isStandalone() ? `<div class="setrow"><div><div>Add to Dock</div><div class="hint">In Safari, choose <b>File → Add to Dock…</b> (macOS Sonoma or later). Lectern then opens as its own Mac app window.</div></div></div>` : ""}
    ${isStandalone() ? `<div class="setrow"><div><div class="ih">${icon("check")} Running as an installed app</div><div class="hint">Full screen, with its own icon.</div></div></div>` : ""}
  </div>` : ""}`;
  $$("#themeGrid .themecard").forEach(b => b.onclick = () => { setSetting("theme", b.dataset.theme); router(); });
  $$("[data-set]").forEach(i => i.onchange = () => { setSetting(i.dataset.set, i.checked); tutor.refresh(); });
  $$("[data-seg]").forEach(g => $$("button", g).forEach(b => b.onclick = () => {
    setSetting(g.dataset.seg, g.dataset.seg === "rate" ? +b.dataset.v : b.dataset.v); $$("button", g).forEach(x => x.setAttribute("aria-pressed", x === b));
  }));
  tutor.bindSettings();
  $("#signOut").onclick = () => Cloud.signOut();
  $("#pwReset").onclick = async () => { const { error } = await Cloud.resetPassword(u.email); $("#acctMsg").textContent = error ? error.message : "Check your email for the link."; };
  $("#resetProg").onclick = function () {
    if (!this.dataset.armed) { this.dataset.armed = 1; this.textContent = "Click again to confirm"; return; }
    passed.clear(); savePassed(); quizBest = {}; save(K.best, quizBest); this.textContent = "Done"; delete this.dataset.armed;
  };
});

// ═════════════════════════ exam: setup + system check ═════════════════════════
let checkMedia = null, audio = null, meterRAF = 0;

route(/^\/exam$/, () => {
  let len = 85;
  view.innerHTML = `<h1>Practice exam</h1><p class="muted">Set up like the real CompTIA exam: timed, proctored by camera and microphone, locked to full screen, and no going back.</p>
  <div class="card"><h2>Choose your exam</h2><div class="grid g3" id="lenPick">${Object.entries(EXAMS).map(([n, c]) => `
    <button class="card module" data-n="${n}" style="text-align:left;cursor:pointer;font:inherit;color:inherit">
      <div class="day">${n === "85" ? "Closest to the real exam" : n === "50" ? "Half length" : "Full stress test"}</div>
      <h2 style="margin:4px 0">${n} questions</h2><div class="muted">${c.min} minutes · ${c.pbq} PBQs + ${n - c.pbq} multiple choice</div></button>`).join("")}</div>
    <p class="hint">The real SY0-701 has up to 90 questions in 90 minutes, with PBQs first. Questions cover Days 1–${Math.max(...Object.keys(DAYS))}, spread across every topic. None are copied from your section quizzes: you get exam-only questions you haven't seen, plus new and reworded questions the AI writes for each exam. PBQs can come back, with their items reshuffled.</p></div>
  <div class="card" style="margin-top:14px"><h2>Exam rules</h2><ul class="rules">
    <li>${icon("timer")} The timer starts when the exam starts and <b>doesn't pause</b>, not even if you reload. When time runs out, the exam is submitted.</li>
    <li>${icon("right")} <b>You can't go back.</b> An answer is final once you press Next. There's no cancel button.</li>
    <li>${icon("camera")} Your <b>camera and microphone</b> must stay on the whole time. Nothing is recorded or uploaded; everything stays in this browser.</li>
    <li>${icon("lock")} The exam runs in <b>full screen</b>. Leaving full screen, switching tabs or apps, pressing Back, reloading, or covering the camera counts as a <b>violation</b>.</li>
    <li>${icon("stop")} After <b>${MAX_STRIKES} violations</b> the proctor ends your exam and scores what you've done.</li>
    <li>${icon("ban")} Copy, paste, right-click, printing, and dev tools are blocked. Noise from the mic is flagged in the proctor log.</li>
    <li>${icon("receipt")} You get a CompTIA-style score report (100–900, pass at 750) with a full review and links back to your notes.</li></ul></div>
  <div class="row" style="margin-top:16px"><button class="btn" id="toCheck">Continue to system check ›</button></div>`;
  const pick = n => { len = +n; $$("#lenPick .module").forEach(b => b.style.borderColor = b.dataset.n == n ? "var(--red)" : ""); };
  $$("#lenPick .module").forEach(b => b.onclick = () => pick(b.dataset.n)); pick(85);
  $("#toCheck").onclick = () => { sessionStorage.setItem("secplus-len", len); sessionStorage.removeItem("secplus-kind"); location.hash = "#/exam/check"; };
});

route(/^\/exam\/check$/, () => {
  if (!sessionStorage.getItem("secplus-len") && !sessionStorage.getItem("secplus-kind")) { location.hash = "#/exam"; return; }
  const kind = sessionStorage.getItem("secplus-kind") || "", gated = kind && gatedOpen(kind);
  if (kind && !gated) { location.hash = "#/grades"; return; }
  const len = gated ? gatedCfg(kind).q : +sessionStorage.getItem("secplus-len") || 85, cfg = gated ? gatedCfg(kind) : EXAMS[len] || EXAMS[85];
  view.innerHTML = `<h1>System check</h1><p class="muted">${gated ? esc(examKind(kind)) + " · " : ""}${len}-question exam · ${cfg.min} minutes. Every check must pass before you can start.</p>
  <div class="syscheck">
    <div><div class="cam"><video id="ckVid" autoplay muted playsinline></video><div class="ph" id="ckPh">Camera preview shows here</div></div>
      <div class="hint" style="margin-top:10px">Microphone level. Say something to test it.</div><div class="lvl"><div id="ckLvl"></div></div>
      <button class="btn" id="ckMedia" style="margin-top:14px;width:100%">Turn on camera &amp; microphone</button></div>
    <div class="card"><ul class="cl" id="ckList"></ul>
      <label class="check" style="margin-top:14px"><input type="checkbox" id="ckAlone"> I'm alone in the room, my desk is clear, and I have no notes, phone, or second device.</label>
      <label class="check" style="margin-top:8px"><input type="checkbox" id="ckRules"> I understand the rules: no going back, no cancelling, and ${MAX_STRIKES} violations end the exam.</label>
      <div class="prep" id="ckPrep"></div>
      <div class="row" style="margin-top:16px"><a class="btn ghost" href="#/exam">‹ Back</a><button class="btn" id="ckStart" disabled>Start exam (enters full screen)</button></div>
      <p class="hint" id="ckWhy"></p></div>
  </div>`;
  const st = { cam: null, mic: null, fs: canLock(), mon: !(window.screen && window.screen.isExtended), secure: window.isSecureContext, built: null };
  // Write the exam while you do the system check.
  const my = ++pracToken;
  const prep = (d, n) => { const el = $("#ckPrep"); if (el) el.innerHTML = `<span class="spin"></span><div><b>Writing your exam</b><div class="hint">${n ? `Fresh and reworded questions from the AI: ${d} of ${n} batches ready.` : "Picking questions…"} New questions every time, none copied from your section quizzes.</div><div class="prog" style="margin-top:6px"><div style="width:${n ? d / n * 100 : 5}%"></div></div></div>`; };
  (gated ? buildGatedExam(kind, prep) : buildExam(len, prep)).then(b => {
    if (my !== pracToken || !$("#ckPrep")) return;
    st.built = b;
    const ai = b.items.filter(i => i.k === "mcq" && i.q.ai).length;
    $("#ckPrep").innerHTML = `<span class="st ok">${icon("check")}</span><div><b>Exam ready</b><div class="hint">${b.items.length} questions: ${ai} written or reworded by the AI for this exam${b.repeats ? `, and ${b.repeats} from the regular question bank because the AI ${aiDown ? `isn't available (${esc(aiDown)})` : "came up short"}` : ""}.</div></div>`;
    drawList();
  });
  const drawList = () => {
    const row = (ok, label, help) => `<li><span class="st ${ok ? "ok" : ok === false ? "no" : "faint"}">${ok ? icon("check") : ok === false ? icon("x") : "…"}</span><div>${label}${help && ok !== true ? `<div class="hint">${help}</div>` : ""}</div></li>`;
    $("#ckList").innerHTML =
      row(st.secure, "Secure connection", "The camera needs HTTPS or localhost. Host the site on HTTPS (for example GitHub Pages or Netlify).") +
      row(st.cam, "Camera", st.cam === false ? "Camera access was blocked or no camera was found. Allow it in the browser's address bar, then try again." : "Click \"Turn on camera & microphone.\"") +
      row(st.mic, "Microphone", st.mic === false ? "Microphone access was blocked or no mic was found." : "") +
      row(st.fs, isStandalone() ? "Locked app mode (Home Screen app)" : "Full-screen lock supported", IS_IOS ? "iPhone Safari can't lock full screen. Add this site to your Home Screen (Share → Add to Home Screen) and take the exam from there." : "This browser can't lock full screen. Use Safari, Chrome, Edge, or Firefox on a computer or iPad.") +
      row(st.mon, "Single monitor", "A second display was detected. Disconnect extra monitors, like on the real exam, then reload.");
    const ready = st.built && st.secure && st.cam && st.mic && st.fs && st.mon && $("#ckAlone").checked && $("#ckRules").checked;
    $("#ckStart").disabled = !ready;
    $("#ckWhy").textContent = ready ? "Ready. The timer starts the moment you click Start." : "";
  };
  $("#ckAlone").onchange = $("#ckRules").onchange = drawList;
  $("#ckMedia").onclick = async () => {
    try {
      stopCheckMedia();
      checkMedia = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: true });
      st.cam = checkMedia.getVideoTracks().length > 0; st.mic = checkMedia.getAudioTracks().length > 0;
      $("#ckVid").srcObject = checkMedia; $("#ckPh").hidden = true;
      startMeter(checkMedia, lv => { const el = $("#ckLvl"); if (el) el.style.width = Math.min(100, lv * 400) + "%"; });
      $("#ckMedia").innerHTML = icon("check") + " Camera &amp; microphone on";
    } catch (err) {
      // try separately so we know which one failed
      st.cam = await navigator.mediaDevices.getUserMedia({ video: true }).then(s => (s.getTracks().forEach(t => t.stop()), true)).catch(() => false);
      st.mic = await navigator.mediaDevices.getUserMedia({ audio: true }).then(s => (s.getTracks().forEach(t => t.stop()), true)).catch(() => false);
    }
    drawList();
  };
  $("#ckStart").onclick = () => { const m = checkMedia; checkMedia = null; startExam(len, m, st.built.items, gated ? { min: cfg.min, kind } : {}); };
  drawList();
});

function startMeter(stream, cb) {
  try {
    if (audio) audio.ctx.close().catch(() => {});
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const an = ctx.createAnalyser(); an.fftSize = 512;
    ctx.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    audio = { ctx, an };
    cancelAnimationFrame(meterRAF);
    const tick = () => {
      an.getFloatTimeDomainData(buf);
      let s = 0; for (const v of buf) s += v * v;
      cb(Math.sqrt(s / buf.length));
      meterRAF = requestAnimationFrame(tick);
    };
    ctx.resume(); tick();
  } catch { /* meter is optional */ }
}
function stopCheckMedia() {
  if (checkMedia) { checkMedia.getTracks().forEach(t => t.stop()); checkMedia = null; }
  if (!activeExam()) { cancelAnimationFrame(meterRAF); if (audio) { audio.ctx.close().catch(() => {}); audio = null; } }
}

// ═════════════════════════ exam: build ═════════════════════════
// The exam never reuses the section-quiz questions word for word. Its multiple choice comes from:
//   1. the exam-only bank (questions-objectives.js + questions-exam.js) that you haven't seen yet,
//   2. AI rewordings of quiz questions (the ones you missed first), written to look different,
//   3. brand-new AI questions on every topic, to fill the rest.
// PBQs may repeat (their items are reshuffled), but there are more of them now.
async function buildExam(len, onProgress) {
  const cfg = EXAMS[len];
  const byDay = {}; shuffle(PBQS).forEach(p => (byDay[p.d] ||= []).push(p));
  const pbqs = []; const dayKeys = shuffle(Object.keys(byDay));
  for (let r = 0; pbqs.length < cfg.pbq && r < 20; r++) for (const d of dayKeys) if (pbqs.length < cfg.pbq && byDay[d][r]) pbqs.push(byDay[d][r]);

  const need = len - pbqs.length;
  const maxDay = Math.max(0, ...NOTES.map(s => +s.day)), avail = q => +q.d <= maxDay;
  const topics = [...new Set([...QUESTIONS, ...EXAM_QUESTIONS].filter(avail).map(q => q.t))];
  // 1. unseen exam-only questions (main bank first), spread across topics
  const byTopic = {}; shuffle(EXAM_QUESTIONS.filter(q => avail(q) && !seen.has(qid(q)))).sort((a, b) => (b.b ? 1 : 0) - (a.b ? 1 : 0)).forEach(q => (byTopic[q.t] ||= []).push(q));
  const nReword = aiDown ? 0 : Math.round(need * 0.3);
  const fresh = [];
  for (let r = 0; fresh.length < need - nReword; r++) {
    let added = 0;
    for (const t of shuffle(Object.keys(byTopic))) if (fresh.length < need - nReword && byTopic[t][r]) { fresh.push(byTopic[t][r]); added++; }
    if (!added) break;
  }
  // 2. quiz questions to reword: missed ones first, then ones you've seen, then the rest
  const missRate = q => { const st = stats[qid(q)]; return st ? (st.miss + 1) / (st.seen + 2) + (seen.has(qid(q)) ? 1 : 0) : seen.has(qid(q)) ? 1 : 0; };
  const toReword = shuffle(QUESTIONS.filter(avail)).sort((a, b) => missRate(b) - missRate(a)).slice(0, nReword);
  // 3. new questions for the remaining slots, topics with the fewest picks first
  const nNew = aiDown ? 0 : need - fresh.length - toReword.length;
  const count = {}; [...fresh, ...toReword].forEach(q => count[q.t] = (count[q.t] || 0) + 1);
  const newTopics = [];
  for (let i = 0; i < nNew; i++) { const t = shuffle(topics).sort((a, b) => (count[a] || 0) - (count[b] || 0))[0]; newTopics.push(t); count[t] = (count[t] || 0) + 1; }

  const items = [...fresh.map(q => newItem(q, false))];
  const rewordIts = toReword.map(q => newItem(q, false));
  const newReqs = newTopics.map((t, i) => ({ mode: "new", topic: t, notes: plainNotes(t), n: i % 9 === 4 ? 2 : 1 }));
  const batches = chunk(rewordIts, 10).length + chunk(newReqs, 10).length;
  let doneB = 0; const tick = () => { doneB++; onProgress && onProgress(doneB, batches); };
  onProgress && onProgress(0, batches);
  // Recent AI questions, so new ones don't come out the same as last time.
  const avoid = attempts().slice(0, 3).flatMap(a => a.items.filter(i => i.k === "mcq" && i.q.ai === "new").map(i => i.q.q)).slice(0, 60);
  const made = [];
  const [failedReword] = await Promise.all([
    rewordItems(rewordIts, tick),
    ...chunk(newReqs, 10).map(async group => {
      try {
        const qs = await aiGenerate({ items: group, avoid });
        qs.forEach((x, i) => { const t = group[i].topic, sec = TOPIC_SECTION[t]; made.push({ d: sec ? sec.day : 1, t, q: x.q, c: x.c, e: x.e, ...(x.n === 2 ? { n: 2 } : {}), ai: "new" }); });
      } catch {}
      tick();
    }),
  ]);
  items.push(...rewordIts.filter(it => it.q.ai), ...made.map(q => newItem(q, false)));
  // If the AI came up short, fill with exam-only questions you've seen least, then quiz questions.
  const used = new Set(items.map(it => statKey(it.q)));
  const seenCount = q => (stats[qid(q)] || {}).seen || 0;
  const backup = [...shuffle(EXAM_QUESTIONS.filter(avail)).sort((a, b) => seenCount(a) - seenCount(b)), ...shuffle(QUESTIONS.filter(avail)).sort((a, b) => seenCount(a) - seenCount(b))].filter(q => !used.has(qid(q)));
  const repeats = Math.max(0, need - items.length);
  backup.slice(0, repeats).forEach(q => items.push(newItem(q, false)));
  return { items: [...pbqs.map(p => newItem(p, true)), ...shuffle(items).slice(0, need)], repeats, failedReword };
}

// ═════════════════════════ exam: run (proctored) ═════════════════════════
let EX = null;          // active exam state (persisted)
let media = null;       // camera + mic stream
let timerInt = 0, camInt = 0;
let lastViolation = 0, graceUntil = 0, dark = 0, loud = 0, lastNoise = 0, lockKind = null;

function activeExam() { if (!EX) EX = load(K.active, null); return EX; }
const persist = () => { if (EX) save(K.active, EX); };

function startExam(len, stream, items, opt = {}) {
  const now = Date.now(), min = opt.min || (EXAMS[len] || EXAMS[85]).min;
  tutor.stopAll();
  EX = { id: now.toString(36), len: items.length, minutes: min, start: now, endsAt: now + min * 60000, i: 0, items, log: [], strikes: 0, ...(opt.kind ? { kind: opt.kind } : {}) };
  persist();
  media = stream;
  enterFullscreen();
  history.pushState(null, "", "#/exam/live");
  openExamShell();
}

function openExamShell() {
  $("#app").hidden = true; $("#exam").hidden = false;
  attachMedia();
  drawExamQ();
  clearInterval(timerInt); timerInt = setInterval(tickTimer, 500); tickTimer();
  clearInterval(camInt); camInt = setInterval(checkCamera, 1000);
  graceUntil = Date.now() + 2500;
}

function attachMedia() {
  const ok = media && media.getVideoTracks().some(t => t.readyState === "live");
  $("#pip").srcObject = ok ? media : null;
  $("#camDot").className = "dot " + (ok ? "on" : "off");
  if (!media) return;
  media.getTracks().forEach(t => t.onended = () => { violation("camera", (t.kind === "video" ? "Camera" : "Microphone") + " was disconnected or turned off"); showLock("media"); });
  startMeter(media, lv => {
    const el = $("#micLvl"); if (el) el.style.width = Math.min(100, lv * 400) + "%";
    // sustained loud audio ≈ talking → flag (not a strike: typing and coughs happen)
    if (lv > 0.08) loud++; else loud = Math.max(0, loud - 2);
    if (loud > 90 && Date.now() - lastNoise > 20000) { lastNoise = Date.now(); loud = 0; flag("Sustained talking or noise picked up by the microphone"); }
  });
}

// Camera covered / very dark for ~8s → violation
const camCanvas = document.createElement("canvas"); camCanvas.width = 32; camCanvas.height = 24;
function checkCamera() {
  const v = $("#pip"); if (!EX || !v.videoWidth || lockKind) return;
  const c = camCanvas.getContext("2d", { willReadFrequently: true });
  c.drawImage(v, 0, 0, 32, 24);
  const d = c.getImageData(0, 0, 32, 24).data; let sum = 0;
  for (let i = 0; i < d.length; i += 4) sum += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11;
  const lum = sum / (d.length / 4);
  if (lum < 14) { if (++dark === 8) violation("camera-dark", "Camera view was blocked or too dark to see the test taker"); }
  else dark = 0;
}

function tickTimer() {
  if (!EX) return;
  const left = (EX.endsAt - Date.now()) / 1000;
  const t = $("#xTimer"); t.textContent = fmtTime(left); t.classList.toggle("low", left < 300);
  if (left <= 0) finishExam("time");
}

// ── Scratchpad (the real exam gives you a whiteboard). Apple Pencil: pressure-sensitive,
// and with "Pencil only" on, fingers and palms are ignored (palm rejection). ──
function setupScratchpad() {
  const pad = $("#scratch"), cv = $("#scratchCv"), btn = $("#xScratch");
  if (!pad || pad.dataset.ready) return; pad.dataset.ready = 1;
  const ctx = cv.getContext("2d");
  const size = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; const img = cv.width ? ctx.getImageData(0, 0, cv.width, cv.height) : null; cv.width = r.width * d; cv.height = r.height * d; ctx.scale(d, d); if (img) ctx.putImageData(img, 0, 0); };
  let drawing = false, last = null, sawPen = false;
  btn.onclick = () => { pad.hidden = !pad.hidden; if (!pad.hidden) size(); btn.classList.toggle("on", !pad.hidden); };
  $("#scratchClear").onclick = () => ctx.clearRect(0, 0, cv.width, cv.height);
  $("#scratchClose").onclick = () => { pad.hidden = true; btn.classList.remove("on"); };
  cv.onpointerdown = e => {
    if (e.pointerType === "pen") sawPen = true;
    if (IS_IPAD && settings.pencilOnly && sawPen && e.pointerType !== "pen") return; // palm rejection
    drawing = true; last = { x: e.offsetX, y: e.offsetY }; cv.setPointerCapture(e.pointerId);
  };
  cv.onpointermove = e => {
    if (!drawing) return;
    const p = e.pointerType === "pen" && e.pressure ? e.pressure : 0.5;
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink"); ctx.lineCap = "round"; ctx.lineWidth = 1 + p * 4;
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(e.offsetX, e.offsetY); ctx.stroke(); last = { x: e.offsetX, y: e.offsetY };
  };
  cv.onpointerup = cv.onpointercancel = () => { drawing = false; };
}

function drawExamQ() {
  setupScratchpad();
  const it = EX.items[EX.i], N = EX.items.length;
  $("#xCount").textContent = `Question ${EX.i + 1} of ${N}`;
  $("#xProg").style.width = EX.i / N * 100 + "%";
  $("#strikeTxt").textContent = `Violations ${EX.strikes}/${MAX_STRIKES}`;
  $("#strikeTxt").classList.toggle("hot", EX.strikes > 0);
  const body = $("#xBody"); body.scrollTop = 0;
  const btn = $("#xNext");
  const last = EX.i === N - 1;
  const reset = () => { btn.dataset.arm = ""; btn.className = "btn"; btn.textContent = last ? "Finish exam" : "Next ›"; };
  reset();
  renderInteractive(it, body, () => { persist(); reset(); });
  btn.onclick = () => {
    const ok = answered(it);
    if (!btn.dataset.arm && (!ok || last)) {
      btn.dataset.arm = "1"; btn.className = "btn warn";
      btn.textContent = !ok ? (last ? "Unanswered. Click again to submit the exam" : "Leave unanswered? Click again") : "Submit exam? This can't be undone";
      return;
    }
    if (last) return finishExam("submitted");
    EX.i++; persist(); drawExamQ();
  };
}

// ── integrity: violations & flags ──
function violation(type, msg) {
  if (!EX || EX.ending) return;
  const now = Date.now();
  if (now < graceUntil || now - lastViolation < 3000) return;
  lastViolation = now;
  EX.strikes++; EX.log.push({ at: now, type, msg, strike: true }); persist();
  $("#strikeTxt").textContent = `Violations ${EX.strikes}/${MAX_STRIKES}`; $("#strikeTxt").classList.add("hot");
  if (EX.strikes >= MAX_STRIKES) return finishExam("terminated");
  showLock("warn", msg);
}
function flag(msg) { if (!EX || EX.ending) return; EX.log.push({ at: Date.now(), type: "flag", msg, strike: false }); persist(); }

function showLock(kind, msg) {
  lockKind = kind;
  const box = $("#lockBox"); $("#lock").hidden = false;
  const fsNeeded = !fsEl() && !isStandalone();
  if (kind === "warn") {
    box.innerHTML = `<h2 class="ih">${icon("alert")} Violation ${EX.strikes} of ${MAX_STRIKES}</h2><p>${esc(msg)}.</p>
      <p class="muted">${MAX_STRIKES - EX.strikes === 1 ? "<b>One more violation and the proctor will end your exam.</b>" : `${MAX_STRIKES - EX.strikes} more violations will end your exam.`} The timer is still running.</p>
      <button class="btn" id="lockGo">${fsNeeded ? "Return to full screen and continue" : "I understand, continue"}</button>`;
  } else if (kind === "media") {
    box.innerHTML = `<h2 class="ih">${icon("camera")} Camera or microphone lost</h2><p>Your exam can't continue until the camera and microphone are back on. The timer is still running.</p><button class="btn" id="lockGo">Reconnect camera &amp; microphone</button><p class="hint" id="lockErr"></p>`;
  } else if (kind === "resume") {
    box.innerHTML = `<h2 class="ih">${icon("lock")} Exam in progress</h2><p>The page was reloaded or closed during your exam. This has been logged as a violation, and the timer kept running (<b>${fmtTime((EX.endsAt - Date.now()) / 1000)}</b> left).</p>
      <p class="muted">You're on question ${EX.i + 1} of ${EX.items.length}. Your answers so far are saved.</p><button class="btn" id="lockGo">Resume exam (camera + full screen)</button><p class="hint" id="lockErr"></p>`;
  } else if (kind === "fs") {
    box.innerHTML = `<h2 class="ih">${icon("lock")} Full screen required</h2><p>The exam has to stay in full screen.</p><button class="btn" id="lockGo">Return to full screen</button>`;
  }
  $("#lockGo").onclick = async () => {
    if (kind === "media" || kind === "resume") {
      try {
        if (media) media.getTracks().forEach(t => t.stop());
        media = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: true });
        attachMedia();
      } catch { $("#lockErr").textContent = "Couldn't turn on the camera or microphone. Allow access in the address bar and try again."; return; }
    }
    enterFullscreen();
    hideLock();
  };
}
function hideLock() { lockKind = null; $("#lock").hidden = true; graceUntil = Date.now() + 1500; }

// Safari (Mac/iPad) uses webkit-prefixed full screen on older versions. A Home Screen app
// (standalone) has no browser chrome, so it already counts as locked.
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const canLock = () => isStandalone() || !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
function enterFullscreen() {
  if (isStandalone() || fsEl()) return;
  const el = document.documentElement;
  const req = el.requestFullscreen ? el.requestFullscreen({ navigationUI: "hide" }) : el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : null;
  Promise.resolve(req).then(() => {
    try { navigator.keyboard && navigator.keyboard.lock && navigator.keyboard.lock(["Escape", "Tab", "MetaLeft", "MetaRight", "AltLeft"]); } catch {}
  }).catch(() => {});
}
function exitFullscreen() {
  if (!fsEl()) return;
  try { (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen()).catch?.(() => {}); } catch {}
}
["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => {
  if (!EX || EX.ending || $("#exam").hidden || isStandalone()) return;
  if (!fsEl()) { violation("fullscreen", "You left full screen"); if (!lockKind) showLock("fs"); }
}));
document.addEventListener("visibilitychange", () => { if (EX && !$("#exam").hidden && document.hidden) violation("tab", "You switched to another tab or window"); });
window.addEventListener("blur", () => { if (EX && !$("#exam").hidden && !lockKind) setTimeout(() => { if (!document.hasFocus()) violation("focus", "The exam window lost focus (another app or window was opened)"); }, 400); });
window.addEventListener("beforeunload", e => { if (EX && !EX.ending) { e.preventDefault(); e.returnValue = ""; } });
["copy", "cut", "paste", "contextmenu", "selectstart", "dragstart"].forEach(ev => document.addEventListener(ev, e => {
  if (EX && !$("#exam").hidden && !(ev === "dragstart" && e.target.closest && e.target.closest(".order"))) e.preventDefault();
}));
document.addEventListener("keydown", e => {
  if (!EX || $("#exam").hidden) return;
  const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
  const blocked = (mod && "cvxapsufrnwtgjo".includes(k) && k.length === 1) || ["f1", "f3", "f5", "f6", "f7", "f11", "f12"].includes(k) ||
    (mod && e.shiftKey && ["i", "j", "c", "k"].includes(k)) || (e.altKey && ["arrowleft", "arrowright", "home"].includes(k)) ||
    (k === "backspace" && !/input|textarea/i.test(e.target.tagName));
  if (blocked) { e.preventDefault(); e.stopPropagation(); if (mod && "cv".includes(k)) flag(`Tried to ${k === "c" ? "copy" : "paste"} (blocked)`); }
}, true);
document.addEventListener("keyup", e => { if (EX && !$("#exam").hidden && e.key === "PrintScreen") { navigator.clipboard && navigator.clipboard.writeText("").catch(() => {}); violation("screenshot", "A screenshot key was pressed"); } });

function enforceExamRoute() {
  // Any navigation during the exam is pushed back to the exam.
  if (location.hash !== "#/exam/live") {
    if (!$("#exam").hidden) violation("nav", "You tried to leave the exam with the Back button or the address bar");
    history.pushState(null, "", "#/exam/live");
  }
  if ($("#exam").hidden) { // fresh page load during an exam
    if (Date.now() >= EX.endsAt) { EX.log.push({ at: Date.now(), type: "reload", msg: "Page was closed; time ran out before returning", strike: false }); return finishExam("time"); }
    graceUntil = 0; lastViolation = 0;
    openExamShell();
    EX.strikes++; EX.log.push({ at: Date.now(), type: "reload", msg: "The page was reloaded or closed during the exam", strike: true }); persist();
    if (EX.strikes >= MAX_STRIKES) return finishExam("terminated");
    showLock("resume");
  }
}

// ── finish & score ──
function finishExam(reason) {
  if (!EX || EX.ending) return;
  EX.ending = true;
  clearInterval(timerInt); clearInterval(camInt); cancelAnimationFrame(meterRAF);
  if (audio) { audio.ctx.close().catch(() => {}); audio = null; }
  if (media) { media.getTracks().forEach(t => { t.onended = null; t.stop(); }); media = null; }
  try { navigator.keyboard && navigator.keyboard.unlock && navigator.keyboard.unlock(); } catch {}
  exitFullscreen();

  let pts = 0, max = 0;
  EX.items.forEach(it => {
    const g = grade(it); pts += g.pts; max += g.max;
    if (it.k === "mcq") { const k = statKey(it.q); if (k) { const s = stats[k] ||= { seen: 0, miss: 0 }; s.seen++; if (g.frac < 1) s.miss++; } }
  });
  save(K.stats, stats);
  markSeen(EX.items.filter(it => it.k === "mcq").map(it => it.q));
  const end = Math.min(Date.now(), EX.endsAt);
  const attempt = {
    id: EX.id, date: EX.start, start: EX.start, len: EX.len, minutes: EX.minutes, usedSec: (end - EX.start) / 1000,
    endReason: reason, scaled: Math.round(100 + 800 * pts / max), pts, max, items: EX.items, log: EX.log, ...(EX.kind ? { kind: EX.kind } : {}),
  };
  const lv0 = progress().lv;
  let list = [attempt, ...attempts()].slice(0, 25);
  while (!save(K.attempts, list) && list.length > 1) list = list.slice(0, -1);
  save(K.active, null);
  Cloud.addAttempt(attempt); Cloud.flush();
  EX = null; lockKind = null;
  $("#lock").hidden = true; $("#exam").hidden = true; $("#app").hidden = false;
  location.hash = "#/results/" + attempt.id;
  router();
  if (attempt.scaled >= PASS) { const r = $(".report"); if (r) r.insertAdjacentHTML("beforeend", levelUpHTML(lv0)); setTimeout(celebrate, 300); }
}

// ═════════════════════════ domain attributes + course roadmap ═════════════════════════
// Each SY0-701 domain is an attribute. It rises as you answer questions from its objectives
// correctly (practice, section quizzes, and exams), so practice is how you "upgrade" it.
const DOMAINS = [
  { n: 1, key: "fund", name: "Fundamentals", full: "General Security Concepts", w: 12, ic: "shield", objs: ["1.1", "1.2", "1.3", "1.4"] },
  { n: 2, key: "threat", name: "Threat Intel", full: "Threats, Vulnerabilities & Mitigations", w: 22, ic: "target", objs: ["2.1", "2.2", "2.3", "2.4", "2.5"] },
  { n: 3, key: "arch", name: "Architecture", full: "Security Architecture", w: 18, ic: "layers", objs: ["3.1", "3.2", "3.3", "3.4"] },
  { n: 4, key: "ops", name: "Operations", full: "Security Operations", w: 28, ic: "radar", objs: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "4.9"] },
  { n: 5, key: "gov", name: "Governance", full: "Security Program Management & Oversight", w: 20, ic: "gavel", objs: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6"] },
];
const TIERS = [[90, "Diamond", "#7fd8ff"], [75, "Platinum", "#b9c6d6"], [60, "Gold", "#f5c542"], [40, "Silver", "#c0c4cc"], [20, "Bronze", "#cd7f45"], [0, "Iron", "#6b7079"]];
const tierOf = v => { const t = TIERS.find(([m]) => v >= m); return { name: t[1], col: t[2] }; };

function attributes() {
  // question key → topic, for everything in both banks
  const qOfKey = {};
  [...QUESTIONS, ...EXAM_QUESTIONS].forEach(q => { qOfKey[qid(q)] = q; });
  const per = {}; // objective → { n, c }
  const add = (t, frac, own) => { const s = TOPIC_SECTION[t], ob = (s && s.obj) || own; if (!ob) return; const o = per[ob] ||= { n: 0, c: 0 }; o.n++; o.c += frac; };
  for (const [k, v] of Object.entries(stats)) { const q = qOfKey[k]; if (!q) continue; for (let i = 0; i < v.seen; i++) add(q.t, i < v.seen - v.miss ? 1 : 0, q.obj); }
  attempts().forEach(a => a.items.forEach(it => { if (it.k === "pbq") add(topicOf(it), grade(it).frac); }));
  const covered = new Set(NOTES.filter(s => s.obj && s.topics.length).map(s => s.obj));
  const objRating = o => { const x = per[o]; if (!x) return 0; const acc = (x.c + 1) / (x.n + 2); return Math.round(100 * acc * (1 - Math.exp(-x.n / 12))); };
  const doms = DOMAINS.map(d => {
    const objs = d.objs.map(o => ({ o, name: OBJECTIVES[o] || "", v: objRating(o), n: (per[o] || {}).n || 0, open: covered.has(o) }));
    const v = Math.round(objs.reduce((a, x) => a + x.v, 0) / objs.length);
    return { ...d, v, objs, open: objs.some(x => x.open) };
  });
  const ovr = Math.round(doms.reduce((a, d) => a + d.v * d.w, 0) / 100);
  return { doms, ovr, by: Object.fromEntries(doms.map(d => [d.key, d.v])) };
}

// Cosmetic options. "need" = an attribute level that unlocks the item.
// Train an attribute: a 15-question drill on that domain, weakest questions first.
route(/^\/train\/(\w+)$/, key => {
  const d = DOMAINS.find(x => x.key === key); if (!d) { location.hash = "#/profile"; return; }
  const ids = NOTES.filter(s => d.objs.includes(s.obj) && s.topics.length).map(s => s.id);
  if (!ids.length) { location.hash = "#/profile"; return; }
  startPractice(poolFor(ids, true), 15, true, `Training · ${d.name}`);
});
// Attribute change shown at the end of a practice run.
function attrGainHTML(before) {
  if (!before) return "";
  const A = attributes();
  const ch = A.doms.map(d => [d, d.v - (before.by[d.key] || 0)]).filter(([, x]) => x);
  if (!ch.length) return "";
  return `<div class="gains">${ch.map(([d, x]) => `<span class="gain ${x > 0 ? "up" : "dn"}">${icon(d.ic)} ${esc(d.name)} ${x > 0 ? "+" : ""}${x}</span>`).join("")}<span class="hint">OVR ${A.ovr}</span></div>`;
}

// ── Course roadmap (from the Skillsoft learning path) ──
const ROADMAP = [
  { track: "General Security Concepts", courses: [["Security Goals & Controls", "1.1"], ["Fundamental Security Concepts", "1.2 · 1.3"], ["Practical Cryptography", "1.4"]] },
  { track: "Threats, Vulnerabilities & Mitigations", courses: [["Threat Actors & Vectors", "2.1 · 2.2 · 2.3"], ["Survey of Malicious Activities", "2.4"], ["Mitigation Techniques", "2.5"]] },
  { track: "Security Architecture", courses: [["Architecture & Infrastructure Concepts", "3.1"], ["Enterprise Infrastructure Security Principles", "3.2"], ["Data Protection Concepts & Strategies", "3.3"], ["Resilience & Recovery", "3.4"]] },
  { track: "Security Operations", courses: [["Computing Resources Security Techniques", "4.1 · 4.2"], ["Vulnerability Management", "4.3"], ["Security Monitoring & Alerting", "4.4"], ["Enterprise Security Capabilities", "4.5"], ["Identity and Access Management", "4.6"], ["Automation, Orchestration, & Incident Response", "4.7 · 4.8 · 4.9"]] },
  { track: "Security Program Management & Oversight", courses: [["Effective Security Governance", "5.1"], ["Risk Management", "5.2"], ["Security Compliance & Third-Party Risk", "5.3 · 5.4"], ["Audits, Assessments, & Awareness", "5.5 · 5.6"]] },
];
const ROAD_TOTAL = ROADMAP.reduce((a, t) => a + t.courses.length, 0);

// ── Track exams (one after each roadmap track) and the final exam ──
// Like a class: pass the Track N exam (750+) to unlock Track N+1's sections. The Track 5 exam
// unlocks the final, a full-length exam over every domain weighted like the real SY0-701.
const COURSE_DAYS = (() => { let d = 0; return ROADMAP.map(t => t.courses.map(() => ++d)); })();
const trackOfDay = day => COURSE_DAYS.findIndex(ds => ds.includes(+day));
const TRACK_EXAM = { q: 40, pbq: 2, min: 50 }, FINAL_EXAM = { q: 90, pbq: 5, min: 90 };
const gatedCfg = kind => kind === "final" ? FINAL_EXAM : TRACK_EXAM;
const examKind = kind => kind === "final" ? "Final exam" : `Track ${kind.slice(1)} exam`;
const kindAttempts = kind => attempts().filter(a => a.kind === kind);
const examPassed = kind => kindAttempts(kind).some(a => a.scaled >= PASS);
// passed | ready | sections (quizzes left) | notes (notes not in yet) | locked (earlier exam not passed)
function trackExamState(ti) {
  if (examPassed("t" + (ti + 1))) return "passed";
  if (ti > 0 && !examPassed("t" + ti)) return "locked";
  const days = COURSE_DAYS[ti];
  if (!days.every(d => NOTES.some(s => s.day == d))) return "notes";
  if (!NOTES.filter(s => days.includes(+s.day)).every(s => passed.has(s.id))) return "sections";
  return "ready";
}
const examState = kind => kind === "final" ? (examPassed("final") ? "passed" : examPassed("t5") ? "ready" : "locked") : trackExamState(+kind.slice(1) - 1);
const gatedOpen = kind => ["ready", "passed"].includes(examState(kind));
const STATE_LABEL = { passed: "Passed", ready: "Ready to take", sections: "Pass every section quiz first", notes: "Waiting for your notes", locked: "Locked" };

// Questions: the main bank first, ones you haven't seen first; repeats come back reworded by the AI.
async function buildGatedExam(kind, onProgress) {
  const cfg = gatedCfg(kind), final = kind === "final";
  const days = final ? COURSE_DAYS.flat() : COURSE_DAYS[+kind.slice(1) - 1];
  const inDays = q => days.includes(+q.d);
  const pbqs = shuffle(PBQS.filter(inDays)).slice(0, cfg.pbq), need = cfg.q - pbqs.length;
  const examOnly = new Set(EXAM_QUESTIONS);
  const rank = q => (q.b ? 0 : 2) + (seen.has(qid(q)) ? 4 : 0) + (examOnly.has(q) ? 0 : .5) + Math.random();
  const pool = [...EXAM_QUESTIONS, ...QUESTIONS].filter(inDays).map(q => [q, rank(q)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  let picks = [];
  if (final) DOMAINS.forEach((d, i) => picks.push(...pool.filter(q => COURSE_DAYS[i].includes(+q.d)).slice(0, Math.round(need * d.w / 100))));
  picks.push(...pool.filter(q => !picks.includes(q)).slice(0, need - picks.length));
  const items = shuffle(picks.slice(0, need)).map(q => newItem(q, false));
  const stale = items.filter(it => seen.has(statKey(it.q)));
  let failedReword = 0;
  if (stale.length && !aiDown) { const n = chunk(stale, 10).length; let d = 0; onProgress && onProgress(0, n); failedReword = await rewordItems(stale, () => onProgress && onProgress(++d, n)); }
  return { items: [...pbqs.map(p => newItem(p, true)), ...items], repeats: aiDown ? stale.length : failedReword, failedReword };
}

function gatedResultHTML(a) {
  const pass = a.scaled >= PASS, ti = a.kind === "final" ? 5 : +a.kind.slice(1);
  const nextTrack = ROADMAP[ti], nextSec = nextTrack && NOTES.find(s => COURSE_DAYS[ti].includes(+s.day));
  return pass
    ? `<div class="callout tip">${icon("check")} <b>${esc(examKind(a.kind))} passed.</b> ${a.kind === "final" ? "You've finished the course. Book the real exam while it's fresh!" : ti === 5 ? "The <b>final exam</b> is unlocked." : `<b>Track ${ti + 1}: ${esc(nextTrack.track)}</b> is unlocked${nextSec ? "" : " (its sections open as soon as your notes are in)"}.`}
        <div class="row" style="margin-top:8px">${a.kind === "t5" ? `<a class="btn" href="#/exam/track/final">Go to the final exam ›</a>` : nextSec ? `<a class="btn" href="#/notes/${nextSec.id}">Start Track ${ti + 1} ›</a>` : ""}<a class="btn ghost" href="#/grades">My grades</a></div></div>`
    : `<div class="callout warn">${icon("x")} <b>Not passed yet.</b> You need ${PASS} to move on. Your <a href="#/grades">grades page</a> lists the topics to work on; drill them, then retake. Questions you've seen come back reworded.</div>`;
}

route(/^\/exam\/track\/(t[1-5]|final)$/, kind => {
  const st = examState(kind), cfg = gatedCfg(kind), final = kind === "final", ti = final ? -1 : +kind.slice(1) - 1;
  const at = kindAttempts(kind), best = at.length ? Math.max(...at.map(a => a.scaled)) : null;
  const scope = final ? "every domain, weighted like the real exam (Domain 1 12%, 2 22%, 3 18%, 4 28%, 5 20%)"
    : `Track ${ti + 1}: ${esc(ROADMAP[ti].track)} (Days ${COURSE_DAYS[ti][0]}–${COURSE_DAYS[ti].at(-1)}: ${ROADMAP[ti].courses.map(c => esc(c[0])).join(", ")})`;
  const why = { sections: `Pass every section quiz in Days ${COURSE_DAYS[Math.max(ti, 0)][0]}–${COURSE_DAYS[Math.max(ti, 0)].at(-1)} first.`, notes: "This track's notes aren't all in Notion yet. The exam opens once they are and you've passed their quizzes.", locked: final ? "Pass the Track 5 exam first." : `Pass the Track ${ti} exam first.` }[st];
  view.innerHTML = `<div class="faint" style="font-size:.85rem"><a href="#/grades">My grades</a> › ${esc(examKind(kind))}</div>
  <h1>${esc(examKind(kind))}</h1><p class="muted">Covers ${scope}.</p>
  <div class="grid g3">
    <div class="card tile"><div class="n">${cfg.q}</div><div class="l">questions · ${cfg.pbq} PBQs</div></div>
    <div class="card tile"><div class="n">${cfg.min}</div><div class="l">minutes</div></div>
    <div class="card tile"><div class="n">${best ?? "—"}</div><div class="l">${best == null ? "Not taken yet" : `Best of ${at.length} attempt${at.length === 1 ? "" : "s"}`}</div></div></div>
  <div class="card" style="margin-top:14px"><h2>How it works</h2><ul class="rules">
    <li>${icon("shield")} Same rules as the practice exam: proctored, full screen, timed, no going back.</li>
    <li>${icon("trophy")} Pass with <b>${PASS}+</b> on the 100–900 scale (about ${Math.round((PASS - 100) / 8)}%). ${final ? "This is your last checkpoint before the real thing." : `Passing unlocks ${ti === 4 ? "the final exam" : `Track ${ti + 2}`}.`}</li>
    <li>${icon("book")} Mostly questions from the main bank, ones you haven't seen first. Repeats come back reworded.</li>
    <li>${icon("receipt")} Every attempt is recorded on <a href="#/grades">My grades</a>. Retake as many times as you need.</li></ul></div>
  <div class="row" style="margin-top:16px">${gatedOpen(kind)
    ? `<button class="btn" id="gGo">${st === "passed" ? "Retake" : "Continue"} to system check ›</button>`
    : `<span class="tag">${icon("lock")} ${esc(STATE_LABEL[st])}</span><span class="hint">${esc(why || "")}</span>`}</div>`;
  const go = $("#gGo"); if (go) go.onclick = () => { sessionStorage.setItem("secplus-kind", kind); sessionStorage.setItem("secplus-len", cfg.q); location.hash = "#/exam/check"; };
});

// ── Gradebook ──
const letterOf = p => p >= 90 ? "A" : p >= 80 ? "B" : p >= 70 ? "C" : p >= 60 ? "D" : "F";
const scaledPct = sc => Math.round((sc - 100) / 8);
const avgOf = a => a.reduce((x, y) => x + y, 0) / a.length;
function topicAccuracy() {
  const qOfKey = {}; [...QUESTIONS, ...EXAM_QUESTIONS].forEach(q => { qOfKey[qid(q)] = q; });
  const tp = {};
  for (const [k, v] of Object.entries(stats)) { const q = qOfKey[k]; if (!q) continue; const t = tp[q.t] ||= { t: q.t, d: +q.d, seen: 0, miss: 0 }; t.seen += v.seen; t.miss += v.miss; }
  return Object.values(tp).map(t => ({ ...t, acc: (t.seen - t.miss) / t.seen }));
}
function gradebook() {
  const quizzes = NOTES.filter(hasQuiz).map(s => ({ s, best: quizBest[s.id] }));
  const exams = [...ROADMAP.map((t, i) => ({ kind: "t" + (i + 1), name: `Track ${i + 1}: ${t.track}` })), { kind: "final", name: "Final exam" }]
    .map(e => { const at = kindAttempts(e.kind); return { ...e, state: examState(e.kind), at, best: at.length ? Math.max(...at.map(a => a.scaled)) : null }; });
  const qDone = quizzes.filter(x => x.best != null), eDone = exams.filter(e => e.best != null && e.kind !== "final"), fin = exams.at(-1);
  const parts = [];
  if (qDone.length) parts.push([30, avgOf(qDone.map(x => x.best))]);
  if (eDone.length) parts.push([50, avgOf(eDone.map(e => scaledPct(e.best)))]);
  if (fin.best != null) parts.push([20, scaledPct(fin.best)]);
  const course = parts.length ? Math.round(parts.reduce((a, [w, p]) => a + w * p, 0) / parts.reduce((a, [w]) => a + w, 0)) : null;
  const acc = topicAccuracy().filter(t => t.seen >= 3);
  const weak = acc.filter(t => t.acc < .8).sort((a, b) => a.acc - b.acc).slice(0, 6);
  const A = attributes(), openDoms = A.doms.filter(d => d.open), weakDom = openDoms.length ? openDoms.slice().sort((a, b) => a.v - b.v)[0] : null;
  // What to work on next, most important first
  const todo = [];
  const readyExam = exams.find(e => e.state === "ready");
  if (readyExam) todo.push([`Take the ${examKind(readyExam.kind)}`, readyExam.at.length ? `Best so far ${readyExam.best}. You need ${PASS}.` : "You've passed every section in this track. Time for the exam.", `#/exam/track/${readyExam.kind}`, "trophy"]);
  const failedQ = quizzes.filter(x => x.best != null && !passed.has(x.s.id));
  failedQ.slice(0, 2).forEach(x => todo.push([`Retake the quiz: ${x.s.title}`, `Best ${x.best}%, you need ${QUIZ_PASS * 100}%.`, `#/notes/${x.s.id}`, "pencil"]));
  const nx = NOTES[frontier()];
  if (nx && isUnlocked(nx) && !failedQ.some(x => x.s === nx)) todo.push([`Next section: ${nx.title}`, `Day ${nx.day}. Read it, then pass its quiz.`, `#/notes/${nx.id}`, "play"]);
  if (weak.length) todo.push([`Drill your weak spots: ${weak.slice(0, 3).map(t => t.t).join(", ")}`, `You're getting ${Math.round(weak[0].acc * 100)}% on ${weak[0].t}. Aim for 80%+.`, "#/practice/weak", "target"]);
  if (weakDom && weakDom.v < 60) todo.push([`Train ${weakDom.name}`, `Your lowest attribute (${weakDom.v}). Training sessions raise it.`, `#/train/${weakDom.key}`, weakDom.ic]);
  return { quizzes, exams, course, weak, todo, A };
}
const gradeChip = p => p == null ? `<span class="faint">—</span>` : `<span class="grade g${letterOf(p)}">${letterOf(p)}</span> <span class="hint">${p}%</span>`;
function reportCardHTML() {
  const g = gradebook(), top = g.todo[0];
  return `<a class="card reportcard" href="#/grades"><div class="row" style="gap:16px">
    <div class="bigletter ${g.course == null ? "" : "g" + letterOf(g.course)}">${g.course == null ? "—" : letterOf(g.course)}</div>
    <div style="flex:1"><div class="hint">Course grade${g.course == null ? "" : ` · ${g.course}%`}</div><h2 style="margin:2px 0">${top ? esc(top[0]) : "You're all caught up"}</h2>
      <div class="muted" style="font-size:.9rem">${top ? esc(top[1]) : "New sections show up as your notes come in."}</div></div>
    <span class="hint">My grades ›</span></div></a>`;
}
route(/^\/grades$/, () => {
  const g = gradebook();
  const exRow = e => `<a class="li" href="#/exam/track/${e.kind}"><span class="row" style="gap:10px"><span class="rdot ${e.state === "passed" ? "cleared" : e.state === "ready" ? "next" : "todo"}">${icon(e.state === "passed" ? "check" : e.state === "ready" ? "play" : "lock")}</span><span>${esc(e.name)}${e.at.length ? ` <span class="faint">· ${e.at.length} attempt${e.at.length === 1 ? "" : "s"}</span>` : ""}</span></span>
    <span class="row" style="gap:10px">${e.best != null ? `<b>${e.best}</b>${gradeChip(scaledPct(e.best))}` : ""}<span class="tag ${e.state === "passed" ? "good" : ""}">${esc(STATE_LABEL[e.state])}</span></span></a>`;
  view.innerHTML = `<h1>My grades</h1><p class="muted">Your report card for the course. Section quizzes count 30%, track exams 50%, the final 20% (only what you've taken counts so far). A = 90+, B = 80+, C = 70+, D = 60+.</p>
  <div class="grid g2">
    <div class="card"><div class="row" style="gap:18px"><div class="bigletter ${g.course == null ? "" : "g" + letterOf(g.course)}">${g.course == null ? "—" : letterOf(g.course)}</div>
      <div><div class="hint">Course grade</div><div class="bigscore" style="font-size:2.2rem">${g.course == null ? "No grades yet" : g.course + "%"}</div>
      <div class="hint">${g.quizzes.filter(x => passed.has(x.s.id)).length}/${g.quizzes.length} section quizzes passed · ${g.exams.filter(e => e.state === "passed").length}/6 exams passed</div></div></div></div>
    <div class="card"><h2 style="margin-top:0">What to work on</h2>${g.todo.length ? `<div class="list">${g.todo.map(([t, sub, href, ic]) => `<a class="li" href="${href}"><span class="row" style="gap:10px">${icon(ic)}<span><b>${esc(t)}</b><div class="hint">${esc(sub)}</div></span></span><span>›</span></a>`).join("")}</div>` : `<p class="muted">Nothing pending. Nice work.</p>`}</div>
  </div>
  <div class="card" style="margin-top:14px"><h2>Exams</h2><p class="hint" style="margin-top:0">One exam closes each track. You can't start the next track until you pass it (750+). The final opens after Track 5.</p><div class="list">${g.exams.map(exRow).join("")}</div></div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2>Weak spots</h2>${g.weak.length ? `<div class="list">${g.weak.map(t => { const s = TOPIC_SECTION[t.t]; return `<a class="li" href="${s ? "#/notes/" + s.id : "#/practice/weak"}"><span>${esc(t.t)} <span class="faint">· Day ${t.d}</span></span><span class="muted">${Math.round(t.acc * 100)}%<span class="meter"><div style="width:${t.acc * 100}%"></div></span></span></a>`; }).join("")}</div><div class="row" style="margin-top:12px"><a class="btn" href="#/practice/weak">${icon("target")} Drill these now</a></div>`
      : `<p class="muted">Topics where you're under 80% (after at least 3 questions) show up here.</p>`}</div>
    <div class="card"><h2>Domains</h2><div class="list">${g.A.doms.map(d => `<a class="li" href="#/train/${d.key}"><span class="row" style="gap:10px">${icon(d.ic)}<span>${esc(d.full)} <span class="faint">· ${d.w}%</span></span></span><span class="muted">${d.open ? d.v : "—"}<span class="meter"><div style="width:${d.v}%"></div></span></span></a>`).join("")}</div><p class="hint">0–100 ratings from everything you've answered. Practice raises them.</p></div>
  </div>
  <div class="card" style="margin-top:14px"><h2>Section quizzes</h2>${noteDays().map(([d, n]) => `<h3 style="margin:14px 0 6px">Day ${d}: ${esc(n)}</h3><table class="plain">${g.quizzes.filter(x => x.s.day == d).map(x => `<tr><td><a href="#/notes/${x.s.id}">${esc(x.s.title)}</a></td><td class="num">${gradeChip(x.best)}</td><td class="num">${passed.has(x.s.id) ? `<span class="ok">${icon("check")} Passed</span>` : x.best != null ? `<span class="no">Not yet</span>` : `<span class="faint">Not taken</span>`}</td></tr>`).join("")}</table>`).join("")}</div>`;
});
// Course k (in order) is class Day k+1 in the notebook.
function roadStatus(day) {
  const secs = NOTES.filter(s => s.day == day);
  if (!secs.length) return Math.max(0, ...NOTES.map(s => +s.day)) + 1 === day ? "next" : "todo";
  return secs.every(s => passed.has(s.id)) ? "cleared" : "notes";
}
route(/^\/roadmap$/, () => {
  let day = 0;
  const label = { cleared: "Cleared", notes: "Notes in", next: "Up next", todo: "Coming up" };
  const done = NOTES.length ? Math.max(...NOTES.map(s => +s.day)) : 0;
  view.innerHTML = `<h1>Course roadmap</h1><p class="muted">Your Skillsoft learning path for SY0-701: ${ROADMAP.length} tracks, ${ROAD_TOTAL} courses. Each course becomes a day in your notebook once your notes are in Notion.</p>
  <div class="card"><div class="between"><b>${done} of ${ROAD_TOTAL} courses in your notebook</b><span class="hint">${Math.round(done / ROAD_TOTAL * 100)}%</span></div><div class="prog" style="margin-top:8px"><div style="width:${done / ROAD_TOTAL * 100}%"></div></div></div>
  ${ROADMAP.map((t, ti) => `<div class="card road" style="margin-top:14px"><div class="row" style="gap:12px"><span class="tnum">${ti + 1}</span><div><h2 style="margin:0">${esc(t.track)}</h2><div class="hint">Domain ${ti + 1} · ${DOMAINS[ti].w}% of the exam</div></div></div>
    <div class="list" style="margin-top:10px">${t.courses.map(([name, obj]) => { day++; const st = roadStatus(day), sec = NOTES.find(s => s.day == day);
      const inner = `<span class="row" style="gap:10px"><span class="rdot ${st}">${icon(st === "cleared" ? "check" : st === "next" ? "play" : st === "notes" ? "book" : "lock")}</span><span>${esc(name)} <span class="faint">· Day ${day} · Obj ${obj}</span></span></span><span class="tag ${st === "cleared" ? "good" : ""}">${label[st]}</span>`;
      return sec ? `<a class="li" href="#/notes/${sec.id}">${inner}</a>` : `<div class="li">${inner}</div>`; }).join("")}
      ${(() => { const st = trackExamState(ti); return `<a class="li examrow" href="#/exam/track/t${ti + 1}"><span class="row" style="gap:10px"><span class="rdot ${st === "passed" ? "cleared" : st === "ready" ? "next" : "todo"}">${icon(st === "passed" ? "check" : st === "ready" ? "trophy" : "lock")}</span><span><b>Track ${ti + 1} exam</b> <span class="faint">· ${TRACK_EXAM.q} questions · pass to unlock ${ti === 4 ? "the final" : "Track " + (ti + 2)}</span></span></span><span class="tag ${st === "passed" ? "good" : ""}">${esc(STATE_LABEL[st])}</span></a>`; })()}</div></div>`).join("")}
  ${(() => { const st = examState("final"); return `<div class="card road" style="margin-top:14px"><a class="li examrow" href="#/exam/track/final"><span class="row" style="gap:10px"><span class="rdot ${st === "passed" ? "cleared" : st === "ready" ? "next" : "todo"}">${icon(st === "passed" ? "check" : "trophy")}</span><span><b>Final exam</b> <span class="faint">· ${FINAL_EXAM.q} questions over all five domains</span></span></span><span class="tag ${st === "passed" ? "good" : ""}">${esc(STATE_LABEL[st])}</span></a></div>`; })()}`;
});

// ═════════════════════════ AI tutor (audio class + chat) ═════════════════════════
const tutor = makeTutor({
  icon, esc, load, save,
  settings: () => settings,
  setSetting,
  toast: m => window.showToast && showToast(m),
  section: id => SECTION[id],
  currentSection: () => { const m = location.hash.match(/^#\/notes\/([\w-]+)$/); return m ? SECTION[m[1]] : null; },
  // The chat is off while a section quiz is running (it would give the answers away).
  blocked: () => { const m = location.hash.match(/^#\/practice\/([\w-]+)$/); return m && SECTION[m[1]] && !$("#view .report") ? "The tutor is paused during section quizzes. It's back as soon as you finish." : ""; },
});

// ═════════════════════════ go ═════════════════════════
applySettings();
router();
drawGlossaryFab();
};
