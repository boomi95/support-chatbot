const { decide, draftTicket } = require("../bot.js"), Q = require("./questions.js");
for (const [name, list] of Object.entries(Q)) {
  let action = 0, detail = 0, answers = 0, wrongAnswer = 0;
  for (const [text, want, which] of list) {
    const d = decide(text), got = d.action === "answer" ? d.article.id : d.action === "ticket" ? draftTicket(text).category : "";
    const same = d.action === want, exact = same && (!which || got === which);
    action += same; detail += exact; if (d.action === "answer") { answers++; wrongAnswer += !exact; }
    if (!exact) console.log(`  ${name}: "${text}" expected ${want} ${which}, got ${d.action} ${got}`);
  }
  console.log(`${name}: right action ${action} of ${list.length}, right article or category too ${detail} of ${list.length}, wrong answers shown ${wrongAnswer} of ${answers}`);
}
