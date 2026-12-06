# AI and DAO Governance Evidence Gap Map

An evidence gap map of how artificial intelligence is used in the governance of decentralized autonomous organizations (DAOs), and how DAOs and decentralized networks govern AI. Eight uses of AI are set against eight governance risks; each of the 64 cells shows how much has been written and how much has been tested. The map is maintained by Metagov.

The site includes:

- an interactive map with filters for advocacy-flagged sources and empirical studies, and layers for evidence from other fields and standards coverage;
- a guide on how to read the map;
- **Ask the Map** and **Ask the Report**, which answer plain-language questions from the published data and report, with an optional own-key AI mode whose answers are checked against the records;
- the results report (v0.3), the research design and protocol (v0.10) and all data as CSV files.

## Repository layout

| Path | Contents |
|---|---|
| `data/` | Published CSV data: sources, studies from other fields, exclusions, gap ranking, standards crosswalk, search and saturation logs |
| `scripts/build.py` | Checks the data, recomputes every cell and the gap ranking (it stops if they differ from `data/gap_ranking.csv`), and writes `docs/map/map-data.json` and `docs/ask/files/report.json` |
| `scripts/convert_md.py` | Converts the working Markdown of the protocol and report into site pages |
| `docs/` | Site pages, styles and scripts (`assets/js/egm.js` for the map, `assets/js/ask.js` for Ask) |
| `tests/ask_tests.mjs` | Tests for Ask the Map, Ask the Report and the own-key answer checks |

## Build locally

```bash
pip install -r requirements.txt
python scripts/build.py
node tests/ask_tests.mjs
zensical build --clean   # output in site/
```

## Publishing

The workflow in `.github/workflows/site.yml` checks the data, runs the tests and builds the site on every push and pull request. Deployment to GitHub Pages runs only when the repository is public and Pages is enabled with GitHub Actions as the source.

## Licence and citation

Text and data: [CC BY 4.0](LICENSE). Code: [MIT](LICENSE-CODE). Each source remains under its own copyright; verbatim quotations are not republished. Please cite using [CITATION.cff](CITATION.cff):

Cooper, M. (2026). *AI and DAO Governance Evidence Gap Map*, version 0.3. Metagov.
