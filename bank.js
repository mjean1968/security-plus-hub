// ── The main question bank ──
// Original questions written to the SY0-701 objectives. The blueprint is the set of concepts the
// Sybex practice tests drill (we don't copy the book: every scenario, name, and answer list here is
// new). Same format as questions.js: correct answer(s) first, n: 2 = "choose two".
// app.js splits these between the section quizzes and the exams, and prefers them over older questions.
//   bq(day, topic, objective, question, choices, explanation)
//   bq(day, topic, objective, question, 2, choices, explanation)   ← "choose two"
const BANK = [];
const bq = (d, t, obj, q, c, e, n) => { if (typeof c === "number") [n, c, e] = [c, e, n]; BANK.push({ d, t, obj, q, c, e, b: 1, ...(n ? { n } : {}) }); };
