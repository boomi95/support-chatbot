// Decides what to do with a message: answer it, ask, or create a ticket.
// It runs in the browser with word matching. No AI service is called.
const LIB = typeof module !== "undefined" ? require("./knowledge.js").ARTICLES : ARTICLES;

const STOP = new Set(("a an the is are was were be do does did i we you it its to of in on for from and or with my our me us your this that these those can could " +
  "how what why when where which who please want need would like about there have has had get some any if so at as by not no help know tell explain work").split(" "));
const SAME = { invoice: "bill", statement: "bill", teammate: "user", colleague: "user", person: "user", someone: "user", people: "user",
  token: "key", excel: "export", spreadsheet: "export", notify: "alert", notification: "alert", signin: "login", supplier: "provider", consumption: "usage" };

const stem = w => w.length > 4 ? w.replace(/(ings?|ed|es|s)$/, "") : w.replace(/s$/, "");
const SAME_STEM = Object.fromEntries(Object.entries(SAME).map(([a, b]) => [stem(a), stem(b)]));
const words = t => (t.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !STOP.has(w)).map(stem).map(w => SAME_STEM[w] || w);

// Search index: title words count twice, answer words count a little.
const INDEX = LIB.map(a => {
  const v = {};
  const add = (text, n) => words(text).forEach(w => v[w] = Math.min((v[w] || 0) + n, 3));
  add(a.title, 2); add(a.keywords, 1); add(a.answer, 0.3);
  return v;
});
const rarity = w => Math.log(1 + LIB.length / (1 + INDEX.filter(v => v[w]).length));

function search(text) {
  const q = [...new Set(words(text))];
  const total = q.reduce((s, w) => s + rarity(w), 0) || 1;
  return LIB.map((a, i) => {
    let hit = 0, rank = 0;
    q.forEach(w => { const x = INDEX[i][w] || 0; if (x >= 1) hit += rarity(w); rank += x * rarity(w); });
    return { article: a, cover: hit / total, rank };
  }).sort((x, y) => y.rank - x.rank);
}

const ID = /\b(?:[a-z]{1,4}-?)?\d{5,}\b/i;
const PROBLEM = /\b(missing|wrong|incorrect|fail(s|ed|ing|ure)?|error|broken|late|delayed|duplicate|not (?:working|received|showing|updated|loading|matching|there)|(?:have ?n[o']t|has ?n[o']t|did ?n[o']t|does ?n[o']t|never|yet to) (?:\w+ )?(?:receive|received|arrive|arrived|come|show|match|load|update|updated|get|got)|can ?n[o']t (?:see|find)|gap|stopped|disappeared|twice)\b/i;
const OWN = /\b(my|our|this|these|we|i)\b/i;
const GENERAL = /^(?:\W*(?:hi|hello|hey|please|and|also)\W+)*(?:how (?:do|to|can|does|should)|what (?:is|are|does|do)|where (?:do|can)|can i|difference|explain|which)\b/i;
const PERSON = /\b(human|agent|real person|someone from support|talk to (?:a |some)|speak to (?:a |some)|(?:create|raise|open|log) (?:a |me a )?ticket)\b/i;

const CATEGORIES = [
  ["Provider login failure", /\b(login|password|credential|connection)\b/i],
  ["Wrong data on a bill", /\b(wrong|incorrect|not matching|n[o']t match|twice|duplicate)\b/i],
  ["History gap", /\b(gap|history|months)\b/i],
  ["Missing bill", /\b(bill|invoice|statement)s?\b/i],
  ["API error", /\bapi\b/i]
];
const category = t => (CATEGORIES.find(c => c[1].test(t)) || ["Other"])[0];

const CLEAR = 0.55, MAYBE = 0.3;

function decide(text) {
  const id = text.match(ID), problem = text.match(PROBLEM), general = GENERAL.test(text);
  if (PERSON.test(text)) return { action: "ticket", reason: "The customer asked for a person or a ticket" };
  if (problem && id) return { action: "ticket", reason: `A problem ("${problem[0]}") with a specific number (${id[0]})` };
  if (problem && OWN.test(text) && !general) return { action: "ticket", reason: `A problem ("${problem[0]}") with the customer's own data` };
  const found = search(text), best = found[0];
  const oneWord = new Set(words(text)).size < 2 && found[1].cover >= CLEAR;   // "users" alone fits many articles
  if (best.cover >= CLEAR && !oneWord) return { action: "answer", article: best.article, cover: best.cover, reason: "A general question that a help article covers" };
  if (problem) return { action: "ticket", reason: `A problem ("${problem[0]}") that no article covers` };
  if (best.cover >= MAYBE) return { action: "suggest", options: found.slice(0, 3).filter(f => f.cover >= 0.2).map(f => f.article), cover: best.cover, reason: "Not sure which article fits, so the customer chooses" };
  return { action: "unknown", cover: best.cover, reason: "No article covers this, so the bot does not guess" };
}

// Details the support team needs before a ticket is created.
const NEEDS_MONTH = ["Missing bill", "Wrong data on a bill", "History gap"];
const MONTH = /\b(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t|tember)?|oct(ober)?|nov(ember)?|dec(ember)?|last month|this month|20\d\d-\d\d)\b/i;
function draftTicket(text) {
  const t = { category: category(text), description: text, account: (text.match(ID) || [""])[0], month: (text.match(MONTH) || [""])[0] };
  return t;
}
function missing(t) {
  const out = [];
  if (t.category !== "Other" && t.category !== "API error" && !t.account) out.push("account");
  if (NEEDS_MONTH.includes(t.category) && !t.month) out.push("month");
  return out;
}
if (typeof module !== "undefined") module.exports = { decide, draftTicket, missing, search, ID, MONTH };
