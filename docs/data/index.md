# Data

All data behind the map and the report are published as CSV files. They are generated from the coding sheet and checked by `scripts/build.py`, which recomputes every cell and the gap ranking and stops if they differ from the published files. Verbatim quotations from sources are not republished; follow each source's link to read it.

| File | Rows | What it contains |
|---|---|---|
| [sources.csv](files/sources.csv) | 53 | The 53 direct sources with their coding: type, author type, evidence type and quality rating, deployment status, advocacy flag, key claim, map rows and risk columns, and principle themes (P01–P22). |
| [indirect_sources.csv](files/indirect_sources.csv) | 10 | The 10 studies from comparable settings outside DAOs, with indirectness, direction, key finding and the hypothesis each suggests for DAOs. |
| [excluded_sources.csv](files/excluded_sources.csv) | 3 | Sources removed after screening, with the reason. |
| [gap_ranking.csv](files/gap_ranking.csv) | 40 | The 40 ranked gap cells with deployment, severity and depth scores (1 to 3) and the total. |
| [hypotheses_register.csv](files/hypotheses_register.csv) | 10 | Hypotheses for DAOs derived from the studies from other fields. |
| [standards_crosswalk.csv](files/standards_crosswalk.csv) | 10 | How each standard or framework covers each governance risk (Yes, Partly, No). |
| [standards_reference_set.csv](files/standards_reference_set.csv) | 8 | The standards and frameworks reviewed, with status, authors, purpose, scope and links. |
| [search_log.csv](files/search_log.csv) | 28 | Every search run, with date, phase, query and purpose. |
| [saturation_log.csv](files/saturation_log.csv) | 49 | The order in which sources were added, with the new principle themes and map cells each one added. This is the historical record, so it includes sources later excluded. |
| [agenda_leads.csv](files/agenda_leads.csv) | 7 | Leads for the research agenda. |
| [comparison_settings.csv](files/comparison_settings.csv) | 16 | The comparable settings outside DAOs approved for the indirect evidence tier. |

Also available: [map-data.json](../map/map-data.json), the computed map used by the site, and [report.json](../ask/files/report.json), the results report split into passages.

## Codebook

Column meanings, codes and rating rules are defined in the [research design and protocol](../protocol/index.md#7-codebook), Section 7.

## Licence

Data and text: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code: MIT. Each source remains under its own copyright.
