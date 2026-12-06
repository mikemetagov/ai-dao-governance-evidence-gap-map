// Tests for Ask the Map and Ask the Report (code mode) and the own-key answer checks.
// Run: node tests/ask_tests.mjs
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const E = require("../docs/assets/js/ask.js");
const d = JSON.parse(readFileSync(new URL("../docs/map/map-data.json", import.meta.url)));
const rep = JSON.parse(readFileSync(new URL("../docs/ask/files/report.json", import.meta.url)));
const idx = E.buildIndex(rep);
let pass = 0, fail = 0;
const ok = (name, cond, extra = "") => { if (cond) pass++; else { fail++; console.log("FAIL", name, extra); } };
const m = (q) => E.mapAnswer(d, q, rep);
const all = (a) => a.text + " " + a.items.join(" ");

const cases = [
  ["Which gaps matter most?", "top", "A4 Grants and funding × R1"],
  ["top 5 priority gaps", "top", "5."],
  ["A5R6", "cell", "ranks 10 of 40"],
  ["a4 x r1", "cell", "Evidence gap"],
  ["What do we know about AI reviewing grants and accountability?", "cell", "A4 Grants and funding × R1"],
  ["AI juror security", "cell", "A6 Disputes × R3"],
  ["Tell me about S24", "source", "S24"],
  ["s2", "source", "S02"],
  ["What is I01?", "source", "other field"],
  ["S99", "source", "no source S99"],
  ["P22", "theme", "P22"],
  ["Who proposes human override as a principle?", "theme", "P01"],
  ["What principles are proposed?", "themes", "22 principle themes"],
  ["How many sources are there?", "count", "53 direct sources"],
  ["How many empirical studies?", "count", "18 are empirical"],
  ["how many live deployments", "count", "10 live"],
  ["How many advocacy sources?", "count", "28 are flagged"],
  ["Which cells have no sources?", "gaptype", "3 of the 64"],
  ["Show evidence gaps", "gaptype", "12 of the 64"],
  ["Which cells are weak?", "gaptype", "19 of the 64"],
  ["Which cells are well evidenced?", "gaptype", "24 of the 64"],
  ["thin cells", "gaptype", "6 of the 64"],
  ["What about treasury?", "row", "A5 Treasury and execution"],
  ["voting", "row", "A1 Voting and delegation"],
  ["privacy", "risk", "R7 Privacy"],
  ["capture risk", "risk", "R4 Capture"],
  ["Do standards cover AI?", "standards", "ERC-8004"],
  ["What can other fields tell us?", "indirect", "10 studies from other fields"],
  ["What is an evidence gap?", "glossary", "Evidence gap"],
  ["futarchy prediction markets", "search", "S50"],
];
for (const [q, intent, expect] of cases) {
  const a = m(q);
  ok(`map: ${q}`, a.intent === intent && all(a).includes(expect), `got intent ${a.intent}: ${all(a).slice(0, 160)}`);
}

// Every cell answer agrees with the published counts
for (const c of d.cells) { const a = m(c.id); ok(`cell ${c.id}`, a.text.includes(`${c.n} source`) && a.intent === "cell"); }
// Top-10 matches the published ranking
const top = m("top gaps").items;
ok("top10 order", ["A4R1","A4R3","A4R4","A4R6","A4R8","A1R7","A4R2","A4R5","A4R7","A5R6"].every((id, i) => top[i].includes(`${id.slice(0,2)} `) && top[i].includes(`× ${id.slice(2)} `)));

// Ask the Report
const rcases = [
  ["Is the sample big enough?", "all", /4\.6|Annex B|Limitations|sufficien/i],
  ["What should DAOs do before letting AI review grants?", "all", /grant/i],
  ["ERC-8004 standards coverage", "RQ5", /standard/i],
  ["Did a human check the AI-assisted coding?", "all", /re-cod/i],
  ["limits of the study", "all", /Limitations|limit/i],
];
for (const [q, rq, re] of rcases) {
  const a = E.reportAnswer(idx, q, rq);
  ok(`report: ${q}`, a.passages.length > 0 && a.passages.some((p) => re.test(p.section + " " + p.text)), JSON.stringify(a.passages.map((p) => p.section)));
  if (rq !== "all") ok(`report filter ${rq}`, a.passages.every((p) => p.tags.includes(rq)));
}
ok("report: no match", E.reportAnswer(idx, "zzzzqqq", "all").passages.length === 0);

// Own-key checks
const recs = [d.sources.find((s) => s.id === "S24")];
ok("check: good", E.checkAnswer({ answer: "S24 is a study [S24].", cited: ["S24"] }, recs).length === 0);
ok("check: bad id", E.checkAnswer({ answer: "See [S99].", cited: ["S99"] }, recs).length > 0);
ok("check: invented number", E.checkAnswer({ answer: "It covered 98765 DAOs [S24].", cited: ["S24"] }, recs).length > 0);
ok("check: no cite", E.checkAnswer({ answer: "Something.", cited: [] }, recs).length > 0);
ok("check: report id", E.checkAnswer({ answer: "As stated [§12].", cited: ["§12"] }, [{ id: "§12", text: "x" }]).length === 0);

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
