# Methods

A summary of the study design. The [research design and protocol](../protocol/index.md) is the authoritative version.

## Design

The study is a systematic evidence gap map adapted to a young field in which most writing is grey literature (forum posts, practitioner reports, preprints) rather than peer-reviewed research. It answers five research questions and one methods question:

| Code | Question | In plain words |
|---|---|---|
| RQ1 | How are AI systems being used, or proposed for use, in DAO governance? | Where is AI showing up in DAO decisions? |
| RQ2 | How are DAOs and other decentralized mechanisms being used, or proposed, to govern AI systems? | Can communities govern AI through DAOs? |
| RQ3 | What governance risks, failure modes and unresolved questions do practitioners and researchers name, and how strong is the evidence on each? | What could go wrong, and do we know? |
| RQ4 | What principles, norms or design rules have been proposed to address these governance risks, and by whom? | What rules have people proposed? |
| RQ5 | How do existing DAO standards, agent standards and general AI governance frameworks apply to these uses and governance risks, and where are the gaps? | Do existing standards cover this? |
| M1 | Is the sample large enough to answer each question? | Did we look at enough sources? |

## Unit of analysis and framework

The unit is a source. Each source is placed in every cell of the grid it discusses: eight uses of AI (rows A1 to A6 for AI in DAO governance, B1 and B2 for DAOs governing AI) by eight governance risks (columns R1 to R8). See [how to read the map](../map/how-to-read.md) for definitions.

## Sources and search

- **Eligibility:** publicly accessible sources from January 2023 or later that connect AI with DAO, onchain or decentralized governance and make a substantive contribution, by an identifiable author. Sources that could be read only in part were excluded and logged ([protocol Section 5](../protocol/index.md#5-eligibility-criteria)).
- **Search:** a seed list and structured web searches in four batches (33 sources), then two batches taken in the order search results appeared (20 sources), to test whether more sources changed the results. Every search is in the [search log](../data/files/search_log.csv).
- **Studies from other fields:** 10 studies from comparable settings (for example, AI advice to judges, collective input to AI models, controls on trading algorithms), chosen against pre-set comparability criteria. They suggest hypotheses only and never fill map cells.
- **Standards:** 8 DAO standards, agent standards and AI frameworks were read and compared against the eight risks.

## Coding

Each source is coded for: uses and risks; source type and author type; evidence type (empirical, design proposal, synthesis, opinion, deployment report); quality rating for empirical studies (Low, Medium or High); deployment status of the AI it describes; an advocacy flag where the author has an interest in the claim; and the principle themes it proposes (P01 to P22). The full codebook is in [protocol Section 7](../protocol/index.md#7-codebook).

## Gap types and ranking

| Gap type | Rule |
|---|---|
| No gap | Three or more sources, including at least one empirical study rated Medium |
| Thin | Only one or two sources, though one is a Medium-rated study |
| Weak | Empirical studies exist, but all are rated Low |
| Evidence gap | Discussed, but no empirical study at all |
| Discourse gap | No source discusses this use and risk |

Every gap cell is scored 1 to 3 on deployment prevalence, risk severity and depth of the gap, for a total of 3 to 9. Ties are broken by the flag for evidence from other fields, then by standards coverage. The rules and the full ranking are in [Annex A of the results report](../report/index.md#annex-a-gap-ranking-rq3-rq5). The site's build script recomputes every cell and the ranking from the data and stops if they differ from the published ranking.

## Is the sample sufficient?

Three saturation tests were fixed in advance: no new principle theme in a run of new sources, no new map cell, and a stable ranking of the top gaps. All three were met: the last 14 sources added no new theme, coverage stayed at 61 of 64 cells, and adding the final batch did not change the top ten gaps. The sample is sufficient for mapping gaps, not for estimating how common AI use is across DAOs. See [Section 4.6 of the report](../report/index.md#46-is-the-sample-sufficient-m1).

## Roles and the use of AI

| Role | Who |
|---|---|
| Principal Researcher, sole human reviewer and approver | Michael Cooper, Metagov |
| Research agent | A large language model (LLM) research agent, used for search, screening support, reading, drafting codes and drafting text |

The research agent worked under the Principal Researcher's direction. It did not approve any gate. The Principal Researcher checked a sample of coded sources against the originals and every source cited in a public output, and re-coded five sources without reference to the theme list to check whether AI-drafted themes had made saturation look earlier than it was; the codes agreed and no new themes were found. Following the 2025 joint position statement on AI in evidence synthesis by Cochrane, the Campbell Collaboration, JBI and the Collaboration for Environmental Evidence, the protocol reports the tools used, the purpose of each use, how outputs were checked and the limits of AI assistance ([protocol Section 15](../protocol/index.md#15-risks-and-limitations)).

## Limits

The main limits are a weak evidence base (no study rated High), a search limited to English-language, web-indexed sources, a high share of advocacy-flagged sources, AI-assisted coding with one human reviewer, and coarse severity scores. All nine limits are set out in [Section 5 of the report](../report/index.md#5-limitations-all-rqs).
