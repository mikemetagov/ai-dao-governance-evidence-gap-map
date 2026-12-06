/* Ask the Map and Ask the Report.
   Code mode (default): answers are built by code from the published data only. No AI, no network
   calls beyond loading the site's own JSON files.
   Own-key mode (optional): the reader's own API key is held in page memory only and sent directly
   to the chosen provider with the records the code retrieved. The AI answer is checked: every
   cited ID must be among the retrieved records and every number must appear in them; otherwise
   the code answer is shown instead. */
(function (global) {
  "use strict";
  const STOP = new Set("a an and are as at be by can do does for from has have how i in is it its of on or that the this to was what when where which who why will with about any there their them they than then these those into more most much many very would could me my we our you your show tell list give find get".split(" "));
  const norm = (s) => String(s || "").toLowerCase().replace(/[×x](?=\s*r\d)/g, " ").replace(/[^\p{L}\p{N}\s-]/gu, " ");
  const words = (s) => norm(s).split(/\s+/).filter((w) => w && !STOP.has(w));
  const stem = (w) => w.replace(/(ies|ied)$/, "y").replace(/(ing|ers|er|ed|es|s)$/, "").slice(0, 7);
  const SYN = { big: "suffici", enough: "suffici", size: "suffici", limit: "limitat", weakness: "limitat", caveat: "limitat", advice: "recomme", recommend: "recomme", should: "recomme", llm: "ai" };
  const toks = (s) => words(s).map(stem).map((w) => SYN[w] || w);
  const pl = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  // Keywords that point to rows and risk columns. Scores add up; the highest wins.
  const ROW_KW = {
    A1: ["vot", "delegat", "delegate", "ballot", "token holder", "proxy"],
    A2: ["draft", "summar", "proposal writ", "writing proposal", "forum summar"],
    A3: ["deliberat", "sensemak", "discussion", "consensus", "polis", "agreement"],
    A4: ["grant", "funding", "allocat", "retro", "public good", "reviewer"],
    A5: ["treasur", "execut", "transfer", "moves fund", "spend", "payment"],
    A6: ["dispute", "juror", "jury", "arbitrat", "court", "kleros", "adjudicat"],
    B1: ["collective governance of ai", "govern ai model", "community govern", "alignment", "model behav", "constitution", "dataset"],
    B2: ["agent network", "decentralized ai", "decentralised ai", "bittensor", "erc-8004", "erc 8004", "ai network", "subnet"],
  };
  const RISK_KW = {
    R1: ["accountab", "responsib", "liab", "blame"],
    R2: ["opac", "transparen", "explain", "black box"],
    R3: ["secur", "manipul", "attack", "inject", "exploit", "adversar", "hack"],
    R4: ["captur", "concentrat", "power", "centraliz", "centralis", "collusion"],
    R5: ["legitim", "consent", "trust", "accept"],
    R6: ["oversight", "override", "human control", "stop the ai", "kill switch", "human review"],
    R7: ["privacy", "private", "personal data", "sensitive data"],
    R8: ["decision quality", "quality", "accura", "better decision", "worse decision", "outcome"],
  };
  const GAP_KW = { discourse: ["discourse gap", "empty", "no source", "nothing", "never discuss", "blank"], evidence: ["evidence gap", "never tested", "untested", "not tested"], weak: ["weak", "low quality", "low-rated", "rated low"], thin: ["thin"], none: ["no gap", "well evidenced", "well covered", "strong evidence", "green"] };

  function kwScore(q, list) { let s = 0; for (const k of list) if (q.includes(k)) s += k.length > 6 ? 2 : 1; return s; }
  function best(q, map) {
    let top = null, sc = 0;
    for (const [k, list] of Object.entries(map)) { const v = kwScore(q, list); if (v > sc) { sc = v; top = k; } }
    return top;
  }

  function srcRef(s) { return `[${s.id}](${s.url}) ${s.title}`; }
  function ev(s) { return s.ev + (s.emp ? `, rated ${s.app}` : ""); }
  function gapLabel(d, g) { return d.gap_types[g].label; }
  function cellName(d, id) { return `${id.slice(0, 2)} ${d.rows[id.slice(0, 2)].name} × ${id.slice(2)} ${d.risks[id.slice(2)].name}`; }
  function rankOf(d, id) { return d.ranking.find((r) => r.cell === id); }
  const mapLink = (id) => `[open ${id} on the map](../map/index.md#cell=${id})`;

  function answerCell(d, id) {
    const c = d.cells.find((x) => x.id === id), S = byId(d.sources);
    const r = rankOf(d, id);
    const lines = [`**${cellName(d, id)}** is a **${gapLabel(d, c.gap)}** cell: ${d.gap_types[c.gap].meaning.toLowerCase()}.`,
      `It has ${c.n} source${c.n === 1 ? "" : "s"}, of which ${c.n_emp} ${c.n_emp === 1 ? "is an empirical study" : "are empirical studies"}${c.n_emp ? ` (${c.n_med} rated Medium)` : ""}.` +
      (r ? ` It ranks ${r.rank} of ${d.ranking.length} priority gaps (score ${r.total} of 9).` : c.gap === "none" ? " It is not ranked because it is not a gap." : "")];
    if (c.flag) lines.push("Studies from other fields bear on this cell (see below); they suggest hypotheses, not answers.");
    const list = c.sources.map((x) => S[x]).sort((a, b) => (b.emp - a.emp) || a.id.localeCompare(b.id));
    const items = list.slice(0, 8).map((s) => `${srcRef(s)} (${ev(s)})`);
    if (list.length > 8) items.push(`and ${list.length - 8} more: ${mapLink(id)}`);
    const I = byId(d.indirect);
    for (const x of c.indirect) items.push(`Other field: [${x}](${I[x].url}) ${I[x].title} (${I[x].direction.toLowerCase()}, ${I[x].indirectness.toLowerCase()} relevance)`);
    return { text: lines.join(" "), items, ids: [...c.sources, ...c.indirect], records: [c, ...list, ...c.indirect.map((x) => I[x])], more: mapLink(id) };
  }

  function answerRow(d, row) {
    const cs = d.cells.filter((c) => c.row === row);
    const srcs = d.sources.filter((s) => s.rows.includes(row)), emp = srcs.filter((s) => s.emp), dep = d.deployed_by_row[row] || [];
    const gaps = cs.filter((c) => c.gap !== "none");
    const ranked = d.ranking.filter((r) => r.cell.startsWith(row));
    const text = `**${row} ${d.rows[row].name}** (${d.rows[row].meaning}): ${srcs.length} sources, ${emp.length} empirical, ${dep.length} tied to a live, pilot, beta or research deployment. ` +
      `${gaps.length} of its 8 cells are gaps of some kind` + (ranked.length ? `; its highest-ranked gap is ${ranked[0].cell} at rank ${ranked[0].rank}.` : ".");
    const items = cs.map((c) => `${c.id} ${d.risks[c.risk].name}: ${gapLabel(d, c.gap)}, ${pl(c.n, "source")}, ${c.n_emp} tested`);
    return { text, items, ids: srcs.map((s) => s.id), records: [...cs, ...srcs], more: "[open the map](../map/index.md)" };
  }

  function answerRisk(d, risk) {
    const cs = d.cells.filter((c) => c.risk === risk);
    const srcs = d.sources.filter((s) => s.risks.includes(risk)), emp = srcs.filter((s) => s.emp);
    const text = `**${risk} ${d.risks[risk].name}** (${d.risks[risk].meaning}): ${srcs.length} sources discuss it and ${emp.length} test it. ` +
      `${cs.filter((c) => c.gap !== "none").length} of the 8 uses have a gap on this risk.`;
    const items = cs.map((c) => `${c.row} ${d.rows[c.row].name}: ${gapLabel(d, c.gap)}, ${pl(c.n, "source")}, ${c.n_emp} tested`);
    return { text, items, ids: srcs.map((s) => s.id), records: [...cs, ...srcs], more: "[open the map](../map/index.md)" };
  }

  function answerSource(d, id) {
    const s = byId(d.sources)[id] || byId(d.indirect)[id];
    if (!s) return { text: `There is no source ${id} in the published map. Direct sources run from S02 to S56 (with some numbers excluded) and studies from other fields from I01 to I10.`, items: [], ids: [], records: [] };
    if (id.startsWith("I")) return { text: `**${id}** is a study from another field, used only to suggest hypotheses for DAOs (${s.indirectness.toLowerCase()} relevance, ${s.direction.toLowerCase()}). ${s.finding}`, items: [`[${id}](${s.url}) ${s.title}. ${s.author}, ${s.date}.`, s.hypothesis, `Map cells: ${cross(s.rows, s.risks)}`], ids: [id], records: [s] };
    const th = (s.themes || []).map((t) => `${t} ${d.themes[t]}`);
    return { text: `**${id}**: ${s.title}. ${s.author}, ${s.date}. ${s.type}; ${ev(s)}; ${s.dep.toLowerCase()}.${s.adv !== "No" ? " Flagged as advocacy (written by someone promoting the tool)." : ""} Key claim: ${s.claim}`,
      items: [`[Read the source](${s.url})`, `Map cells: ${cross(s.rows, s.risks)}`, ...(th.length ? [`Principles: ${th.join("; ")}`] : [])], ids: [id], records: [s] };
  }
  const cross = (rows, risks) => rows.flatMap((r) => risks.map((k) => r + k)).join(", ");

  function answerTop(d, n) {
    n = Math.min(n || 10, d.ranking.length);
    return { text: `The ${n} highest-priority gaps, ranked by how widely the use is deployed, how severe the risk is and how little evidence exists (each scored 1 to 3):`,
      items: d.ranking.slice(0, n).map((r) => `${r.rank}. ${cellName(d, r.cell)}: ${gapLabel(d, r.gap)}, score ${r.total} of 9`),
      ids: [], records: d.ranking.slice(0, n), more: "[how gaps are ranked](../report/index.md#annex-a-gap-ranking-rq3-rq5)" };
  }

  function answerGapType(d, g) {
    const cs = d.cells.filter((c) => c.gap === g);
    return { text: `**${gapLabel(d, g)}** means ${d.gap_types[g].meaning.toLowerCase()}. ${cs.length} of the 64 cells are of this type.`,
      items: cs.map((c) => `${cellName(d, c.id)} (${pl(c.n, "source")}, ${c.n_emp} tested)`), ids: [], records: cs };
  }

  function answerTheme(d, t) {
    const srcs = d.sources.filter((s) => (s.themes || []).includes(t));
    const actors = {}; srcs.forEach((s) => { actors[s.actor] = (actors[s.actor] || 0) + 1; });
    const a = Object.entries(actors).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${v}`).join(", ");
    return { text: `**${t} ${d.themes[t]}** is proposed in ${srcs.length} of the 53 sources. By who wrote them: ${a || "none"}.`,
      items: srcs.slice(0, 10).map((s) => `${srcRef(s)} (${ev(s)})`).concat(srcs.length > 10 ? [`and ${srcs.length - 10} more in the [data files](../data/index.md)`] : []),
      ids: srcs.map((s) => s.id), records: srcs };
  }

  function answerThemesAll(d) {
    const cnt = Object.keys(d.themes).map((t) => [t, d.sources.filter((s) => (s.themes || []).includes(t)).length]).sort((a, b) => b[1] - a[1]);
    return { text: `The sources propose ${cnt.length} principle themes. The most common are ${cnt[0][0]} (${cnt[0][1]} sources) and ${cnt[1][0]} (${cnt[1][1]} sources).`,
      items: cnt.map(([t, n]) => `${t} ${d.themes[t]}: ${n} sources`), ids: [], records: cnt.map(([t, n]) => ({ id: t, name: d.themes[t], n })) };
  }

  function answerCounts(d, q) {
    const S = d.sources, emp = S.filter((s) => s.emp);
    const facts = [`${S.length} direct sources are in the map`, `${emp.length} are empirical studies: ${emp.filter((s) => s.app === "Medium").length} rated Medium, ${emp.filter((s) => s.app === "Low").length} rated Low and none rated High`,
      `${S.filter((s) => ["Live", "Pilot", "Beta", "Research deployment"].includes(s.dep)).length} are tied to a deployment (${S.filter((s) => s.dep === "Live").length} live, ${S.filter((s) => s.dep === "Pilot").length} pilot, ${S.filter((s) => s.dep === "Beta").length} beta, ${S.filter((s) => s.dep === "Research deployment").length} research deployment)`,
      `${S.filter((s) => s.adv !== "No").length} are flagged as advocacy (written fully or partly to promote a tool, or still to be checked)`, `${d.cells.filter((c) => c.n).length} of the 64 cells have at least one source`,
      `${d.indirect.length} studies from other fields are kept in a separate layer`];
    let pick = facts;
    if (/empiric|test|stud/.test(q)) pick = [facts[1]];
    else if (/live|deploy|pilot|real/.test(q)) pick = [facts[2]];
    else if (/advoca|promot|vendor/.test(q)) pick = [facts[3]];
    else if (/cell/.test(q)) pick = [facts[4]];
    else if (/other field|indirect/.test(q)) pick = [facts[5]];
    else if (/source|paper|document/.test(q)) pick = [facts[0], facts[1]];
    return { text: pick.join(". ") + ".", items: pick === facts ? [] : facts.filter((f) => !pick.includes(f)).map((f) => f), ids: [], records: [{ facts }] };
  }

  function answerStandards(d) {
    return { text: "No DAO or agent standard addresses AI governance risks in full. The draft agent standard ERC-8004 partly covers accountability, opacity, security and decision quality for AI agents; the draft DAO standard EIP-4824 does not mention AI. General AI frameworks such as the NIST AI RMF apply but are not written for DAOs.",
      items: d.standards.map((s) => `${s.id} (${s.type}): mentions AI: ${s.mentions_ai}. Partly covers ${Object.entries(s.values).filter(([, v]) => v === "Partly").map(([k]) => k).join(", ") || "none"}; covers fully ${Object.entries(s.values).filter(([, v]) => v === "Yes").map(([k]) => k).join(", ") || "none"}.`),
      ids: [], records: d.standards, more: "[standards in the report](../report/index.md#45-standards-coverage-and-gaps-rq5)" };
  }

  function answerIndirect(d) {
    return { text: `${d.indirect.length} studies from other fields (courts, grant review, content moderation and similar) are kept in a separate layer. They do not change the DAO counts; each one gives a hypothesis to test in DAOs.`,
      items: d.indirect.map((s) => `[${s.id}](${s.url}) ${s.title}: ${s.hypothesis}`), ids: d.indirect.map((s) => s.id), records: d.indirect };
  }

  function answerGlossary(d, q, report) {
    if (!report) return null;
    const rows = report.filter((c) => /Glossary/.test(c.section) && c.text.startsWith("|") && !c.text.startsWith("| Term"));
    const qq = norm(q);
    let hit = null, len = 0;
    for (const r of rows) {
      const term = r.text.split("|")[1].trim(), t = norm(term).trim();
      if (t && qq.includes(t) && t.length > len) { hit = r; len = t.length; }
    }
    if (!hit) return null;
    const [, term, meaning] = hit.text.split("|").map((x) => x.trim());
    return { text: `**${term}**: ${meaning}`, items: [], ids: [], records: [hit], more: "[glossary](../report/index.md#annex-g-glossary-all-rqs)" };
  }

  function answerSearch(d, q) {
    const qt = toks(q);
    const scored = d.sources.map((s) => {
      const t = toks(`${s.title} ${s.claim} ${s.author} ${s.actor}`);
      let v = 0; for (const w of qt) if (t.includes(w)) v += 1;
      return [v, s];
    }).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 5).map((x) => x[1]);
    if (!scored.length) return { text: "No source in the map matches those words. Try naming a use (for example grants, voting, treasury), a risk (for example capture, privacy), a cell code such as A4R1, a source ID such as S24, or ask for the top gaps.", items: [], ids: [], records: [] };
    return { text: "No exact match for a cell, row, risk or source, so these are the sources whose title or key claim best matches your words:", items: scored.map((s) => `${srcRef(s)} (${ev(s)}). ${s.claim}`), ids: scored.map((s) => s.id), records: scored };
  }

  function byId(list) { return Object.fromEntries(list.map((x) => [x.id, x])); }

  function mapAnswer(d, question, report) {
    const q = " " + norm(question).replace(/\s+/g, " ") + " ";
    const raw = String(question || "");
    if (!raw.trim()) return { text: "Type a question about the map, for example: Which gaps matter most?", items: [], ids: [], records: [], intent: "empty" };
    const cell = raw.match(/\b([AB][1-6])\s*(?:[x×*\/,-]|and|by)?\s*(R[1-8])\b/i);
    if (cell) { const id = (cell[1] + cell[2]).toUpperCase(); if (byId(d.cells)[id]) return { ...answerCell(d, id), intent: "cell" }; }
    const sid = raw.match(/\b([SI])\s?-?(\d{1,2})\b/i);
    if (sid) return { ...answerSource(d, sid[1].toUpperCase() + sid[2].padStart(2, "0")), intent: "source" };
    const pid = raw.match(/\bP\s?(\d{1,2})\b/i);
    if (pid) { const t = "P" + pid[1].padStart(2, "0"); if (d.themes[t]) return { ...answerTheme(d, t), intent: "theme" }; }
    const g = answerGlossary(d, q, report);
    if (g && /what (is|are|does)|mean|defin|glossary/.test(q)) return { ...g, intent: "glossary" };
    if (/\b(top|priorit|biggest|most important|matter most|worst|largest) /.test(q) || /\bmost urgent/.test(q)) {
      const n = (q.match(/\b(\d{1,2})\b/) || [])[1];
      return { ...answerTop(d, n ? +n : 10), intent: "top" };
    }
    if (/\bhow many\b|\bnumber of\b|\bcount\b|\bhow much\b/.test(q)) return { ...answerCounts(d, q), intent: "count" };
    const rowCode = (raw.match(/\b([AB][1-6])\b/) || [])[1], riskCode = (raw.match(/\b(R[1-8])\b/i) || [])[1];
    const row = rowCode ? rowCode.toUpperCase() : best(q, ROW_KW), risk = riskCode ? riskCode.toUpperCase() : best(q, RISK_KW);
    const gt = best(q, GAP_KW);
    if (gt && !(row && risk)) return { ...answerGapType(d, gt), intent: "gaptype" };
    if (/standard|erc|eip|nist|iso|framework/.test(q) && !(row && risk)) return { ...answerStandards(d), intent: "standards" };
    if (/other field|indirect|hypothes|outside dao|comparable/.test(q)) return { ...answerIndirect(d), intent: "indirect" };
    if (/principle|theme|standards? propos|rules propos/.test(q)) {
      let t = null, sc = 0;
      for (const [k, v] of Object.entries(d.themes)) { const w = toks(v); const s = toks(q).filter((x) => w.includes(x)).length; if (s > sc) { sc = s; t = k; } }
      if (t && sc >= 2) return { ...answerTheme(d, t), intent: "theme" };
      return { ...answerThemesAll(d), intent: "themes" };
    }
    if (row && risk) return { ...answerCell(d, row + risk), intent: "cell" };
    if (row) return { ...answerRow(d, row), intent: "row" };
    if (risk) return { ...answerRisk(d, risk), intent: "risk" };
    if (g) return { ...g, intent: "glossary" };
    return { ...answerSearch(d, question), intent: "search" };
  }

  // ---- Ask the Report: BM25 over report passages ----
  function buildIndex(chunks) {
    const docs = chunks.filter((c) => c.section && c.text.length > 30 && !/^\| ?(Term|Row|Column|Rank|ID|Cell|Step|Batch|Analysis|Check|Item)\b/.test(c.text) && !/^Download:/.test(c.text))
      .map((c) => ({ c, t: toks(c.text + " " + c.section.split(" > ").slice(-2).join(" ")) }));
    const df = {}; docs.forEach((d) => new Set(d.t).forEach((w) => { df[w] = (df[w] || 0) + 1; }));
    const avg = docs.reduce((a, d) => a + d.t.length, 0) / docs.length;
    return { docs, df, avg, N: docs.length };
  }
  function reportAnswer(index, question, rq) {
    const qt = [...new Set(toks(question))];
    if (!qt.length) return { text: "Type a question about the results report, for example: What should DAOs do before letting AI review grants?", passages: [] };
    const k1 = 1.4, b = 0.75;
    const scored = index.docs.filter((d) => !rq || rq === "all" || d.c.tags.includes(rq)).map((d) => {
      let s = 0;
      for (const w of qt) {
        const f = d.t.filter((x) => x === w).length; if (!f) continue;
        const idf = Math.log(1 + (index.N - index.df[w] + 0.5) / (index.df[w] + 0.5));
        s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.t.length / index.avg));
      }
      if (/Key findings|Discussion|6\.\d|Conclusions/.test(d.c.section)) s *= 1.15;
      if (d.c.text.startsWith("|")) s *= 0.6;
      return [s, d.c];
    }).filter((x) => x[0] > 0).sort((a, b2) => b2[0] - a[0]);
    const top = [], seen = new Set();
    for (const [s, c] of scored) { if (top.length >= 4) break; if (seen.has(c.id)) continue; seen.add(c.id); if (s < scored[0][0] * 0.5) break; top.push(c); }
    if (!top.length) return { text: "The report has no passage that matches those words" + (rq && rq !== "all" ? " under that question filter. Try All questions." : ". Try other words, or browse the report."), passages: [] };
    return { text: `The ${top.length === 1 ? "passage" : top.length + " passages"} of the results report that best ${top.length === 1 ? "matches" : "match"} your question:`, passages: top };
  }

  // ---- Own-key AI mode ----
  const PROVIDERS = {
    openai: { label: "OpenAI", model: "gpt-4.1-mini", url: "https://api.openai.com/v1/chat/completions" },
    anthropic: { label: "Anthropic", model: "claude-sonnet-4-5", url: "https://api.anthropic.com/v1/messages" },
    openrouter: { label: "OpenRouter", model: "openai/gpt-4.1-mini", url: "https://openrouter.ai/api/v1/chat/completions" },
  };
  const SYSTEM = "You answer questions about an evidence gap map of AI in DAO governance. Use ONLY the records provided. " +
    "Write at most 150 words in plain language for a non-specialist. Cite record IDs in square brackets, for example [S24], [A4R1], [P12], or [§12] for a report passage. " +
    "Do not add numbers, names or claims that are not in the records. If the records do not answer the question, say so. " +
    "Reply as JSON: {\"answer\": \"...\", \"cited\": [\"ID\", ...]}";
  async function callModel(provider, key, model, question, records) {
    const p = PROVIDERS[provider];
    const user = `Question: ${question}\n\nRecords:\n${JSON.stringify(records).slice(0, 24000)}`;
    let res, out;
    if (provider === "anthropic") {
      res = await fetch(p.url, { method: "POST", headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({ model: model || p.model, max_tokens: 600, system: SYSTEM, messages: [{ role: "user", content: user }] }) });
      if (!res.ok) throw new Error(`${p.label} returned ${res.status}`);
      out = (await res.json()).content.map((x) => x.text || "").join("");
    } else {
      res = await fetch(p.url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify({ model: model || p.model, temperature: 0, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: user }] }) });
      if (!res.ok) throw new Error(`${p.label} returned ${res.status}`);
      out = (await res.json()).choices[0].message.content;
    }
    const m = out.match(/\{[\s\S]*\}/);
    if (!m) throw new Error("the reply was not in the expected format");
    return JSON.parse(m[0]);
  }
  function checkAnswer(ans, records) {
    const blob = JSON.stringify(records);
    const ids = new Set([...(blob.match(/\b([SI]\d{2}|[AB][1-6]R[1-8]|P\d{2}|STD-[A-Z0-9-]+)\b/g) || []), ...records.map((r) => r && r.id).filter(Boolean).map(String)]);
    const problems = [];
    if (!ans || typeof ans.answer !== "string" || !ans.answer.trim()) return ["empty answer"];
    const cited = new Set([...(ans.cited || []), ...(ans.answer.match(/\[(§?[A-Z0-9-]+)\]/g) || []).map((x) => x.slice(1, -1))]);
    if (!cited.size) problems.push("no record was cited");
    for (const c of cited) if (!ids.has(c)) problems.push(`cited ${c}, which is not among the records`);
    const nums = (ans.answer.replace(/\[[^\]]*\]/g, "").replace(/\b([SI]\d{2}|[AB][1-6]R[1-8]|[ABRP]\d{1,2})\b/g, "").match(/\d+(?:\.\d+)?/g) || []);
    for (const n of nums) if (!blob.includes(n)) problems.push(`the number ${n} is not in the records`);
    if (ans.answer.split(/\s+/).length > 250) problems.push("the answer is too long");
    return problems;
  }

  const api = { mapAnswer, buildIndex, reportAnswer, checkAnswer, toks, PROVIDERS };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }
  global.AskEngine = api;

  // ---- Page UI ----
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let BASE = "../";
  const fix = (u) => u.replace(/^\.\.\/(\w+)\/index\.md/, BASE + "$1/").replace(/^\.\.\/(\w+)\/([\w-]+)\.md/, BASE + "$1/$2/");
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `<a href="${fix(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
  const state = { key: "", provider: "openai", model: "" };

  function keyPanel(box) {
    const det = document.createElement("details");
    det.className = "ask-key";
    det.innerHTML = `<summary>Optional: use your own AI key</summary><div class="ask-key-body">` +
      `<p>The answers above are built by code from the published data and are always available. If you add your own API key, an AI model rewrites the answer from the same records. ` +
      `Your key stays in this page's memory only: it is not saved and is sent only to the provider you choose. The AI answer is checked, and the code answer is shown instead if it cites anything not in the records.</p>` +
      `<label>Provider <select class="ask-prov">${Object.entries(PROVIDERS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("")}</select></label>` +
      `<label>Model <input class="ask-model" type="text" placeholder="${PROVIDERS.openai.model}"></label>` +
      `<label>API key <input class="ask-keyin" type="password" autocomplete="off" placeholder="Paste your key"></label>` +
      `<button type="button" class="ask-keyclear">Forget key</button><p class="ask-keystate" aria-live="polite">No key: code answers only.</p></div>`;
    box.appendChild(det);
    const prov = det.querySelector(".ask-prov"), mod = det.querySelector(".ask-model"), kin = det.querySelector(".ask-keyin"), st = det.querySelector(".ask-keystate");
    const sync = () => { state.provider = prov.value; state.model = mod.value.trim(); state.key = kin.value.trim(); mod.placeholder = PROVIDERS[prov.value].model;
      document.querySelectorAll(".ask-keystate").forEach((n) => { n.textContent = state.key ? `Key held in memory for ${PROVIDERS[state.provider].label}.` : "No key: code answers only."; }); };
    prov.addEventListener("change", sync); mod.addEventListener("input", sync); kin.addEventListener("input", sync);
    det.querySelector(".ask-keyclear").addEventListener("click", () => { kin.value = ""; sync(); });
  }

  async function maybeAI(out, question, records, codeHtml) {
    if (!state.key || !records.length) return;
    const note = document.createElement("p"); note.className = "ask-note"; note.textContent = "Asking your AI model…"; out.prepend(note);
    try {
      const ans = await callModel(state.provider, state.key, state.model, question, records);
      const probs = checkAnswer(ans, records);
      if (probs.length) { note.textContent = `AI answer not shown because it failed the checks (${probs.slice(0, 2).join("; ")}). The code answer is below.`; return; }
      note.remove();
      const div = document.createElement("div"); div.className = "ask-ai";
      div.innerHTML = `<p class="ask-label">AI answer (${esc(PROVIDERS[state.provider].label)}), checked against the records</p><p>${md(ans.answer)}</p><p class="ask-label">Code answer and sources</p>`;
      out.prepend(div);
    } catch (e) { note.textContent = `AI answer not available (${e.message}). The code answer is below.`; }
  }

  function ui(box) {
    if (box.dataset.ready) return; box.dataset.ready = "1";
    const kind = box.dataset.kind;
    const base = box.dataset.base || "../";
    BASE = base;
    const ex = kind === "map"
      ? ["Which gaps matter most?", "What evidence is there on AI reviewing grants?", "A5R6", "Which cells have no sources?", "Who proposes human override?", "What is an evidence gap?"]
      : ["What should DAOs do before letting AI review grants?", "Is the sample big enough?", "What do the standards cover?", "What are the main limits of this study?", "Did a human check the AI-assisted coding?"];
    box.innerHTML = `<form class="ask-form"><label class="ask-qlabel" for="q-${kind}">${kind === "map" ? "Ask a question about the map" : "Ask a question about the results report"}</label>` +
      `<div class="ask-row"><input id="q-${kind}" class="ask-q" type="text" autocomplete="off" placeholder="${esc(ex[0])}">` +
      (kind === "report" ? `<select class="ask-rq" aria-label="Limit to one research question"><option value="all">All questions</option><option value="RQ1">RQ1 Uses of AI</option><option value="RQ2">RQ2 DAOs governing AI</option><option value="RQ3">RQ3 Risks and evidence</option><option value="RQ4">RQ4 Principles</option><option value="RQ5">RQ5 Standards</option><option value="M1">Sample sufficiency</option><option value="agenda">Research agenda</option></select>` : "") +
      `<button type="submit" class="md-button md-button--primary">Ask</button></div></form>` +
      `<p class="ask-examples">Try: ${ex.map((e) => `<button type="button" class="ask-ex">${esc(e)}</button>`).join(" ")}</p><div class="ask-out" aria-live="polite"></div>`;
    keyPanel(box);
    const out = box.querySelector(".ask-out"), input = box.querySelector(".ask-q");
    const loads = [fetch(base + "map/map-data.json").then((r) => r.json()), fetch(base + "ask/files/report.json").then((r) => r.json())];
    let data, report, index;
    Promise.all(loads).then(([d, r]) => { data = d; report = r; index = buildIndex(r); })
      .catch(() => { out.innerHTML = "<p>The data could not be loaded. Please reload the page.</p>"; });
    async function run(q) {
      if (!data) return;
      if (kind === "map") {
        const a = mapAnswer(data, q, report);
        out.innerHTML = `<div class="ask-answer"><p>${md(a.text)}</p>${a.items.length ? `<ul>${a.items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>` : ""}${a.more ? `<p class="ask-more">${md(a.more)}</p>` : ""}</div>`;
        await maybeAI(out, q, a.records.slice(0, 40), out.innerHTML);
      } else {
        const rq = box.querySelector(".ask-rq").value;
        const a = reportAnswer(index, q, rq);
        out.innerHTML = `<div class="ask-answer"><p>${md(a.text)}</p>${a.passages.map((p) => `<blockquote class="ask-passage"><p>${md(p.text.replace(/^\|\s*|\s*\|$/g, "").replace(/\s*\|\s*/g, " · "))}</p>` +
          `<p class="ask-cite"><a href="${base}report/#${p.anchor}">${esc(p.section)}</a>${p.tags.length ? ` · ${esc(p.tags.join(", "))}` : ""}</p></blockquote>`).join("")}</div>`;
        await maybeAI(out, q, a.passages.map((p) => ({ id: "§" + p.id, section: p.section, text: p.text })), out.innerHTML);
      }
    }
    box.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); });
    box.querySelectorAll(".ask-ex").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; run(b.textContent); }));
  }
  const start = () => document.querySelectorAll(".ask-box").forEach(ui);
  if (global.document$ && global.document$.subscribe) global.document$.subscribe(start);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})(typeof window !== "undefined" ? window : globalThis);
