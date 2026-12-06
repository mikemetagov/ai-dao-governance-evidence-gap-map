"""Build the site data from the published CSV files.

Reads data/*.csv, checks them, computes the map cells, gap types and gap ranking with the
rules in protocol Section 9.2, and writes:
  docs/map/map-data.json         data for the interactive map and Ask the Map
  docs/ask/files/report.json     report passages for Ask the Report
  docs/data/files/*.csv          download copies of the data files
The ranking computed here must match data/gap_ranking.csv; the build fails if it does not.
"""
import csv, json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
DOCS = ROOT / "docs"

ROWS = {
    "A1": ("Voting and delegation", "AI agents that vote, or advise on votes, for token holders"),
    "A2": ("Drafting and summarizing", "AI that writes or summarizes proposals and forum discussions"),
    "A3": ("Deliberation", "AI that runs or analyzes community discussions to find agreement"),
    "A4": ("Grants and funding", "AI that reviews, scores or allocates grant funding"),
    "A5": ("Treasury and execution", "AI that moves funds or executes approved decisions"),
    "A6": ("Disputes", "AI that acts as or advises a juror or arbitrator"),
    "B1": ("Collective governance of AI", "Communities voting on how an AI model or dataset behaves"),
    "B2": ("Decentralized AI networks and agents", "Rules for open networks of AI agents and the models they run"),
}
RISKS = {
    "R1": ("Accountability", "No one can be held responsible for an AI-driven decision"),
    "R2": ("Opacity", "People cannot see why the AI decided as it did"),
    "R3": ("Security and manipulation", "The AI is tricked or attacked, for example by hidden instructions in a proposal"),
    "R4": ("Capture", "A few people or AI providers gain control of decisions"),
    "R5": ("Legitimacy", "Members do not accept AI-driven decisions as rightful"),
    "R6": ("Loss of oversight", "Humans can no longer review or stop the AI"),
    "R7": ("Privacy", "Personal or sensitive data is exposed"),
    "R8": ("Decision quality", "Decisions get worse, or no one can tell whether they got better"),
}
THEMES = {
    "P01": "Human final authority, review and override",
    "P02": "Transparency and explainability of reasoning, inputs and data",
    "P03": "Audit trails, onchain records and decision provenance",
    "P04": "Separation of recommendation, review and execution duties",
    "P05": "Treating untrusted inputs as data, not instructions",
    "P06": "Execution limits: spend caps, allowlists, time locks and low-balance wallets",
    "P07": "Staged autonomy: start small, test, then expand",
    "P08": "Plurality of models and providers; no single enshrined model",
    "P09": "Open source, open data and forkability",
    "P10": "Credible neutrality and simple, stable mechanisms",
    "P11": "User control and consent: preferences, revocation and override of one's own delegate",
    "P12": "Privacy protection and data minimization",
    "P13": "Risk-proportionate oversight and escalation under uncertainty",
    "P14": "Inclusive participation, legitimacy and contestability",
    "P15": "Clear allocation of roles, attribution and accountability",
    "P16": "Evaluation, validation and spot-checking of AI outputs",
    "P17": "Economic security: staking, slashing and reputation",
    "P18": "Diversity of agents and operators to avoid correlated behavior",
    "P19": "Contributor compensation, reciprocity and sustainability",
    "P20": "Honest evidence claims: stating what evidence does and does not support",
    "P21": "Model and version change control: pinning, testing and disclosing changes to the model behind a decision",
    "P22": "Caps on AI share of governance power: limiting the voting power or influence that AI agents can hold in total or as a bloc",
}
GAP_LABEL = {
    "none": "No gap", "thin": "Thin", "weak": "Weak", "evidence": "Evidence gap", "discourse": "Discourse gap",
}
GAP_MEANING = {
    "none": "Three or more sources, including at least one empirical study rated Medium",
    "thin": "Only one or two sources, though one is a Medium-rated study",
    "weak": "Empirical studies exist, but all are rated Low",
    "evidence": "Discussed, but no empirical study at all",
    "discourse": "No source discusses this use and risk",
}
# Protocol Section 9.2 scoring rules
BINDING = {"A1", "A4", "A5", "A6", "B2"}
HIGH_HARM = {"R1", "R3", "R4", "R6", "R8"}
# Standards layer: ERC-8004 (the only DAO or agent standard that mentions AI) applies to rows where
# agents act (B2; also A1 and A5) and gives partial coverage where its crosswalk value is Partly.
AGENT_STD_ROWS = {"A1", "A5", "B2"}


def read(name):
    with open(DATA / name, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def split(x):
    return [t.strip() for t in re.split("[;,]", x or "") if t.strip()]


def actor(a):
    a = a.lower()
    for k, g in [("security", "Security firm"), ("law firm", "Law firm"), ("media", "Media"), ("vendor", "Vendor or builder"),
                 ("foundation", "Foundation"), ("protocol", "Protocol or DAO team"), ("dao community", "DAO community or practitioner"),
                 ("practitioner", "DAO community or practitioner"), ("community", "DAO community or practitioner"),
                 ("commentator", "Individual commentator"), ("academic", "Academic researcher"), ("researcher", "Academic researcher")]:
        if k in a:
            return g
    return a


def evidence(s):
    for k in ["Empirical", "Design proposal", "Opinion", "Synthesis", "Deployment report"]:
        if s.startswith(k):
            return k
    return s


def deployment(s):
    # Coded AI deployment status only (protocol Section 9.2): read the start of the field.
    s = s.lower()
    for k, g in [("research deployment", "Research deployment"), ("beta", "Beta"), ("pilot", "Pilot"), ("live", "Live"), ("concept", "Concept")]:
        if s.startswith(k):
            return g
    return "Not tied to a deployment"


def fail(msg):
    print("BUILD CHECK FAILED:", msg)
    sys.exit(1)


def main():
    src = []
    for r in read("sources.csv"):
        emp = r["Evidence status"].startswith("Empirical")
        app = r["Empirical appraisal (empirical sources only)"].split(" ")[0] if emp else ""
        app = {"Moderate": "Medium"}.get(app, app)
        adv = r["Advocacy flag"]
        adv = "Yes" if adv.startswith("Yes") else "Partly" if adv.startswith("Partly") else "Check" if adv.startswith("Check") else "No"
        s = dict(id=r["ID"], batch=r["Batch"], title=r["Title"], author=r["Author / organization"], date=r["Date (as stated)"],
                 url=r["URL"].strip(), type=r["Source type"], strand=r["Strand"], actor=actor(r["Actor type"]),
                 ev=evidence(r["Evidence status"]), dep=deployment(r["Deployment status (as stated)"]),
                 dep_text=r["Deployment status (as stated)"], adv=adv, claim=r["Key claim (source)"],
                 rows=split(r["EGM rows (A1–B2)"]), risks=split(r["EGM risk columns (R1–R8)"]), emp=emp, app=app,
                 themes=[t[:3] for t in split(r["Principle themes (P01–P22)"])])
        for x in s["rows"]:
            if x not in ROWS: fail(f"{s['id']} has unknown row {x}")
        for x in s["risks"]:
            if x not in RISKS: fail(f"{s['id']} has unknown risk {x}")
        for x in s["themes"]:
            if x not in THEMES: fail(f"{s['id']} has unknown theme {x}")
        if emp and app not in ("Low", "Medium", "High"): fail(f"{s['id']} is empirical with no appraisal")
        src.append(s)
    if len(src) != 53: fail(f"expected 53 direct sources, found {len(src)}")
    if len({s['id'] for s in src}) != len(src): fail("duplicate source IDs")

    ind = []
    for r in read("indirect_sources.csv"):
        ind.append(dict(id=r["ID"], title=r["Title"], author=r["Author/org"], date=r["Date"], url=r["URL"].strip(),
                        rows=split(r["Map rows"]), risks=split(r["Risk columns"]), indirectness=r["Indirectness (Close/Moderate/Distant)"],
                        direction=r["Direction (supports/challenges/mixed)"], finding=r["Key finding"], hypothesis=r["Derived hypothesis for DAOs"],
                        mechanism=r["Mechanism tested"]))
    if len(ind) != 10: fail(f"expected 10 indirect sources, found {len(ind)}")

    xw = {r["Standard"]: r for r in read("standards_crosswalk.csv") if r["Standard"].startswith("STD-")}
    erc = xw["STD-ERC8004"]
    risk_col = {k: [c for c in erc if c.startswith(k + " ")][0] for k in RISKS}

    deployed_by_row = {a: [s["id"] for s in src if a in s["rows"] and s["dep"] in ("Live", "Pilot", "Beta", "Research deployment")] for a in ROWS}
    cells = []
    for a in ROWS:
        for k in RISKS:
            d = [s for s in src if a in s["rows"] and k in s["risks"]]
            e = [s for s in d if s["emp"]]
            i = [s for s in ind if a in s["rows"] and k in s["risks"]]
            best = max([{"Low": 1, "Medium": 2, "High": 3}.get(s["app"], 0) for s in e], default=0)
            g = "discourse" if not d else "evidence" if not e else "weak" if best <= 1 else "thin" if len(d) <= 2 else "none"
            medplus = [s for s in e if s["app"] in ("Medium", "High")]
            flag = bool(i) and not medplus
            std_partial = a in AGENT_STD_ROWS and erc[risk_col[k]].startswith(("Partly", "Yes"))
            cells.append(dict(id=a + k, row=a, risk=k, n=len(d), n_emp=len(e), n_med=len(medplus),
                              n_adv=sum(1 for s in d if s["adv"] in ("Yes", "Partly")), gap=g, flag=flag,
                              std="partial" if std_partial else "gap", sources=[s["id"] for s in d],
                              empirical=[s["id"] for s in e], indirect=[s["id"] for s in i]))

    S = {"H": 3, "M": 2, "L": 1}
    ranking = []
    for c in cells:
        if c["gap"] == "none":
            continue
        n = len(deployed_by_row[c["row"]])
        p = "H" if n >= 4 else "M" if n >= 2 else "L"
        b, h = c["row"] in BINDING, c["risk"] in HIGH_HARM
        sev = "H" if b and h else "L" if not b and not h else "M"
        dp = "H" if c["n"] == 0 or c["n_emp"] == 0 else "M" if c["n_med"] == 0 else "L"
        ranking.append(dict(cell=c["id"], gap=c["gap"], prevalence=p, severity=sev, depth=dp, total=S[p] + S[sev] + S[dp],
                            flag=c["flag"], std=c["std"]))
    ranking.sort(key=lambda o: (-o["total"], not o["flag"], o["std"] != "gap", o["cell"]))
    for j, o in enumerate(ranking, 1):
        o["rank"] = j
    rank_of = {o["cell"]: o for o in ranking}
    for c in cells:
        c["rank"] = rank_of[c["id"]]["rank"] if c["id"] in rank_of else None

    published = read("gap_ranking.csv")
    if [(r["cell"], int(r["total"])) for r in published] != [(o["cell"], o["total"]) for o in ranking]:
        fail("computed gap ranking does not match data/gap_ranking.csv")

    standards = []
    for sid, r in xw.items():
        standards.append(dict(id=sid, type=r["Type"], mentions_ai=r["Mentions AI or agents?"],
                              values={k: r[risk_col[k]].split(" (")[0].split(":")[0] for k in RISKS}, rows=r["Main relevance to map rows"], note=r["Note"]))

    out = dict(version="0.3", date="2026-12-06", rows={k: dict(name=v[0], meaning=v[1]) for k, v in ROWS.items()},
               risks={k: dict(name=v[0], meaning=v[1]) for k, v in RISKS.items()}, themes=THEMES,
               gap_types={k: dict(label=GAP_LABEL[k], meaning=GAP_MEANING[k]) for k in GAP_LABEL},
               deployed_by_row=deployed_by_row, sources=src, indirect=ind, cells=cells, ranking=ranking, standards=standards)
    (DOCS / "map").mkdir(parents=True, exist_ok=True)
    (DOCS / "map" / "map-data.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")

    # Report passages for Ask the Report: one passage per paragraph, list item or table row,
    # labelled with its section, the research questions in the heading tag and a link anchor.
    text = (DOCS / "report" / "index.md").read_text(encoding="utf-8")
    chunks, h1, h2, h3, h4, tags = [], "", "", "", "", []
    def slug(s):
        s = s.strip().lower()
        s = re.sub(r"[^\w\s-]", "", s)
        return re.sub(r"[\s]+", "-", s).strip("-")
    anchor = ""
    for line in text.split("\n"):
        m = re.match(r"^(#{1,4}) (.+)$", line)
        if m:
            lvl, title = len(m.group(1)), m.group(2)
            t = re.findall(r"\[((?:RQ\d|M1|All RQs|agenda)[^\]]*)\]", title)
            if lvl == 4:
                h4 = title
                continue
            h4 = ""
            if lvl == 1: h1, h2, h3 = title, "", ""
            elif lvl == 2: h2, h3 = title, ""
            else: h3 = title
            if t: tags = [x.strip() for x in re.split(",", t[0])]
            elif lvl <= 2: tags = []
            anchor = slug(title)
            continue
        s = line.strip()
        if not s or s.startswith(("---", "title:", "subtitle:", "![", "|---")):
            continue
        s = re.sub(r"^(\d+\.|-)\s+", "", s)
        heading = " > ".join(re.sub(r"\s*\[[^\]]*\]$", "", x) for x in (h2, h3, h4) if x)
        chunks.append(dict(id=len(chunks) + 1, section=heading, tags=tags, anchor=anchor, text=s))
    (DOCS / "ask" / "files").mkdir(parents=True, exist_ok=True)
    (DOCS / "ask" / "files" / "report.json").write_text(json.dumps(chunks, ensure_ascii=False, indent=1), encoding="utf-8")

    dl = DOCS / "data" / "files"
    dl.mkdir(parents=True, exist_ok=True)
    for f in DATA.glob("*.csv"):
        shutil.copy(f, dl / f.name)
    print(f"OK: {len(src)} sources, {len(ind)} indirect, {sum(1 for c in cells if c['n'])} of 64 cells covered, "
          f"{len(ranking)} ranked gaps, {len(chunks)} report passages")


if __name__ == "__main__":
    main()
