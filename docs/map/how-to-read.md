# How to read the map

An evidence gap map is a table that shows where research exists on a topic and where it is missing. It does not say what works. It says how much has been written and tested, so that researchers, funders and standard-setters can see where evidence is strong enough to rely on and where it is not.

## Rows: eight uses of AI

The top six rows (A1 to A6) are ways AI is used **in** DAO governance. The bottom two (B1 and B2) are ways DAOs and decentralized networks **govern AI**.

| Row | Use | What it means |
|---|---|---|
| A1 | Voting and delegation | AI agents that vote, or advise on votes, for token holders |
| A2 | Drafting and summarizing | AI that writes or summarizes proposals and forum discussions |
| A3 | Deliberation | AI that runs or analyzes community discussions to find agreement |
| A4 | Grants and funding | AI that reviews, scores or allocates grant funding |
| A5 | Treasury and execution | AI that moves funds or executes approved decisions |
| A6 | Disputes | AI that acts as or advises a juror or arbitrator |
| B1 | Collective governance of AI | Communities voting on how an AI model or dataset behaves |
| B2 | Decentralized AI networks and agents | Rules for open networks of AI agents and the models they run |

## Columns: eight governance risks

| Column | Risk | What can go wrong |
|---|---|---|
| R1 | Accountability | No one can be held responsible for an AI-driven decision |
| R2 | Opacity | People cannot see why the AI decided as it did |
| R3 | Security and manipulation | The AI is tricked or attacked, for example by hidden instructions in a proposal |
| R4 | Capture | A few people or AI providers gain control of decisions |
| R5 | Legitimacy | Members do not accept AI-driven decisions as rightful |
| R6 | Loss of oversight | Humans can no longer review or stop the AI |
| R7 | Privacy | Personal or sensitive data is exposed |
| R8 | Decision quality | Decisions get worse, or no one can tell whether they got better |

## Inside each cell

- **The large number** counts the sources that discuss that use and risk. Most sources appear in several cells, so the cells add up to more than 53.
- **"N tested"** counts how many of those sources are empirical studies: they report data, an experiment or a measured outcome.
- **The colour** shows the gap type:

<div class="egm-key" markdown>

| Colour | Gap type | Meaning |
|---|---|---|
| <span class="egm-swatch gap-none"></span> Green | No gap | Three or more sources, including at least one empirical study rated Medium |
| <span class="egm-swatch gap-thin"></span> Pale yellow | Thin | Only one or two sources, though one is a Medium-rated study |
| <span class="egm-swatch gap-weak"></span> Orange | Weak | Empirical studies exist, but all are rated Low |
| <span class="egm-swatch gap-evidence"></span> Red | Evidence gap | Discussed, but no empirical study at all |
| <span class="egm-swatch gap-discourse"></span> Grey | Discourse gap | No source discusses this use and risk |

</div>

- **A dark border** marks the ten highest-priority gaps. Gaps are ranked on three scores of 1 to 3: how widely the use is deployed, how severe the risk is and how little evidence exists.
- **An exclamation mark (!)** means studies from other fields, such as courts or grant review, bear on the cell, but no Medium-rated DAO study exists. Those studies suggest hypotheses to test; they do not fill the gap.

## Options above the map

- **Leave out advocacy-flagged sources** removes sources written fully or partly to promote a tool (28 of 53). Counts and colours are recomputed, so you can see which cells rest on independent sources.
- **Empirical studies only** removes design proposals, reviews and opinion pieces.
- **Extra layer** adds the count of studies from other fields, or shows where the draft agent standard ERC-8004 gives partial coverage.

Priority borders and exclamation marks apply to the full map only, so they are hidden while a filter is on.

## Two worked examples

- **A1 × R8, voting and decision quality (green, 16 sources, 7 tested).** Sixteen sources discuss whether AI voting leads to good decisions, and seven test it, two with Medium quality. This looks well covered, but most tests measure whether AI agrees with how humans voted in the past, which is not the same as better decisions. Green means "studied", not "settled".
- **A4 × R1, grants and accountability (red, 1 source, 0 tested, top-10 border).** Only one source discusses who is responsible when AI helps decide who gets a grant, and no study tests it, although several grant programmes already use AI. This combination of real use, high stakes and no evidence is what puts it at the top of the priority list.

## What the map cannot show

- It counts what has been written, not what is happening in all DAOs. An empty cell may reflect where people write rather than where AI is used.
- A cell with many sources is not necessarily a cell with a problem; sources discuss risks to argue that they are handled as well as to warn about them.
- Quality ratings apply to empirical studies only and are brief judgements by one researcher, checked on a sample.
- The search covered English-language, web-indexed sources up to December 2026.

The full list of limits is in [Section 5 of the results report](../report/index.md#5-limitations-all-rqs).
