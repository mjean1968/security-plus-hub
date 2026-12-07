// Accounts (Supabase Auth) + per-account sync + boot sequence.
// Flow: sign in → pull this account's data from Supabase into a per-account local cache →
// load notes from Notion (cached copy first, refresh in the background) → start the app.
(() => {
"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const configured = window.CONFIG && CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY;
const sb = configured ? supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } }) : null;

// Keys that belong to an account and are synced (inside the user_data row).
const SYNCED = { stats: "secplus-testing-stats-v1", passed: "secplus-passed-v1", best: "secplus-quiz-best-v1", active: "secplus-active-exam-v2", settings: "secplus-settings-v1", activity: "secplus-activity-v1", seen: "secplus-seen-v1", srs: "secplus-srs-v1" };
const ATTEMPTS = "secplus-attempts-v2";

let user = null, pushTimer = 0, ns = "";
const lget = (k, d) => { try { const v = JSON.parse(localStorage.getItem(ns + k)); return v ?? d; } catch { return d; } };
const lset = (k, v) => { try { localStorage.setItem(ns + k, JSON.stringify(v)); return true; } catch { return false; } };

function collect() {
  const o = {}; for (const [name, key] of Object.entries(SYNCED)) o[name] = lget(key, null);
  return o;
}

async function push() {
  if (!sb || !user) return;
  const { error } = await sb.from("user_data").upsert({ user_id: user.id, data: collect(), updated_at: new Date().toISOString() });
  setSync(error ? "offline" : "saved");
}

window.Cloud = {
  get user() { return user; },
  get ns() { return ns; },
  // Called by the app after every save of a synced key.
  touch(key) { if (!Object.values(SYNCED).includes(key)) return; setSync("saving"); clearTimeout(pushTimer); pushTimer = setTimeout(push, key === SYNCED.active ? 2500 : 1200); },
  flush() { clearTimeout(pushTimer); return push(); },
  async addAttempt(a) {
    if (!sb || !user) return;
    const { error } = await sb.from("exam_attempts").upsert({ user_id: user.id, id: a.id, scaled: a.scaled, created_at: new Date(a.date).toISOString(), data: a });
    setSync(error ? "offline" : "saved");
  },
  resetPassword(email) { return sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); },
  async signOut() {
    clearTimeout(pushTimer); await push().catch(() => {});
    await sb.auth.signOut();
    // Clear this account's copy from the device (it stays safe in the account).
    Object.keys(localStorage).filter(k => k.startsWith(ns)).forEach(k => localStorage.removeItem(k));
    location.hash = "#/"; location.reload();
  },
  async updateName(name) {
    const { data, error } = await sb.auth.updateUser({ data: { name } });
    if (!error && data && data.user) user = data.user;
    return { error };
  },
  async loadNotes(force) { return fetchNotes(force); },
  // Calls the AI (tutor edge function). With onText, the answer is streamed in as it's written.
  async ai(action, body, onText) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) throw new Error("Sign in first.");
    const r = await fetch(CONFIG.SUPABASE_URL + "/functions/v1/tutor", {
      method: "POST",
      headers: { Authorization: "Bearer " + session.access_token, apikey: CONFIG.SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...body }),
    });
    if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.error || "The AI isn't available right now (HTTP " + r.status + ")."); }
    if (!onText) return r.json();
    const rd = r.body.getReader(), dec = new TextDecoder(); let all = "";
    for (;;) { const { done, value } = await rd.read(); if (done) break; all += dec.decode(value, { stream: true }); onText(all); }
    return all;
  },
};

function setSync(st) {
  const el = $("#syncState"); if (!el) return;
  el.textContent = { saving: "Saving…", saved: "Saved to your account", offline: "Offline: saved on this device" }[st] || "";
  el.dataset.st = st;
}

// Merge cloud data into this device's cache (union progress, keep best scores, newest settings).
async function pull() {
  const [{ data: row }, { data: rows }] = await Promise.all([
    sb.from("user_data").select("data, updated_at").eq("user_id", user.id).maybeSingle(),
    sb.from("exam_attempts").select("id, data").order("created_at", { ascending: false }).limit(25),
  ]);
  const r = (row && row.data) || {};
  const passed = new Set([...(lget(SYNCED.passed, [])), ...(r.passed || [])]);
  lset(SYNCED.passed, [...passed]);
  const best = { ...(r.best || {}) }; for (const [k, v] of Object.entries(lget(SYNCED.best, {}))) best[k] = Math.max(best[k] || 0, v);
  lset(SYNCED.best, best);
  const stats = { ...(r.stats || {}) }; for (const [k, v] of Object.entries(lget(SYNCED.stats, {}))) { const c = stats[k]; stats[k] = !c ? v : { seen: Math.max(c.seen, v.seen), miss: Math.max(c.miss, v.miss) }; }
  lset(SYNCED.stats, stats);
  const ls = lget(SYNCED.settings, null), rs = r.settings;
  lset(SYNCED.settings, !ls ? rs || {} : !rs ? ls : (ls._at || 0) >= (rs._at || 0) ? ls : rs);
  // Questions already shown (so exams don't repeat them): union of both sides, newest kept.
  lset(SYNCED.seen, [...new Set([...(Array.isArray(r.seen) ? r.seen : []), ...lget(SYNCED.seen, [])])].slice(-3000));
  // Flashcard schedule: for each card keep whichever side reviewed it last.
  const srs = { ...(r.srs && typeof r.srs === "object" ? r.srs : {}) }; for (const [k, v] of Object.entries(lget(SYNCED.srs, {}))) if (!srs[k] || (v.at || 0) >= (srs[k].at || 0)) srs[k] = v;
  lset(SYNCED.srs, srs);
  lset(SYNCED.activity, [...new Set([...(lget(SYNCED.activity, [])), ...(Array.isArray(r.activity) ? r.activity : [])])].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().slice(-400));

  const remote = (rows || []).map(x => x.data);
  const ids = new Set(remote.map(a => a.id));
  const localOnly = lget(ATTEMPTS, []).filter(a => !ids.has(a.id));
  localOnly.forEach(a => Cloud.addAttempt(a)); // upload anything finished while offline
  const all = [...remote, ...localOnly].sort((a, b) => b.date - a.date).slice(0, 25);
  lset(ATTEMPTS, all);

  // An exam started on another device continues here; one already finished is dropped.
  const la = lget(SYNCED.active, null), ra = r.active;
  let act = la || ra || null;
  if (act && ids.has(act.id)) act = null;
  lset(SYNCED.active, act);
  if (JSON.stringify(collect()) !== JSON.stringify(r)) push();
}

// ── Notes from Notion ──
const NOTES_CACHE = "secplus-notion-cache-v1";
async function fetchNotes(force) {
  const { data: { session } } = await sb.auth.getSession();
  const url = CONFIG.SUPABASE_URL + "/functions/v1/notion-notes" + (force ? "?fresh=1" : "");
  const r = await fetch(url, { headers: { Authorization: "Bearer " + session.access_token, apikey: CONFIG.SUPABASE_ANON_KEY } });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || "HTTP " + r.status);
  return j;
}

async function startWithNotes() {
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(ns + NOTES_CACHE)); } catch {}
  const sig = f => JSON.stringify(f.sections) + JSON.stringify(f.watchlist) + JSON.stringify(f.days);
  if (cached) {
    buildNotes(cached); boot(cached);
    fetchNotes().then(f => {
      if (sig(f) !== sig(cached)) { localStorage.setItem(ns + NOTES_CACHE, JSON.stringify(f)); showToast("Your notes changed in Notion.", "Refresh", () => location.reload()); }
    }).catch(() => {});
    return;
  }
  $("#authMsg") && ($("#authMsg").textContent = "Loading your notes from Notion…");
  try {
    const f = await fetchNotes();
    try { localStorage.setItem(ns + NOTES_CACHE, JSON.stringify(f)); } catch {}
    buildNotes(f); boot(f);
  } catch (e) {
    buildNotes({ sections: [], days: {}, watchlist: [] }); boot(null, e.message);
  }
}

function boot(feed, notesError) {
  $("#auth").hidden = true; $("#app").hidden = false;
  const name = (user.user_metadata && user.user_metadata.name) || user.email;
  $("#who").innerHTML = `<div class="whoname">${esc(name)}</div><div class="hint" id="syncState"></div>`;
  window.NOTES_STATUS = { feed, error: notesError };
  window.startApp();
}

function showToast(msg, action, fn) {
  const t = document.createElement("div"); t.className = "toast";
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button class="btn">${esc(action)}</button>` : ""}`;
  if (action) t.querySelector("button").onclick = fn;
  document.body.appendChild(t); setTimeout(() => t.classList.add("on"), 20);
  // Every toast goes away on its own (ones with a button stay a little longer).
  setTimeout(() => { t.classList.remove("on"); setTimeout(() => t.remove(), 300); }, action ? 12000 : 5000);
}
window.showToast = showToast;

// ── Auth screens ──
// Sign in with Apple appears once CONFIG.APPLE_SIGNIN is true (after Apple is set up in Supabase).
const appleBtn = () => CONFIG.APPLE_SIGNIN ? `<div class="or"><span>or</span></div><button class="btn apple-btn" type="button" id="appleBtn"><svg viewBox="0 0 814 1000" width="15" height="18" aria-hidden="true"><path fill="currentColor" d="M788 341c-6 4-108 62-108 190 0 148 130 200 134 202-1 3-21 72-69 142-43 62-88 124-156 124s-85-40-164-40c-76 0-104 41-166 41s-105-57-155-127C47 790 0 661 0 539c0-196 128-300 253-300 67 0 122 44 164 44 40 0 102-47 178-47 29 0 133 3 201 101zM554 158c31-37 53-88 53-139 0-7-1-14-2-20-50 2-110 34-146 76-28 32-55 83-55 135 0 8 1 16 2 18 3 1 9 2 14 2 45 0 102-30 134-72z"/></svg>Continue with Apple</button>` : "";
function authView(mode, note) {
  $("#app").hidden = true; $("#auth").hidden = false;
  const f = {
    login: `<h1>Sign in</h1><p class="muted">Welcome back. Your progress, scores, and settings sync to your account.</p>
      <form id="af"><label>Email<input type="email" id="aEmail" autocomplete="username" required></label>
      <label>Password<input type="password" id="aPass" autocomplete="current-password" required minlength="8"></label>
      <button class="btn" type="submit">Sign in</button></form>
      ${appleBtn()}
      <div class="between" style="margin-top:14px"><a href="#" data-m="register">Create an account</a><a href="#" data-m="forgot">Forgot password?</a></div>`,
    register: `<h1>Create your account</h1><p class="muted">Your notes progress, section quizzes, exam score reports, and settings get saved to it.</p>
      <form id="af"><label>Name<input id="aName" autocomplete="name" required></label>
      <label>Email<input type="email" id="aEmail" autocomplete="username" required></label>
      <label>Password <span class="hint">(at least 8 characters)</span><input type="password" id="aPass" autocomplete="new-password" required minlength="8"></label>
      <label>Confirm password<input type="password" id="aPass2" autocomplete="new-password" required minlength="8"></label>
      <button class="btn" type="submit">Create account</button></form>
      ${appleBtn()}
      <div style="margin-top:14px">Already have one? <a href="#" data-m="login">Sign in</a></div>`,
    forgot: `<h1>Reset your password</h1><p class="muted">We'll email you a link to set a new one.</p>
      <form id="af"><label>Email<input type="email" id="aEmail" autocomplete="username" required></label><button class="btn" type="submit">Send reset link</button></form>
      <div style="margin-top:14px"><a href="#" data-m="login">‹ Back to sign in</a></div>`,
    recover: `<h1>Set a new password</h1><form id="af"><label>New password<input type="password" id="aPass" autocomplete="new-password" required minlength="8"></label>
      <label>Confirm<input type="password" id="aPass2" autocomplete="new-password" required minlength="8"></label><button class="btn" type="submit">Save password</button></form>`,
    setup: `<h1>Almost ready</h1><p class="muted">The site isn't connected to its Supabase project yet. Fill in <code>config.js</code> with the project URL and anon key.</p>`,
  }[mode];
  $("#authBox").innerHTML = f + `<p class="hint" id="authMsg">${note ? esc(note) : ""}</p>`;
  document.querySelectorAll("#authBox [data-m]").forEach(a => a.onclick = e => { e.preventDefault(); authView(a.dataset.m); });
  const ab = $("#appleBtn");
  if (ab) ab.onclick = async () => { const { error } = await sb.auth.signInWithOAuth({ provider: "apple", options: { redirectTo: location.origin + location.pathname } }); if (error) $("#authMsg").textContent = error.message; };
  const form = $("#af"); if (!form) return;
  const msg = (t, bad) => { const m = $("#authMsg"); m.textContent = t; m.className = "hint" + (bad ? " no" : ""); };
  form.onsubmit = async e => {
    e.preventDefault();
    const btn = form.querySelector("button"); btn.disabled = true;
    try {
      const email = $("#aEmail") && $("#aEmail").value.trim(), pass = $("#aPass") && $("#aPass").value;
      if ($("#aPass2") && pass !== $("#aPass2").value) throw new Error("The passwords don't match.");
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
      } else if (mode === "register") {
        const { data, error } = await sb.auth.signUp({ email, password: pass, options: { data: { name: $("#aName").value.trim() }, emailRedirectTo: location.origin + location.pathname } });
        if (error) throw error;
        if (!data.session) return authView("login", "Account created. Check your email and click the confirmation link, then sign in here.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
        if (error) throw error;
        msg("If that email has an account, a reset link is on its way.");
      } else if (mode === "recover") {
        const { error } = await sb.auth.updateUser({ password: pass });
        if (error) throw error;
        location.hash = "#/"; location.reload();
      }
    } catch (err) {
      msg(err.message === "Invalid login credentials" ? "That email and password don't match an account." : err.message, true);
    } finally { btn.disabled = false; }
  };
}

async function signedIn(u) {
  if (user && user.id === u.id) return;
  user = u; ns = "u:" + u.id + ":";
  $("#authBox").innerHTML = `<p class="muted" id="authMsg">Syncing your account…</p>`; $("#auth").hidden = false;
  try { await pull(); } catch { /* offline: use this device's copy */ }
  await startWithNotes();
}

if (!sb) { authView("setup"); return; }
let recovering = false;
sb.auth.onAuthStateChange((ev, session) => {
  if (ev === "PASSWORD_RECOVERY") { recovering = true; authView("recover"); return; }
  if (recovering) return;
  if (session && session.user) setTimeout(() => signedIn(session.user), 0);
});
sb.auth.getSession().then(({ data: { session } }) => { if (!session && !recovering) authView("login"); });
window.addEventListener("pagehide", () => { if (user) push(); });
})();
