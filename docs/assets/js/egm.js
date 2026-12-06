/* Interactive evidence gap map. Reads map-data.json (built by scripts/build.py) and draws the
   8 x 8 grid of uses (rows) by governance risks (columns). Filters recompute cell counts and gap
   types in the browser with the same rules as the build (protocol Section 9.2). */
(function () {
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const LV = { H: "high", M: "medium", L: "low" };

  function gapOf(d) {
    if (!d.length) return "discourse";
    const e = d.filter((s) => s.emp);
    if (!e.length) return "evidence";
    const best = Math.max(...e.map((s) => ({ Low: 1, Medium: 2, High: 3 }[s.app] || 0)));
    if (best <= 1) return "weak";
    if (d.length <= 2) return "thin";
    return "none";
  }

  function compute(data, opt) {
    const src = data.sources.filter((s) => !(opt.noAdv && (s.adv === "Yes" || s.adv === "Partly" || s.adv === "Check")))
      .filter((s) => !(opt.empOnly && !s.emp));
    const base = Object.fromEntries(data.cells.map((c) => [c.id, c]));
    const cells = {};
    for (const r of Object.keys(data.rows)) for (const k of Object.keys(data.risks)) {
      const d = src.filter((s) => s.rows.includes(r) && s.risks.includes(k));
      const e = d.filter((s) => s.emp);
      const b = base[r + k];
      cells[r + k] = { id: r + k, row: r, risk: k, n: d.length, n_emp: e.length, gap: gapOf(d), sources: d.map((s) => s.id),
        indirect: b.indirect, std: b.std, flag: b.flag, rank: opt.noAdv || opt.empOnly ? null : b.rank };
    }
    return { cells, nSources: src.length };
  }

  function init(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";
    fetch(root.dataset.src || "map-data.json").then((r) => r.json()).then((data) => draw(root, data))
      .catch((e) => { root.innerHTML = '<p class="egm-error">The map data could not be loaded. Please reload the page.</p>'; console.error(e); });
  }

  function draw(root, data) {
    const S = Object.fromEntries(data.sources.map((s) => [s.id, s]));
    const I = Object.fromEntries(data.indirect.map((s) => [s.id, s]));
    const R = Object.fromEntries(data.ranking.map((o) => [o.cell, o]));
    const opt = { noAdv: false, empOnly: false, layer: "none" };
    root.innerHTML =
      '<div class="egm-controls" role="group" aria-label="Map options">' +
      '<label class="egm-check"><input type="checkbox" data-o="noAdv"> Leave out advocacy-flagged sources</label>' +
      '<label class="egm-check"><input type="checkbox" data-o="empOnly"> Empirical studies only</label>' +
      '<label class="egm-filter">Extra layer<select data-o="layer"><option value="none">None</option>' +
      '<option value="indirect">Evidence from other fields</option><option value="std">Standards coverage</option></select></label>' +
      '<button type="button" class="egm-reset">Reset</button></div>' +
      '<p class="egm-summary" aria-live="polite"></p>' +
      '<div class="egm-legend" aria-label="Legend">' +
      Object.entries(data.gap_types).map(([k, v]) => `<span class="egm-legend-item" title="${esc(v.meaning)}"><span class="egm-swatch gap-${k}"></span>${esc(v.label)}</span>`).join("") +
      '<span class="egm-legend-item" title="Ten highest-priority gaps (results report, Annex A)"><span class="egm-swatch egm-swatch-top"></span>Top 10 priority gap</span>' +
      '<span class="egm-legend-item" title="Studies from other fields bear on this cell, but no Medium-rated DAO study exists"><span class="egm-flag-demo">!</span>Other fields offer evidence</span>' +
      '</div><div class="egm-scroll"><table class="egm-grid"></table></div>' +
      '<div class="egm-panel" tabindex="-1" aria-live="polite"><p class="egm-panel-hint">Select a cell to see the sources behind it.</p></div>';
    const table = root.querySelector("table"), summary = root.querySelector(".egm-summary"), panel = root.querySelector(".egm-panel");
    let current = null, selected = null;

    function render() {
      current = compute(data, opt);
      const filt = opt.noAdv || opt.empOnly;
      summary.textContent = `Showing ${current.nSources} of ${data.sources.length} sources.` +
        (filt ? " Gap types are recomputed for the sources shown; priority borders apply to the full map only." : " Select any cell for its sources.");
      let h = '<thead><tr><th class="egm-corner" scope="col">Use ↓ · Risk →</th>' +
        Object.entries(data.risks).map(([k, v]) => `<th scope="col" title="${esc(v.meaning)}"><span class="egm-code">${k}</span>${esc(v.name)}</th>`).join("") + "</tr></thead><tbody>";
      for (const [r, rv] of Object.entries(data.rows)) {
        if (r === "B1") h += `<tr class="egm-divider"><th colspan="9" scope="colgroup">DAOs and decentralized networks governing AI</th></tr>`;
        if (r === "A1") h += `<tr class="egm-divider"><th colspan="9" scope="colgroup">AI used in DAO governance</th></tr>`;
        h += `<tr><th scope="row" title="${esc(rv.meaning)}"><span class="egm-code">${r}</span>${esc(rv.name)}</th>`;
        for (const k of Object.keys(data.risks)) {
          const c = current.cells[r + k];
          const top = c.rank && c.rank <= 10;
          let extra = "";
          if (opt.layer === "indirect" && c.indirect.length) extra = `<span class="egm-layer">+${c.indirect.length} other field${c.indirect.length > 1 ? "s" : ""}</span>`;
          if (opt.layer === "std") extra = `<span class="egm-layer">${c.std === "partial" ? "ERC-8004 partial" : "No DAO standard"}</span>`;
          const label = `${r} ${rv.name} by ${k} ${data.risks[k].name}: ${c.n} sources, ${c.n_emp} empirical, ${data.gap_types[c.gap].label}${top ? ", top 10 priority gap" : ""}`;
          h += `<td class="gap-${c.gap}${top ? " egm-top" : ""}${selected === c.id ? " egm-sel" : ""}"><button type="button" class="egm-cell" data-cell="${c.id}" aria-label="${esc(label)}">` +
            `<span class="egm-n">${c.n}</span><span class="egm-t">${c.n ? c.n_emp + " tested" : "none"}</span>${extra}` +
            `${c.flag && !filt ? '<span class="egm-flag" aria-hidden="true">!</span>' : ""}</button></td>`;
        }
        h += "</tr>";
      }
      table.innerHTML = h + "</tbody>";
      table.querySelectorAll(".egm-cell").forEach((b) => b.addEventListener("click", () => show(b.dataset.cell)));
      if (selected) show(selected, true);
    }

    function srcLine(s) {
      const ev = s.ev + (s.emp ? ` (${s.app})` : "");
      const adv = s.adv !== "No" ? ` · advocacy flag: ${s.adv === "Check" ? "to check" : s.adv}` : "";
      return `<li><a href="${esc(s.url)}" target="_blank" rel="noopener"><strong>${s.id}</strong> ${esc(s.title)}</a>` +
        `<div class="egm-meta">${esc(s.author)} · ${esc(s.date)} · ${esc(ev)} · ${esc(s.dep)}${esc(adv)}</div></li>`;
    }

    function show(id, quiet) {
      selected = id;
      table.querySelectorAll("td").forEach((td) => td.classList.toggle("egm-sel", td.querySelector(`[data-cell="${id}"]`) !== null));
      const c = current.cells[id], rv = data.rows[c.row], kv = data.risks[c.risk], g = data.gap_types[c.gap];
      const rk = R[id];
      const list = c.sources.map((x) => S[x]).sort((a, b) => (b.emp - a.emp) || a.id.localeCompare(b.id));
      let h = `<h3 class="egm-panel-title">${c.row} ${esc(rv.name)} × ${c.risk} ${esc(kv.name)}</h3>` +
        `<p class="egm-panel-def"><strong>Use:</strong> ${esc(rv.meaning)}. <strong>Risk:</strong> ${esc(kv.meaning)}.</p>` +
        `<p><span class="egm-swatch gap-${c.gap}"></span> <strong>${esc(g.label)}</strong>: ${esc(g.meaning)}. ${c.n} source${c.n === 1 ? "" : "s"}, ${c.n_emp} empirical.</p>`;
      if (rk && !(opt.noAdv || opt.empOnly)) h += `<p><strong>Priority rank ${rk.rank} of ${data.ranking.length}</strong> (total ${rk.total} of 9: deployment ${LV[rk.prevalence]}, severity ${LV[rk.severity]}, evidence shortfall ${LV[rk.depth]}). <a href="../report/#annex-a-gap-ranking-rq3-rq5">How gaps are ranked</a></p>`;
      h += list.length ? `<h4>Sources (${list.length})</h4><ul class="egm-list">${list.map(srcLine).join("")}</ul>` : "<p>No source discusses this use and risk.</p>";
      if (c.indirect.length) h += `<h4>Evidence from other fields (hypotheses only)</h4><ul class="egm-list">` +
        c.indirect.map((x) => I[x]).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener"><strong>${s.id}</strong> ${esc(s.title)}</a><div class="egm-meta">${esc(s.direction)} · ${esc(s.indirectness)} · ${esc(s.hypothesis)}</div></li>`).join("") + "</ul>";
      h += `<p class="egm-meta">Standards: ${c.std === "partial" ? "the draft agent standard ERC-8004 gives partial coverage; general AI frameworks apply but are not written for DAOs." : "no DAO or agent standard addresses AI for this risk; general AI frameworks apply but are not written for DAOs."}</p>`;
      panel.innerHTML = h;
      if (!quiet) panel.focus({ preventScroll: false });
    }

    root.querySelectorAll("[data-o]").forEach((n) => n.addEventListener("change", () => {
      opt[n.dataset.o] = n.type === "checkbox" ? n.checked : n.value; render();
    }));
    root.querySelector(".egm-reset").addEventListener("click", () => {
      Object.assign(opt, { noAdv: false, empOnly: false, layer: "none" });
      root.querySelectorAll("[data-o]").forEach((n) => { if (n.type === "checkbox") n.checked = false; else n.value = "none"; });
      selected = null; panel.innerHTML = '<p class="egm-panel-hint">Select a cell to see the sources behind it.</p>'; render();
    });
    render();
    const hash = (location.hash.match(/cell=([AB]\dR\d)/) || [])[1];
    if (hash) show(hash, true);
  }

  const start = () => document.querySelectorAll("#egm").forEach(init);
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(start);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
