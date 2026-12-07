# AI and DAO Governance Evidence Gap Map

**Research Design and Protocol**

Download: [PDF](files/Research-Design-and-Protocol_v0.10.pdf) · [Word](files/Research-Design-and-Protocol_v0.10.docx)


**From:** Michael Cooper, Principal Researcher and Research Director, Metagov (mike@metagov.org)

**Version:** 0.10. December 2026. This version adds a 22nd principle theme (P22), clarifies what counts as full text (Section 5.2), sets out how the sufficiency of the final sample is judged (Section 6.5) and records the closing of the sample at 53 direct sources (Annex C). Version 0.9 excluded sources that can be read only in part, fixes the saturation tests in advance and adds an untargeted sample-expansion and stopping rule (Sections 5.2, 6.5, 9.5 and 10), and adds a guide on how to read the map (Section 12.1). Version 0.8 added a results report as a deliverable (Section 12.3), with an Ask the Report function alongside Ask the Map and a how-to-use guide (Section 13). Version 0.7 recorded the Principal Researcher's decisions at gates G2 (batch 4), G3a and G3b: a 21st principle theme (P21), the approved comparison settings, the coded indirect evidence tier, licensing, repository release and the human re-check. Version 0.6 added a separate tier of indirect evidence from comparable settings outside DAOs (Section 6.6), with comparability criteria, an indirectness rating, a hypotheses register and a separate map layer. Version 0.5 set out the public research design: the evidence gap map framework, governance-risk columns, saturation assessment and public outputs.

**Status and access:** This protocol is public. The source inventory, coding sheet, standards reference set and search log are published with the map. Working drafts are held in a permission-restricted Google Drive until each gate is passed.

!!! note "Use and limits of AI in this study"
    **Statement on AI use.** This research uses a large language model (LLM) research agent for search, screening support, extraction, drafting and analysis support. One human researcher (Michael Cooper) is accountable for every judgement and approves each gate. Following the 2025 joint position statement on AI in evidence synthesis by Cochrane, the Campbell Collaboration, JBI and the Collaboration for Environmental Evidence,[^flemyng] the project reports the tools used, the purpose of each use, how outputs were checked, and the limitations of AI assistance (Section 15).

## 1. Summary

The AI and DAO Governance Evidence Gap Map shows how artificial intelligence (AI) is being used, or proposed for use, in the governance of decentralized autonomous organizations (DAOs), and how DAOs and other decentralized mechanisms are being used to govern AI. It records which governance risks practitioners and researchers name, which principles they propose, how strong the evidence is, and how far existing standards address each risk. Its purpose is to inform an agenda for principles and standards to guide the use of AI in decentralized governance.

The design follows the evidence and gap map (EGM) conventions of the Campbell Collaboration and 3ie,[^white][^snil16] adapted for a young field whose literature is mostly grey: blogs, governance forum posts, protocol documentation and preprints. It is a rapid, purposive map, not a systematic map, and it says so in every output.

Key design features:

- **Unit of analysis:** the source, meaning one document (an essay, forum post, paper, report or specification). A source can appear in several cells of the map.
- **Sample:** up to 35 coded sources published from January 2023, selected purposively from a logged candidate list (30 core sources and up to 5 from adjacent fields), plus untargeted expansion batches drawn to test saturation (Section 6.5). The final sample is 53 direct sources. A separate reference set of 7 to 9 standards and frameworks, including ERC-8004, sits outside the cap.
- **Framework:** a matrix of eight uses (six uses of AI in DAO governance and two forms of decentralized governance of AI) by eight governance risks.
- **Evidence:** every source is coded for evidence status (empirical, design proposal, opinion or synthesis) and an advocacy flag. Empirical sources receive an appraisal of High, Medium or Low.
- **Indirect evidence:** a separate tier of up to 10 sources from comparable settings outside DAOs (for example proxy advisors in shareholder voting, or AI in courts) is selected by decision function, rated for indirectness, and shown as its own map layer. It is never added to the direct counts.
- **Adequacy:** a saturation assessment with a pre-specified stopping criterion tests whether the sample is large enough for each research question. Thin cells are tested with targeted gap-check searches before they are reported as gaps.
- **Oversight:** six approval gates (G0 to G5), all approved by the Principal Researcher.
- **Outputs:** a public GitHub repository and website housing the map, the protocol, the data and a results report that answers the research questions, with separate Ask the Map and Ask the Report functions; and a Substack series of two articles, with an optional third, drawn largely from the results report.

## 2. Purpose, questions and scope

### 2.1 Purpose and intended use

AI agents are already drafting proposals, summarizing forums, casting delegated votes and evaluating grants in DAOs. Decentralized mechanisms are also being proposed to govern AI models, data and agent networks. Practice is moving faster than evidence or standards. The map is intended to help four audiences decide where to act:

1. protocol designers and DAO operators deciding what safeguards to adopt;
2. researchers deciding what to study;
3. standards bodies deciding what to specify; and
4. funders and ecosystem grant programs deciding what to fund.

### 2.2 Research questions

| # | Question | How the design answers it |
|---|---|---|
| RQ1 | How are AI systems being used, or proposed for use, in DAO governance? | Use-case coding to map rows A1 to A6, with deployment status |
| RQ2 | How are DAOs and other decentralized mechanisms being used, or proposed, to govern AI systems? | Use-case coding to map rows B1 and B2 |
| RQ3 | What governance risks, failure modes and unresolved questions do practitioners and researchers name, and how strong is the evidence on each? | Risk coding to map columns R1 to R8, evidence status, appraisal of empirical sources and open-question coding; indirect evidence layer and hypotheses register (Section 6.6) |
| RQ4 | What principles, norms or design rules have been proposed to address these governance risks, and by whom? | Principle theme coding (P01 to P22) linked to risks and actor types |
| RQ5 | How do existing DAO standards, agent standards and general AI governance frameworks apply to these uses and governance risks, and where are the gaps? | Standards crosswalk (Section 8) and the standards-gap layer of the map |
| M1 | Is the sample large enough to answer each question? | Saturation assessment (Section 6.5) and gap-check searches |

### 2.3 Scope

| Dimension | Decision |
|---|---|
| Relationship | Both directions. AI inside DAO governance is the core strand (Strand A). Decentralized governance of AI is secondary (Strand B). Sources addressing both are coded as cross-cutting. |
| Time window | January 2023 to the close of collection. Earlier work is cited as background only. |
| Volume | Up to 35 direct sources: 30 core and up to 5 adjacent-field sources. Up to 10 indirect sources from comparable settings form a separate tier (Section 6.6). The standards reference set is separate. |
| Language | English. |
| Framing | Metagov research. Metagov-affiliated sources are included and flagged so that readers can see the map without them (Section 9.5). |

## 3. Standards and how they are adapted

### 3.1 Standards being pursued

- Campbell guidance for producing evidence and gap maps, for framework design, coding and reporting.[^white]
- 3ie evidence gap map methods, for the intervention-by-outcome framework and the gap typology.[^snil16][^snil17]
- ROSES reporting standards for systematic maps, for transparent reporting of search and selection.[^roses]
- Cochrane rapid review methods guidance, as the reference for justified and disclosed shortcuts.[^garritty]
- Purposive sampling in qualitative evidence synthesis, for sampling from a larger eligible pool.[^ames]
- Operational definitions of data saturation and stopping criteria.[^francis]
- The 2025 joint position statement on AI use in evidence synthesis.[^flemyng]

### 3.2 Adapting to a young, grey literature

1. **Grade what exists rather than exclude it.** Most sources are design proposals or opinion. Evidence status is coded rather than used as an inclusion filter, so thin evidence becomes visible as a gap rather than disappearing.
2. **Separate evidence status from interest.** Sources by parties with a commercial, token or programmatic interest are kept and flagged as advocacy. Their claims are reported but are not treated as independent evidence.
3. **Report empty cells honestly.** An empty cell means "not found in this sample" unless a gap-check search has been run, in which case it is reported as "not found after targeted search".
4. **Sample purposively and test adequacy.** The map does not try to be exhaustive. It samples for relevance, influence, deployment evidence and actor diversity, then tests saturation (Section 6.5).
5. **Treat standards as a separate layer.** Standards and frameworks are read against the governance risks rather than coded as sources, so that the map shows both what the field says and what is formally specified.
6. **Record deployment claims as stated.** Deployment status is recorded as the source reports it and is not audited.

## 4. Design overview

### 4.1 Unit of analysis

The unit of analysis is the source. One source may address several uses and several governance risks, and is placed in every relevant cell. Cell counts are therefore counts of source–cell placements, not of independent studies. Duplicate versions of the same work, such as a thread summarizing a blog post, are linked and coded once, from the fuller version.

### 4.2 Conceptual framework

The map crosses eight uses (rows) with eight governance risks (columns).

| Code | Row: use |
|---|---|
| A1 | Agent voting and delegation |
| A2 | Proposal drafting, summarization and information |
| A3 | Deliberation and sensemaking |
| A4 | Grant and capital allocation and evaluation |
| A5 | Treasury, operations and execution |
| A6 | Dispute resolution and adjudication |
| B1 | Collective or DAO governance of AI models and data |
| B2 | Governance of decentralized AI networks and agents, including agent standards |

| Code | Column: governance risk |
|---|---|
| R1 | Accountability gaps: who answers for an AI-influenced decision |
| R2 | Opacity: failures of transparency and auditability |
| R3 | Security and manipulation: prompt injection, sybil attacks and gaming |
| R4 | Capture and concentration of power |
| R5 | Legitimacy, participation and consent deficits |
| R6 | Loss of human oversight or unbounded agent authority |
| R7 | Privacy and data-rights harms |
| R8 | Poor decision quality: bias, unreliability and misalignment |

Each cell shows the number of direct sources by evidence status, with advocacy-flagged sources marked. Two further layers can be switched on: an indirect evidence layer showing sources from comparable settings by indirectness rating (Section 6.6), and a standards-gap layer showing, for each column, whether the reference set addresses that risk.

### 4.3 Roles

| Role | Who |
|---|---|
| Principal Researcher and sole human reviewer | Michael Cooper, Research Director, Metagov |
| Research agent | LLM research agent (Perplexity Computer, using Anthropic Claude models). Runs searches, drafts screening decisions and codes, drafts analyses and outputs. Makes no final decisions. |
| Approver at every gate | Principal Researcher |

## 5. Eligibility criteria

### 5.1 Inclusion

A source is included if it meets all of the following:

1. it addresses AI (including LLMs, autonomous agents and machine-learning decision tools) together with DAO, onchain or decentralized governance;
2. it was published or substantially updated in January 2023 or later;
3. it makes a substantive contribution: a design, deployment, analysis, risk argument, proposed principle or open question, not a passing mention;
4. its author is identifiable as a person, protocol, foundation, research group or company; and
5. it is publicly accessible.

### 5.2 Exclusion

A source is excluded if:

1. it addresses AI governance in general, or DAO governance in general, without connecting the two;
2. it is price or trading commentary, an airdrop or launch announcement, or press-release content without governance substance;
3. it duplicates another included source; or
4. it is paywalled, cannot be retrieved, or can be read only in part. Sources available only as an abstract, first page, preview or partly readable text are excluded. They may be re-included if the full text is later read. The same rule applies to the indirect evidence tier (Section 6.6). For this rule, a source counts as full text when all of its text can be read, even if figures or tables do not display, and when its text has been recovered from the original file (for example by text recognition of images or by decoding a file's font encoding). A source whose text is complete except for clipped sentences may be included with the Principal Researcher's approval and is flagged. Documents in the standards reference set (Section 8) are not coded sources; where only a public overview of a standard can be read, this is stated with the crosswalk.

### 5.3 Advocacy flag

Sources written by a party with a commercial, token or programmatic interest in the approach they describe are kept and flagged: Yes, Partly or No, with the interest recorded. This includes vendor posts, protocol and foundation posts promoting their own programs, and sources by Metagov affiliates.

## 6. Sampling and search

### 6.1 Source types

| Tier | Source type | Role |
|---|---|---|
| Primary | Long-form blogs and essays (personal, organizational, Substack, Mirror) | Main coded sources |
| Primary | Governance forum posts and proposals | Coded, especially for deployments |
| Primary | Social posts (X, Farcaster) | Used as leads; coded only when the post is itself the original contribution |
| Supporting | Academic papers and preprints | Coded; up to 12 |
| Supporting | Protocol documentation, code repositories and standards proposals | Coded when they document a deployment; standards go to the reference set |
| Supporting | Podcasts and talks | Coded only when a transcript is available; up to 2 |

### 6.2 Sample size and allocation

| Allocation | Target |
|---|---|
| Strand A: AI in DAO governance | 18 to 20 |
| Strand B: decentralized governance of AI | 5 to 6 |
| Cross-cutting: principles, risks and agenda pieces | 4 to 6 |
| Adjacent fields (Phase 3b) | Up to 5 |
| Indirect evidence tier (Phase 3c), outside the 35 | Up to 10; no more than 2 per map row |
| Academic sources (within the totals) | 12 or fewer |
| Advocacy-flagged sources (within the totals) | No cap; reported as a share |

Diversity rule: no single author or organization supplies more than three coded sources.

Final sample: 53 direct sources, made up of four collection batches (33 sources after exclusions) and two untargeted expansion batches of ten sources each (Section 6.5). Two sources were dropped under the full-text rule (Section 5.2). The indirect evidence tier holds 10 sources.

### 6.3 Search and selection phases

Search is conducted in gated rounds with fixed limits on the number of searches and full-text reads per round. Every query, date and result count is recorded in the search log.

| Phase | Activity | Gate |
|---|---|---|
| 0. Design | Approve this protocol and the seed list (Annex B) | G0 |
| 1. Discovery | Targeted searches by seed actor and theme, and review of seed blogs and forums, producing a logged candidate list | G1: Principal Researcher approves the core list |
| 2. Collection | Full-text reading and coding of approved sources in batches of ten or fewer | G2: approval between batches |
| 3a. Gap checks | Up to six targeted searches on empty or thin cells, plus backward and forward citation checks from empirical sources; any new sources enter only within the cap | G3 |
| 3b. Adjacent fields | Recommend up to five sources from adjacent fields (for example AI auditing, agent accountability, algorithmic delegation, mechanism design, deliberative democracy) that address gaps against the research questions | G3: Principal Researcher selects |
| 3c. Indirect evidence | Approve the comparison settings (Annex D), then one search per approved setting and one reading batch of ten or fewer | G3a: Principal Researcher approves settings; G3b: approves the batch |
| 4. Standards | Reading of the reference set against the governance risks | G4 |
| 5. Analysis | Map, gap typing, prioritization, principle synthesis and agenda | G4: Principal Researcher reviews |
| 6. Publication | Repository, website and articles | G5 |

Search themes include AI delegates, agent voting, LLM proposal summarization, AI deliberation and sensemaking, AI in grant and retroactive funding, autonomous treasury agents, agentic DAOs, AI dispute resolution, decentralized AI governance, and agent identity and accountability in onchain governance.

### 6.4 Selection priority

When there are more eligible candidates than slots, selection follows this order: (1) documented deployments or empirical data; (2) influential agenda-setting pieces, judged by how often they are referenced across the candidate list; (3) sources that fill a strand, use or actor-type gap; (4) recency. Seed actors that do not surface in discovery are reported as a coverage finding.

### 6.5 Saturation assessment

The sample is purposive and capped, so its adequacy is tested rather than assumed. Following Francis and colleagues' operational approach,[^francis] saturation is defined in advance for each code family, and the test is run in coding order.

1. **Code families tested:** principle themes (P01 to P22, Section 7.4), governance-risk columns (R1 to R8), and finer-grained risk sub-themes.
2. **Initial sample:** the first ten coded sources.
3. **Stopping criterion:** saturation for a code family is reached when all three of these tests are met, and each test is recorded in the saturation log after every batch:
    a. **Run length:** five consecutive sources after the initial sample add no new code in that family. Five is used rather than the conventional three because the sources are heterogeneous.
    b. **New-information threshold:** the latest batch adds new codes amounting to less than 5% of the codes observed so far.
    c. **Estimated completeness:** the number of codes observed is at least 95% of the Chao1 estimate (item 4).
4. **Estimate of unseen codes:** the Chao1 richness estimator, based on how many codes appear once or twice, estimates how many codes remain unobserved.
5. **Map coverage:** cumulative coverage of the 64 cells is tracked by batch. Cell-level saturation is not claimed. Thin cells (two or fewer sources) are tested with the gap-check searches in Phase 3a, and adjacent-field slots are directed at them.
6. **Bias check:** because the principle themes were developed during coding, early saturation may partly reflect how broadly themes are defined. The Principal Researcher re-codes a random sample of five sources without reference to the theme list. Any new themes reopen the test.

7. **Sample expansion and stopping:** saturation is tested on an untargeted expansion batch of up to ten sources, drawn in order of appearance from fresh structured searches on the Section 6.3 search themes, rather than selected to fill gaps. If any test in item 3 fails, a further batch of up to ten sources may be drawn with the Principal Researcher's approval, and the tests are re-run. Sampling stops when all tests are met or when the Principal Researcher closes the sample, in which case the results are reported as provisional. Expansion batches sit outside the 35-source cap in Section 6.2 and are reported separately.

8. **Sufficiency for purpose:** the map exists to show where evidence is present or missing and to catalogue proposed principles, not to estimate how common a practice is or how well it works. The sample is judged sufficient when more sources stop changing those results. Two checks are used together: the saturation tests in item 3, and the stability of the gap ranking (Section 9.2) when the latest expansion batch is removed, reported as the overlap of the ten highest-ranked cells, the number of changed scores and a rank correlation. Saturation and stability are relative to the search frame (English-language, web-indexed sources found through the Section 6.3 searches); the results report states this limit.

Saturation results are reported for each research question. Where saturation is reached (for example RQ4 principles), the finding is reported as stable within the sampled discourse. Where it is not (for example evidence strength for most cells under RQ3), the finding is reported as provisional.

### 6.6 Indirect evidence from comparable settings

Direct evidence on AI in DAO governance is thin, and in several cells absent. Mature fields have studied similar mechanisms, such as people deferring to voting recommendations or AI assisting judges. A separate tier brings that evidence in without overstating what is known about DAOs. The approach draws on the idea of indirectness in evidence grading and on mechanism-based reasoning about whether findings transfer between settings.

The tier is deliberately limited in scope: ten sources, one per approved setting. This is not because comparable evidence is scarce. The opposite is true: the landscape of settings outside DAOs with relevant evidence is large and open-ended, and could not be covered within this study. The tier is a first, illustrative sample that shows how evidence from other fields can inform DAO governance. A fuller exploration of which applications in other fields transfer to DAO governance, and under what conditions, is itself part of the research agenda (Section 12.2).

#### 6.6.1 Selecting comparison settings

Comparison settings are chosen by what the AI does in the decision (its decision function), not by sector.

1. **Mechanism statement.** Each map row has a one-sentence statement of the decision function and the AI's role, for example A1: "AI casts or recommends votes on behalf of people who delegate their judgement to it."
2. **Candidate settings.** The research agent drafts candidate settings for each row (Annex D). The Principal Researcher approves the list before any search (gate G3a), so the choice of comparisons is fixed in advance rather than driven by what is easy to find.
3. **Comparability scoring.** Each candidate is scored 0 (different), 1 (partly similar) or 2 (similar) on five criteria:

| # | Criterion | Question |
|---|---|---|
| C1 | Decision function | Does the AI perform the same job (recommend, summarize, judge, allocate, execute, or be governed)? Required: a score of 0 excludes the setting. |
| C2 | AI role | Does the AI advise, decide or execute, as in the map row? |
| C3 | Authority structure | Do humans delegate to it, review and override it, or are they bound by it, as in DAOs? |
| C4 | Adversarial pressure | Do participants have incentives and means to manipulate the system? |
| C5 | Stakes and reversibility | Are decisions consequential and hard to reverse? |

Settings scoring 6 or more out of 10, with C1 above 0, are eligible.

#### 6.6.2 Transfer limits

Every indirect source is checked against six features of DAOs that comparison settings usually lack. Each feature that matters for the cell is recorded as a transfer limit:

| Code | DAO feature |
|---|---|
| T1 | Pseudonymity and sybil attacks |
| T2 | Voting power weighted by token holdings |
| T3 | Irreversible onchain execution |
| T4 | Financially motivated adversaries |
| T5 | Weak or unclear legal accountability |
| T6 | Low participation and delegation by default |

#### 6.6.3 Indirectness rating

| Rating | Rule |
|---|---|
| Close | Comparability score 9 to 10, and no more than two transfer limits material to the cell |
| Moderate | Score 7 to 8, or a score of 9 to 10 with three or more material transfer limits |
| Distant | Score 6 |

#### 6.6.4 Search and selection

The tier holds up to 10 sources, with no more than 2 per map row. Rows with the thinnest direct evidence are served first. Systematic reviews, meta-analyses and large empirical studies are preferred, because one review can summarize many studies. The search uses one targeted search per approved setting, followed by one reading batch of ten or fewer, each approved by the Principal Researcher.

#### 6.6.5 Use in the analysis

Indirect evidence is reported as a separate layer of the map and is never added to the direct counts. In the analysis and articles, it is described as evidence from comparable settings. Each indirect finding is turned into a testable hypothesis for DAOs and recorded in a hypotheses register, for example: "Proxy-advisor research finds that many investors follow recommendations closely; AI delegates may produce similar deference among token holders." Hypotheses feed the evidence gaps in the agenda. Indirect evidence can show whether a mechanism has worked or failed elsewhere. It cannot show that it works in DAOs.

## 7. Codebook

### 7.1 Descriptive fields

| Field | Values |
|---|---|
| ID, batch, title, author or organization, date, URL, source type | Descriptive |
| Strand | A, B or cross-cutting (X) |
| Use case | Free text, then coded to map rows |
| Actor type | Researcher; protocol or DAO; foundation; vendor or builder; standards body; individual commentator |
| Deployment status | Live; pilot; concept; not applicable. Recorded as stated. |
| Advocacy flag | Yes, Partly or No, with the interest recorded |
| Key claim | One sentence |
| Risks named and tags | Free text and tags |
| Principles proposed | Verbatim or close paraphrase |
| Open questions | Free text |
| Quotes | Two short verbatim quotes |
| Coder note | Inference or judgement, kept separate from what the source states |
| Human review | Principal Researcher verification status |

### 7.2 Map codes

Each source receives one or more row codes (A1 to B2) and one or more governance-risk codes (R1 to R8). A risk is coded only when the source discusses it in relation to the use, not when it is mentioned in passing.

### 7.3 Evidence status and appraisal

| Code | Meaning |
|---|---|
| Empirical | Reports data: a deployment result, experiment, dataset analysis or measured outcome |
| Design proposal | Proposes a mechanism, architecture or framework without outcome data |
| Opinion | Argues a position without data or a specified design |
| Synthesis | Reviews or systematizes other work |

Empirical sources are appraised High, Medium or Low based on the scale of the data, the independence of the authors from the system studied, and the transparency of the method. Secondary reports of a study are appraised Low until the underlying study is traced.

### 7.4 Principle themes

Principles are coded to themes, which are the unit of the RQ4 synthesis and the saturation test.

| Code | Theme |
|---|---|
| P01 | Human final authority, review and override |
| P02 | Transparency and explainability of reasoning, inputs and data |
| P03 | Audit trails, onchain records and decision provenance |
| P04 | Separation of recommendation, review and execution duties |
| P05 | Treating untrusted inputs as data, not instructions |
| P06 | Execution limits: spend caps, allowlists, time locks and low-balance wallets |
| P07 | Staged autonomy: start small, test, then expand |
| P08 | Plurality of models and providers; no single enshrined model |
| P09 | Open source, open data and forkability |
| P10 | Credible neutrality and simple, stable mechanisms |
| P11 | User control and consent: preferences, revocation and override of one's own delegate |
| P12 | Privacy protection and data minimization |
| P13 | Risk-proportionate oversight and escalation under uncertainty |
| P14 | Inclusive participation, legitimacy and contestability |
| P15 | Clear allocation of roles, attribution and accountability |
| P16 | Evaluation, validation and spot-checking of AI outputs |
| P17 | Economic security: staking, slashing and reputation |
| P18 | Diversity of agents and operators to avoid correlated behavior |
| P19 | Contributor compensation, reciprocity and sustainability |
| P20 | Honest evidence claims: stating what evidence does and does not support |
| P21 | Model and version change control: pinning, testing and disclosing changes to the model behind a decision |
| P22 | Caps on AI share of governance power: limiting the voting power or influence that AI agents can hold in total or as a bloc |

### 7.5 Indirect evidence fields

Indirect sources are coded with the same fields and map codes as direct sources, plus: comparison setting; comparability scores (C1 to C5) and total; transfer limits (T1 to T6); indirectness rating; mechanism tested; direction of the finding (supports, challenges or mixed, relative to the mechanism statement); and the derived hypothesis for DAOs.

### 7.6 Versioning

Codebook changes are recorded in a change log with the date, the change and the reason. Sources coded under an earlier version are re-coded where a change affects them. P21 was added in December 2026 after it first appeared in the 32nd coded source; sources coded earlier were checked for it. P22 was added in December 2026 after it first appeared in an expansion-batch source (S41); it was later coded in two further sources (S48 and S55), and sources coded earlier were checked for it.

## 8. Standards and frameworks crosswalk

The reference set is read against the governance risks (R1 to R8), with notes on the map rows. For each document, the crosswalk records what it covers, how it applies to the uses in the map, and what it leaves unaddressed. The result feeds the standards-gap layer of the map.

| Group | Documents |
|---|---|
| DAO standards | DAOstar EIP-4824 (Common Interfaces for DAOs); COALA DAO Model Law; one legal wrapper (for example the Wyoming DUNA) |
| Agent standards | ERC-8004 (Trustless Agents), a draft Ethereum standard for agent identity, reputation and validation registries[^erc8004] |
| AI governance | NIST AI Risk Management Framework 1.0 and its Generative AI Profile; OECD AI Principles (2024 update); EU AI Act provisions on general-purpose AI and transparency; ISO/IEC 42001 |

## 9. Analysis plan

### 9.1 Descriptive mapping

The analysis reports counts by row, column and cell, split by evidence status, strand, actor type, deployment status and advocacy flag; the share of empirical sources and their appraisal; and the most frequent principle themes by risk.

### 9.2 Gap typology and prioritization

Each thin or empty cell is assigned one gap type, which determines the agenda action.

| Gap type | Meaning | Agenda action |
|---|---|---|
| Evidence gap | The risk is discussed, but there is little or no empirical evidence | Research |
| Discourse gap | The use or risk is barely discussed, despite deployment | Field-building |
| Standards gap | The reference set does not address the risk for that use | Standards work |
| Practice gap | Principles exist but are not translated into operational guidance | Practice guidance |

Gaps are ranked by deployment prevalence, severity of the governance risk and depth of the gap, each scored low, medium or high. Deployment prevalence counts the sources in a row whose coded AI deployment status is live, pilot, beta or research deployment. The Principal Researcher sets the final ranking.

### 9.3 Indirect evidence layer and hypotheses register

For each cell, the indirect layer reports the number of indirect sources by indirectness rating and the direction of findings. The hypotheses register lists each derived hypothesis with its cell, source, indirectness rating, transfer limits and the type of DAO study that could test it. Cells where indirect evidence is substantial but direct evidence is absent are flagged as priority evidence gaps. Settings that were considered but not searched (Annex D), and settings identified during analysis, are listed as leads for the agenda item on transfer from other fields.

### 9.4 Principle synthesis

Principle themes are synthesized by governance risk and by actor type, noting convergence (themes proposed independently by unrelated actors), divergence and the evidence behind each.

### 9.5 Sensitivity analyses

The map is re-run (1) without advocacy-flagged sources, (2) without Metagov-affiliated sources, and (3) without each sample-expansion batch (Section 6.5), to show whether findings depend on it. Partial-text sources are excluded rather than tested (Section 5.2). Agenda conclusions that rely on indirect evidence are re-checked with distant sources removed. Findings that change are reported as fragile.

### 9.6 Saturation reporting

Saturation results (Section 6.5) are reported for each research question, with the accumulation curve and the Chao1 estimate, together with the ranking-stability check and the limits of the search frame (Section 6.5, item 8).

## 10. Quality assurance and human verification

- Every coded claim is linked to its source URL with a verbatim quote or close paraphrase.
- Facts, inferences and recommendations are kept in separate columns.
- The Principal Researcher checks a random sample of at least five coded sources against the originals, plus every source cited in a public output.
- Where only part of a source's text can be read, the source is excluded (Section 5.2) and the exclusion is logged with the reason.
- Where two sources come from the same team or platform, their samples are checked before both are counted as independent studies.
- Where a verbatim quote cannot be verified by the research agent, the field is marked for the Principal Researcher to supply at re-check.
- All searches, reads, exclusions and decisions are logged.

## 11. Approval gates

| Gate | Decision | Approver |
|---|---|---|
| G0 | Protocol and seed list | Principal Researcher |
| G1 | Core candidate list | Principal Researcher |
| G2 | Each collection batch | Principal Researcher |
| G3 | Gap checks and adjacent-field selection | Principal Researcher |
| G3a | Comparison settings for the indirect evidence tier (Annex D) | Principal Researcher |
| G3b | Indirect evidence reading batch | Principal Researcher |
| G4 | Standards crosswalk, map and analysis | Principal Researcher |
| G5 | Publication of the website and articles | Principal Researcher |

## 12. Outputs

| ID | Output | Contents | Gate |
|---|---|---|---|
| O1 | Research design and protocol | This document, with versions | G0 |
| O2 | Candidate list and screening record | All candidates, with selection status and reasons | G1 |
| O3 | Source inventory and codebook | Coded direct and indirect sources, map codes, principle themes and indirectness fields (CSV) | G2 to G3b |
| O4 | Search log | Queries, dates and results | G2 to G3 |
| O5 | Standards reference set and crosswalk | Standards by governance risk | G4 |
| O6 | Evidence gap map | Map data and the interactive visual | G4 |
| O7 | Results report | Answers to the research questions: introduction, methodology overview, results (findings and conclusions) and discussion (initial recommendations), by research question; gap list and ranking, saturation results and sensitivity analyses in annexes (Section 12.3) | G4 |
| O8 | Website and repository | Public GitHub repository and website | G5 |
| O9 | Article 1 | Introduction and results | G5 |
| O10 | Article 2 | Forward-looking agenda | G5 |
| O11 | Ask the Map and Ask the Report | Two separate question boxes, a how-to-use guide, a how-to-read-the-map guide, tested prompts, evidence pack and test-question sets (Section 13) | G5 |
| O12 | Comparison settings and hypotheses register | Approved settings with scores, and hypotheses derived from indirect evidence | G3a to G4 |

### 12.1 Website and repository

A public GitHub repository holds the protocol, data, code and outputs, and publishes a website with GitHub Pages:

1. **Home:** purpose, headline findings, the indicative-map caveat, how to use the map, and links to the articles.
2. **Map:** an interactive grid of uses by governance risks, showing counts by evidence status and advocacy flag, with click-through to each cell's sources and gap type, and switchable layers for indirect evidence and standards gaps. A legend sits on the map page.
3. **How to read the map:** a plain-language guide explaining the rows and columns, what the numbers and shading in each cell show, how to use the indirect evidence and standards layers, how to read gap types and priority flags, and what the map can and cannot show, with worked examples of one well-evidenced cell and one gap.
4. **Ask the Map and Ask the Report** (Section 13), with the how-to-use guide.
5. **Methods:** this protocol, the codebook and the statement on AI use.
6. **Results report:** the full report, readable by research question, with the standards crosswalk and agenda.
7. **Data:** downloads of the inventory, standards reference set, search log and map data.

The website reads the data files in the repository, so the map can be updated as sources are added. The repository is kept private until gate G3b is passed and is made public with the release of Article 1.

### 12.2 Substack articles

1. **Article 1, introduction and results:** what the research is and why it matters, an overview of the design, the map, and headline results on uses, governance risks, proposed principles and the strength of the evidence.
2. **Article 2, forward-looking agenda:** priority gaps by type, how current standards apply and where they fall short, a proposed agenda for principles and standards, a program for further exploring where applications and evidence from other fields can be applied to DAO governance, and asks for researchers, protocols, standards bodies and funders.
3. **Optional Article 3:** a closer look at one use, such as AI delegates, or one governance risk, such as accountability.

The articles are drawn largely from the results report (Section 12.3): Article 1 from its introduction and results, and Article 2 from its discussion. Tables in the articles are published as images, linking to the live map.

### 12.3 Results report

The results report answers the research questions and is the main source for the articles. It follows this structure:

1. **Introduction and overview:** the purpose of the map, the questions it answers and a link to this protocol.
2. **Methodology:** a one-paragraph overview of the design, sample, coding, indirect evidence tier and AI assistance, referring to this protocol for detail.
3. **Results:** for each research question (RQ1 to RQ5, and M1 on sample adequacy), the findings, with source IDs and evidence status, followed by conclusions.
4. **Discussion:** initial recommendations for each research question, for researchers, protocols, standards bodies and funders, with the research agenda, including the exploration of transfer from other fields (Section 6.6).

Annexes give the gap list and ranking, saturation results, sensitivity analyses, the hypotheses register and the standards crosswalk. Each section is tagged with its research question, so the Ask the Report function can retrieve it.

## 13. Ask the Map and Ask the Report

The website includes two separate question functions, each with its own box:

1. **Ask the Map** answers questions about the evidence base: counts and sources for any cell, row or column; evidence status, appraisal and advocacy flags; gap types; the indirect evidence layer and hypotheses; and the standards layer.
2. **Ask the Report** answers questions about the results report: the findings, conclusions and recommendations for each research question, linked to the cells and source IDs behind them.

A how-to-use guide, shown with both functions, lists the research questions (RQ1 to RQ5 and M1), gives example questions for each, marks which questions the default mode can answer and which need the optional AI mode, explains how to read source IDs, evidence status, advocacy flags and indirect evidence, and states what the functions will not answer, such as investment or legal advice.

Each function, at launch, combines a static navigator, which answers rule-based questions in the browser at no running cost, with an optional mode in which visitors use their own model API key for open-ended questions. A downloadable evidence pack lets visitors use their own AI assistant. Options, model capability and costs are set out in Annex A.

## 14. Data management, ethics and independence

- **Data:** the research uses public documents only. It involves no interviews or personal data collection. Personal data that appears in sources is not extracted.
- **Copyright:** public outputs quote short passages and link to the originals. Full texts are not republished.
- **Licensing:** the protocol, data and outputs are released under CC BY 4.0, and website code under the MIT License.
- **Independence:** Metagov sources are included and flagged, and the map is also shown without them (Section 9.5). Advocacy-flagged sources are reported but not treated as independent evidence.
- **Conflict of interest:** the Principal Researcher is Research Director of Metagov, which publishes this research and is active in the field it maps.

## 15. Risks and limitations

1. **Small, purposive sample.** The core sample was capped at 35 sources and the final sample, after expansion batches, is 53. The map is indicative, not exhaustive. Saturation and stability testing show which findings are stable within the search frame.
2. **Grey literature and advocacy.** Many sources have an interest in the approaches they describe. The evidence-status and advocacy codes make this visible.
3. **Search visibility bias.** Web search favors prominent, English-language and recently indexed sources. Social media, chat channels (such as Discord and Telegram), non-English discussion, private reports and paywalled content are only partly covered. Expansion batches drew on the same kind of search, so saturation shows that this frame is exhausted, not that these other channels are.
4. **Deployment claims are unaudited.** Deployment status is recorded as stated.
5. **A fast-moving field.** Sources and standards are changing quickly, so the map records its collection date and is designed for updating.
6. **AI assistance.** The research agent can misattribute or misstate claims, present inferences as stated facts, or vary its outputs with the wording of prompts. To manage these limits, every coded claim is linked to its source with a quote, inference is kept separate, all searches are logged, and no claim enters a public output until the Principal Researcher has verified it against the original source.
7. **Indirect evidence may be over-read.** Evidence from comparable settings may not transfer to DAOs. It is rated for indirectness, checked against transfer limits, shown as a separate layer and reported only as hypotheses for DAOs. The tier is also a small sample of a large, open-ended landscape, so it illustrates rather than maps what other fields can offer; mapping that landscape is left to the research agenda.
8. **Single human reviewer.** There is no second human coder. The saturation bias check (Section 6.5) and the Principal Researcher's verification sample partly offset this.

## Annex A. Ask the Map: options, model capability and costs

### A1. Options

Ask the Map and Ask the Report let visitors ask questions about the evidence base and the results report in plain language, for example: "What evidence exists on accountability for AI delegates?"

| # | Option | How it works | Who pays to run it | Strength | Risk |
|---|---|---|---|---|---|
| 1 | Static navigator | Runs in the visitor's browser on the published data files. Answers are rule-based: counts, sources per cell, gap types and quotes. Out-of-scope questions are refused. | No one. Free website hosting. | Reliable, reproducible and auditable | Answers only questions that match its rules |
| 2 | Hosted AI assistant | A language model answers using the inventory and documents, through a serverless proxy that holds the API key, enforces spending and daily caps, and stores no personal data. | The project or a funder, billed per token by the model provider | Conversational synthesis across sources | Running cost; risk of overstating evidence |
| 3 | Bring your own key | As option 2, but visitors enter their own API key in the browser. | Each visitor | No cost to the project | Few visitors will have a key |
| 4 | Evidence pack | A downloadable, machine-readable pack (inventory, codebook, map data) with a tested prompt for use in any AI assistant. | Each visitor, through their own subscription | No cost or hosting | Less control over answer quality |

### A2. Launch configuration

At launch, options 1 and 3 are combined, and option 4 is added:

1. **Default mode:** the static navigator answers rule-based questions for every visitor, without a key or model.
2. **Optional AI mode:** a visitor may enter their own API key. The key is held in the browser for that session only, is sent directly to the visitor's model provider, and is never stored or seen by the project. Where a provider does not accept requests from a browser, a pass-through proxy is used that does not log keys or questions.
3. **Navigator-first retrieval:** in AI mode, the navigator first selects the sources and cells relevant to the question and sends only those to the model. This keeps the visitor's costs low and limits what the model can draw on.
4. **Evidence pack:** a downloadable pack with a tested prompt for visitors who prefer their own assistant.

Option 2 can be added later without changing the design, if a funder or the project covers model costs.

### A3. Model capability

The corpus is small (35 or fewer sources, plus the codebook and documents) and fits within the working context of current mid-tier models, so a frontier model is not needed to retrieve and summarize. The main risk is semantic overreach: a model may present design proposals as evidence, merge advocacy with independent findings, or fill empty cells with plausible claims. All AI modes therefore require:

1. a fixed set of test questions with expected answers, run before launch and after each data update;
2. answers that cite source IDs, show evidence status and advocacy flags, and label indirect evidence as such;
3. refusal of questions outside the map, such as investment or legal advice; and
4. the indicative-map notice on every answer.

### A4. Costs and who pays

1. **Development** of the website and navigator is a one-time cost carried by the project.
2. **Running** the static navigator and evidence pack costs nothing beyond free website hosting.
3. **Bring-your-own-key** questions are billed by the visitor's model provider to the visitor.
4. **A hosted assistant** (option 2, if added) would incur per-question model charges billed to whoever holds the API key, limited by spending caps on the account and in the proxy.

## Annex B. Seed list

The seed list guided discovery (Phase 1). Seed actors that did not surface are reported as a coverage finding.

1. **Research and standards communities:** Metagov; DAOstar; BlockScience; Collective Intelligence Project; the Plurality community; AI Objectives Institute; Cosmos Institute; Berkman Klein Center and associated researchers.
2. **Individual researchers and commentators:** Vitalik Buterin; Nathan Schneider, Seth Frey, Joshua Tan and Primavera De Filippi; Kevin Owocki and the Gitcoin community.
3. **Protocols and DAOs:** NEAR; Optimism Collective; Gitcoin; Arbitrum, ENS, Uniswap and Aave governance forums; Deep Funding; Kleros.
4. **Agent and AI-network projects:** ElizaOS; Olas; Bittensor and the ASI Alliance.
5. **Governance tooling vendors:** Tally, Agora, Karma, Boardroom and Aragon.

## Annex C. Version history and decisions

| Version | Date | Changes |
|---|---|---|
| 0.1 | December 2026 | Initial design: research questions, scope, eligibility, coding and outputs |
| 0.2 | December 2026 | Metagov framing; Principal Researcher role; statement on AI use |
| 0.3 | December 2026 | Academic cap raised to 12; overall cap raised to 35, with 5 adjacent-field slots; missing seed actors reported as a finding |
| 0.4 | December 2026 | Evidence gap map framework; columns named governance risks and RQ3 to RQ5 revised; ERC-8004 added to the standards set; outputs changed to a GitHub repository and website plus a Substack series; Ask the Map options |
| 0.5 | December 2026 | Restructured as a public protocol; saturation assessment (Section 6.5); principle themes (Section 7.4); sensitivity analyses; output IDs; Ask the Map launch configuration combining the static navigator with bring-your-own-key |
| 0.6 | December 2026 | Indirect evidence tier (Section 6.6): comparability criteria, transfer limits, indirectness rating, hypotheses register and map layer; related changes to Sections 1, 2, 4, 6, 7, 9, 11, 12 and 15; Annex D comparison settings |
| 0.7 | December 2026 | Principle theme P21 (Section 7.4); Principal Researcher re-check (Sections 6.5 and 10); quality rules for partial text, related samples and unverified quotes (Section 10); licensing confirmed (Section 14); repository release (Section 12.1); scope of the indirect tier and its place in the agenda (Sections 6.6, 9.3, 12.2 and 15); Annex D updated with G3a and G3b decisions |
| 0.8 | December 2026 | Results report as deliverable O7, with a set structure (Section 12.3); articles drawn from the report; Ask the Report added as a separate function alongside Ask the Map, with a how-to-use guide (Section 13); related changes to Sections 1, 12 and Annex A |
| 0.9 | December 2026 | Partial-text sources excluded (Sections 5.2, 9.5 and 10); how-to-read-the-map guide (Section 12.1); saturation tests set in advance with run-length, new-information and estimated-completeness criteria, and an untargeted sample-expansion and stopping rule (Section 6.5) |
| 0.10 | December 2026 | Principle theme P22 (Section 7.4); full-text rule clarified (Section 5.2); sufficiency-for-purpose check (Sections 6.5 and 9.6); prevalence rule clarified (Section 9.2); search-frame limits (Section 15); sample closed at 53 direct sources (Annex C) |

Decisions recorded by the Principal Researcher:

1. The standards reference set sits outside the source cap.
2. All coding fields are included.
3. The seed list is kept as drafted.
4. The article series has two articles, with an optional third.
5. The academic-source cap is 12.
6. The overall cap is 35, with five slots for adjacent-field sources.
7. Seed actors not found in discovery are reported as a coverage finding.
8. ERC-8004 is added to the standards reference set.
9. The outputs are a GitHub repository and website housing the map, plus a Substack series.
10. The evidence gap map framework is adopted, with columns named governance risks.
11. An excluded NEAR source is replaced by another NEAR Foundation source.
12. Ask the Map launches with the static navigator, an optional bring-your-own-key mode and an evidence pack.
13. A separate tier of up to 10 indirect sources from comparable settings is added, outside the 35-source cap, with comparison settings approved before search.
14. The protocol, data and outputs are licensed CC BY 4.0, and website code MIT.
15. The repository is made public after gate G3b, with the release of Article 1.
16. The Principal Researcher carries out the five-source re-check for the saturation bias check.
17. A source with partly readable text (S21) is kept and flagged as partial text. (Superseded by decision 28.)
18. Batch 4 (S31 to S35) brings the inventory to the 35-source cap.
19. P21, model and version change control, is added as a principle theme.
20. Two sources from the same team (S15 and S34) are counted as independent studies after a check found different samples (177 and 114 participants) and different tasks.
21. Ten comparison settings are approved at G3a and the ten indirect sources (I01 to I10) at G3b.
22. The indirect tier is kept deliberately limited because the landscape of comparable settings is open-ended; further exploration of where applications in other fields can be applied to DAO governance is part of the research agenda.
23. A results report answering the research questions is added as a deliverable, with an introduction linking to the protocol, a one-paragraph methodology overview, results (findings and conclusions) and a discussion of initial recommendations, by research question.
24. The Substack articles are drawn largely from the results report.
25. Ask the Map and Ask the Report are built as two separate question boxes, with a shared how-to-use guide that lists the research questions and the kinds of questions each can answer.
26. The Ask functions are built in the existing repository, which becomes public with Article 1 as planned.
27. The standards crosswalk (Phase 4) is completed before the results report is drafted.
28. Sources that can be read only in part are excluded. Two direct sources (S01, abstract only; S21, first page only) and one indirect source (I02, abstract only) are excluded, and hypothesis H-A3-1 is withdrawn. (For I02, superseded by decision 39.)
29. Saturation tests (run length, new-information threshold and estimated completeness) are fixed in advance and recorded after every batch.
30. The sample is expanded with an untargeted batch of up to ten sources to test saturation.
31. If saturation tests fail, further batches of up to ten sources may be drawn with approval, until the tests are met or the Principal Researcher closes the sample.
32. The gap-scoring rules and the draft gap ranking are approved.
33. A fuller, self-contained results report is prepared after the final sample is set.
34. A source counts as full text when all of its text can be read even if figures or tables do not display, and when its text is recovered from the original file by text recognition or decoding.
35. ISO/IEC 42001 remains in the standards crosswalk coded from its public overview page, and this is stated with the crosswalk.
36. P22, caps on AI share of governance power, is added as a principle theme (first source S41).
37. A second untargeted expansion batch (batch 6) is drawn. Its sources S46 to S54 are coded; X03 is first excluded as partial text.
38. A full-text recovery round is run. X02 is reinstated as S45 after its images are read by text recognition; the COALA DAO Model Law is re-read after its font encoding is decoded, and its crosswalk entry is revised.
39. I02 is reinstated in the indirect tier with a flag, because its full text could be read except for some clipped opening sentences, and hypothesis H-A3-1 is restored.
40. X03 is reinstated as S55 after the full thread is read.
41. S48 is coded P22.
42. The possible conflict of interest for S46, whose co-author is a Metagov affiliate, is disclosed; S46 is added to the Metagov sensitivity analysis (Section 9.5).
43. S01 and S21 are dropped from the sample; no author contact is made to obtain the full texts.
44. The sample is closed at 53 direct sources after all three saturation tests are met. Sufficiency is judged by saturation together with ranking stability, and the limits of the search frame are reported in the results report (Section 6.5, item 8).
45. Deployment prevalence in the gap ranking counts only coded AI deployment status. This corrects earlier runs that also counted S32, whose production deployment refers to human jurors, and S41, which states that no system is deployed.
46. The corrected gap ranking is approved (A5×R6 at rank 10; A6×R1 and A6×R6 at ranks 24 and 25).
47. The gap-type labels used on the grid and in the results report (No gap, Thin, Weak, Evidence gap, Discourse gap) are approved for public use.
48. The bias check (Section 6.5, item 6) is complete: the Principal Researcher re-coded five sources without reference to the theme list and agreed with the codes; no new themes were found, so the saturation test is not reopened.
49. Results report v0.3 is approved. A repository and website are set up as private until the Principal Researcher approves publication.
50. Publication is approved: the repository and website are made public, with the site served on GitHub Pages. The public site links to the published data files, not to the working inventory sheet. The downloadable report links to the public site rather than to working drafts.
51. After an independent second-coder check of 15 sources (seed 20261207), disagreements on B2, R6, R8 and deployment status were adjudicated by re-reading the sources. Six sources were recoded: S03 (A5 replaced by A4), S07 (R8 added), S41 (B2 and R6 added), S44 (R6 removed, R8 added), S47 (R6 removed) and S53 (A1 removed, B2 added). Deployment codes were left as stated. The remaining 38 sources have not had a second coder. [Draft entry: Principal Researcher to approve.]

## Annex D. Comparison settings (approved at gate G3a)

Scores were drafted by the research agent and approved by the Principal Researcher at gate G3a. Ten settings were approved: E1, E3, E5, E6, E7, E9, E11, E13, E14 and E15. Six were dropped: E2, E4, E8, E10, E12 and E16. C1 to C5 are scored 0 to 2 (Section 6.6.1). For rows B1 and B2, C2 asks whether the AI system is the object being governed in a comparable way. Transfer limits list the DAO features most likely to limit transfer for that row.

| Row | Mechanism statement | Comparison setting | C1 | C2 | C3 | C4 | C5 | Total | Limits |
|---|---|---|---|---|---|---|---|---|---|
| A1 | AI casts or recommends votes for people who delegate their judgement to it | E1. Proxy advisors and automated voting in shareholder meetings | 2 | 2 | 2 | 1 | 1 | 8 | T1, T2, T6 |
| A1 | | E2. Reliance on automated recommendations (automation bias and algorithm aversion) | 1 | 2 | 2 | 0 | 1 | 6 | T1, T4, T6 |
| A2 | AI drafts or summarizes proposals and discussion for voters | E3. AI summarization of public comments in regulatory consultation | 2 | 2 | 1 | 2 | 1 | 8 | T1, T6 |
| A2 | | E4. AI summarization of legislation and policy documents | 2 | 2 | 1 | 0 | 1 | 6 | T4, T6 |
| A3 | AI facilitates deliberation and finds common ground | E5. AI-mediated deliberation and citizens' assemblies | 2 | 2 | 1 | 0 | 1 | 6 | T1, T4 |
| A3 | | E6. Online consultation and opinion-mapping platforms | 2 | 2 | 1 | 1 | 1 | 7 | T1, T6 |
| A4 | AI screens, scores or ranks funding applications | E7. AI in research peer review and grant screening | 2 | 2 | 1 | 1 | 1 | 7 | T2, T4 |
| A4 | | E8. Reliability of LLMs used as evaluators (LLM-as-judge) | 2 | 2 | 1 | 1 | 0 | 6 | T4, T5 |
| A5 | AI executes payments, trades or operations within set limits | E9. Algorithmic trading and pre-trade risk controls | 2 | 2 | 2 | 2 | 2 | 10 | T3, T5 |
| A5 | | E10. Automation in financial internal controls | 2 | 2 | 1 | 1 | 1 | 7 | T3, T4 |
| A6 | AI assists or decides in disputes between participants | E11. AI in courts and arbitration (decision support and risk assessment) | 2 | 1 | 2 | 1 | 2 | 8 | T1, T5 |
| A6 | | E12. Online dispute resolution platforms | 2 | 1 | 1 | 1 | 1 | 6 | T1, T5 |
| B1 | A community collectively governs an AI model or its data | E13. Public input processes on AI behaviour and policy | 2 | 2 | 2 | 0 | 1 | 7 | T2, T6 |
| B1 | | E14. Community governance of open models and datasets | 2 | 2 | 1 | 1 | 1 | 7 | T2, T5 |
| B2 | A decentralized body sets rules, identity and trust for AI agents | E15. Trust registries and certificate authority governance | 2 | 2 | 2 | 2 | 2 | 10 | T1, T2 |
| B2 | | E16. Internet and open-source standards bodies | 2 | 2 | 1 | 1 | 1 | 7 | T2, T6 |

Considered and not proposed: data cooperatives and data trusts (B1; score 5, because the governed object is usually data rather than a model).

Slots were filled in this order, serving the thinnest direct evidence first: A6 (E11), A3 (E5, E6), B1 (E13), A4 (E7), A2 (E3), A1 (E1), A5 (E9), B2 (E15), B1 (E14). Each slot went to the best available systematic review or large empirical study for the setting. The ten indirect sources (I01 to I10) were approved at gate G3b. By indirectness, two are Close, seven Moderate and one Distant. By direction relative to the mechanism statement, two support it, three are mixed and five challenge it.

## Annex E. References

[^flemyng]: Flemyng, E. et al. (2025). Position statement on artificial intelligence (AI) use in evidence synthesis across Cochrane, the Campbell Collaboration, JBI and the Collaboration for Environmental Evidence. Campbell Systematic Reviews. <https://onlinelibrary.wiley.com/doi/full/10.1002/cl2.70074>

[^white]: White, H. et al. (2020). Guidance for producing a Campbell evidence and gap map. Campbell Systematic Reviews 16(4): e1125. <https://onlinelibrary.wiley.com/doi/abs/10.1002/cl2.1125>

[^snil16]: Snilstveit, B. et al. (2016). Evidence and gap maps: a tool for promoting evidence-informed policy and strategic research agendas. Journal of Clinical Epidemiology 79: 120–129. <https://pubmed.ncbi.nlm.nih.gov/27387966/>

[^snil17]: Snilstveit, B. et al. (2017). 3ie evidence gap maps: a starting point for strategic evidence production and use. 3ie Working Paper 28. <https://www.3ieimpact.org/sites/default/files/2019-01/wp28-egm.pdf>

[^roses]: Haddaway, N.R., Macura, B., Whaley, P. and Pullin, A.S. (2018). ROSES reporting standards for systematic evidence syntheses. Environmental Evidence 7: 7. <https://www.roses-reporting.com/systematic-map-reports>

[^garritty]: Cochrane Rapid Reviews Methods Group. Cochrane rapid review methods guidance (Garritty et al., BMJ 2024). <https://methods.cochrane.org/rapidreviews/cochrane-rr-methods>

[^ames]: Ames, H., Glenton, C. and Lewin, S. (2019). Purposive sampling in a qualitative evidence synthesis: a worked example from a synthesis on parental perceptions of vaccination communication. BMC Medical Research Methodology 19: 26. <https://doi.org/10.1186/s12874-019-0665-4>

[^francis]: Francis, J.J. et al. (2010). What is an adequate sample size? Operationalising data saturation for theory-based interview studies. Psychology and Health 25(10): 1229–1245. <https://openaccess.city.ac.uk/id/eprint/1732/1/What%20is%20an%20adequate%20sample%20size.pdf>

[^erc8004]: De Rossi, M., Crapis, D., Ellis, J. and Reppel, E. (2025). ERC-8004: Trustless Agents (draft). Ethereum Improvement Proposals. <https://eips.ethereum.org/EIPS/eip-8004>
