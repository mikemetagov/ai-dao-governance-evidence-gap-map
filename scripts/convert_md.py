"""Convert the working Markdown of the protocol and results report (written for pandoc/Word)
into site pages. Usage: python scripts/convert_md.py <protocol.md> <report.md>"""
import re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def convert(src, intro):
    t = Path(src).read_text(encoding="utf-8")
    m = re.match(r"^---\ntitle: \"(.+?)\"\nsubtitle: \"(.+?)\"\n---\n", t)
    title, sub = m.group(1), m.group(2)
    t = t[m.end():]
    # pandoc custom-style boxes become admonitions
    def box(mm):
        body = mm.group(1).strip()
        return '!!! note "Use and limits of AI in this study"\n' + "\n".join("    " + l if l else "" for l in body.split("\n")) + "\n"
    t = re.sub(r"::: \{custom-style=\"AI Box\"\}\n(.*?)\n:::\n", box, t, flags=re.S)
    # demote headings one level so the page has one H1
    t = re.sub(r"^(#{1,5}) ", lambda h: "#" + h.group(1) + " ", t, flags=re.M)
    return f"# {title}: {sub}\n\n{intro}" + t if "Results" in title else f"# {title}\n\n**{sub}**\n\n{intro}" + t

proto = convert(sys.argv[1], "Download: [PDF](files/Research-Design-and-Protocol_v0.10.pdf) · [Word](files/Research-Design-and-Protocol_v0.10.docx)\n\n")
(ROOT / "docs/protocol/index.md").write_text(proto, encoding="utf-8")

rep = convert(sys.argv[2], "Download: [PDF](files/Results-Report_v0.3.pdf) · [Word](files/Results-Report_v0.3.docx) · Ask a question about this report with [Ask the Report](../ask/report.md).\n\n")
rep = rep.replace("# AI and DAO Governance Evidence Gap Map: Results Report: Version 0.3, December 2026", "# Results Report\n\n**AI and DAO Governance Evidence Gap Map. Version 0.3, December 2026**")
U = "https://mikemetagov.github.io/ai-dao-governance-evidence-gap-map/"
rep = rep.replace(" **Website:** [interactive map, Ask the Map and Ask the Report](" + U + ").", "")
for a, b in [(U + "protocol/", "../protocol/index.md"), (U + "data/files/", "../data/files/"), (U + "data/", "../data/index.md")]:
    rep = rep.replace(a, b)
rep = rep.replace("https://docs.google.com/document/d/1Nvh-q1QgCHcNh-JuzJKqj-e8V6iN_mOYyV_GBoi9Cj4/edit", "../protocol/index.md")
rep = rep.replace("[Source inventory and coding sheet](https://docs.google.com/spreadsheets/d/1VIRhc9GHsfp8VMI87thWtdssxA3D2ERqqrzha6x7HHQ/edit)", "[Source inventory and coding data](../data/index.md)")
rep = rep.replace("refer to rows in that sheet", "refer to rows in those files")
rep = rep.replace("in the 'Gap ranking' tab of the inventory sheet", "in the [gap ranking file](../data/files/gap_ranking.csv)")
rep = rep.replace("are in the 'Standards crosswalk' and 'Standards reference set' tabs of the inventory sheet", "are in the [standards crosswalk](../data/files/standards_crosswalk.csv) and [standards reference set](../data/files/standards_reference_set.csv) files")
rep = rep.replace("](fig/egm_grid_v03.png)", "](../assets/img/egm-grid.png)")
rep = rep.replace("version 0.10.", "version 0.10.").replace("**Design:** [Research Design and Protocol](../protocol/index.md), version 0.10.", "**Design:** [Research Design and Protocol](../protocol/index.md), version 0.10. See the [interactive map](../map/index.md) and [how to read it](../map/how-to-read.md).")
assert "docs.google" not in rep, "private link left in report"
(ROOT / "docs/report/index.md").write_text(rep, encoding="utf-8")
print("converted")
