# Results Report

**AI and DAO Governance Evidence Gap Map. Version 0.3, December 2026**

Download: [PDF](files/Results-Report_v0.3.pdf) · [Word](files/Results-Report_v0.3.docx) · Ask a question about this report with [Ask the Report](../ask/report.md).


**Status:** Approved by the Principal Researcher on 6 December 2026, including the corrected gap ranking (Annex A). This version replaces the interim report (v0.2). It is based on the final sample of 53 direct sources and is written to be read on its own, without prior knowledge of DAOs, evidence gap maps or the study design.

**Author:** Michael Cooper, Research Director, Metagov (Principal Researcher). Drafting support: AI research agent (see Section 2).

**Design:** [Research Design and Protocol](../protocol/index.md), version 0.10. See the [interactive map](../map/index.md) and [how to read it](../map/how-to-read.md).

**Data:** [Source inventory and coding data](../data/index.md). Source IDs in this report (S02 to S55, I01 to I10, STD-) refer to rows in those files. All 53 direct sources are listed with links in Annex F.

## Key findings at a glance [All RQs]

1. **AI is already used in DAO governance, mostly in voting, grants and disputes.** Of 53 sources, 17 describe AI that is live, piloted, in beta or in a research deployment. Examples include AI agents that vote for token holders, AI copilots for grant reviewers, AI-facilitated community dialogues and an AI juror court.
2. **Evidence lags behind use.** Only 18 of 53 sources are empirical studies, none is rated High quality and 11 are rated Low. Most studies check whether AI agrees with past human decisions; none shows whether AI makes governance better.
3. **Grant allocation is the largest gap.** Six sources describe live or pilot AI use in grants and funding, but only two weak studies test it (both rated Low). Grants take six of the ten top-priority gaps.
4. **The first real test of limits on AI voting power has happened.** In 2025, Arbitrum delegates cut an AI-agent voting pool from 7 million to 100,000 ARB, so that it could not decide any vote, after the pool switched to AI voting without a new mandate.
5. **People agree on two principles: humans keep the final say, and AI decisions must be transparent.** These appear in 26 and 22 sources from up to eight kinds of authors. Practical rules (spending limits, model change control, caps on AI voting power) are proposed in a handful of sources, often by parties that sell services.
6. **No DAO standard addresses AI, and AI standards do not fit DAOs.** Of 64 map cells, 52 have no relevant DAO or agent standard. General AI frameworks assume an identifiable organization that deploys the AI, which a DAO often lacks.
7. **The sample is sufficient for mapping gaps, not for estimating how common AI use is.** The last 14 sources added no new principle theme, and adding the final batch did not change the ten highest-priority gaps. The search was limited to English-language, web-indexed sources (Section 5).

## 1. Introduction and overview [All RQs]

### 1.1 What this report is about

A **DAO (decentralized autonomous organization)** is an online organization whose members make decisions together, usually by voting with digital tokens, and whose rules and funds are managed partly through software on a blockchain. DAOs govern money (some hold treasuries worth hundreds of millions of US dollars), fund public goods through grants, and settle disputes.

AI systems are now entering this governance. They summarize proposals, vote on behalf of members, help review grant applications, run treasury operations and act as jurors in disputes. At the same time, the reverse is being tried: DAOs and other decentralized mechanisms are being proposed as a way for communities to govern AI models, training data and networks of AI agents.

Practice is moving faster than evidence or rules. This report sets out what has been claimed, what has been tested and which standards exist, so that researchers, the teams that build DAOs, standards bodies and funders can decide where principles and standards are most needed and what evidence should come first.

### 1.2 What an evidence gap map is

An **evidence gap map** is a table that shows where evidence exists and where it is missing. Here the rows are eight ways AI and DAO governance meet (for example, AI in voting, or AI in grants), and the columns are eight governance risks (for example, accountability, or capture of power by a few). Each cell counts the sources that discuss that use and risk, and shows how many are empirical studies and how good they are. An empty or weakly evidenced cell is a gap. The map does not say whether AI is good or bad for governance; it shows where we know enough to act and where we do not.

The full design, eligibility rules, codebook and quality checks are set out in the [Research Design and Protocol](../protocol/index.md).

### 1.3 The questions

| # | Question | In plain words |
|---|---|---|
| RQ1 | How are AI systems being used, or proposed for use, in DAO governance? | Where is AI showing up in DAO decisions? |
| RQ2 | How are DAOs and other decentralized mechanisms being used, or proposed, to govern AI systems? | Can communities govern AI through DAOs? |
| RQ3 | What governance risks, failure modes and unresolved questions do practitioners and researchers name, and how strong is the evidence on each? | What could go wrong, and do we know? |
| RQ4 | What principles, norms or design rules have been proposed to address these governance risks, and by whom? | What rules have people proposed? |
| RQ5 | How do existing DAO standards, agent standards and general AI governance frameworks apply to these uses and governance risks, and where are the gaps? | Do existing standards cover this? |
| M1 | Is the sample large enough to answer each question? | Did we look at enough sources? |

### 1.4 Who this report is for

- **Researchers:** Section 4 and Annexes A to D show where evidence is missing and which studies would fill it.
- **DAO and protocol teams:** Sections 4.1, 4.4 and 6 set out the principles with most support and the practical rules still missing.
- **Standards bodies and policymakers:** Sections 4.5 and 6.5 and Annex E show where standards apply and where they do not.
- **Funders:** Sections 6.3 and 6.6 and Annex A rank the gaps where funding for evidence would matter most.

Each section is tagged with the question it answers, for example [RQ3], so that the Ask the Report function can find it. Terms are explained in the glossary (Annex G).

## 2. Methodology [All RQs]

The study is a systematic evidence gap map adapted to a young field in which most writing is grey literature (forum posts, practitioner reports, preprints) rather than peer-reviewed research. Fifty-three direct sources published from January 2023 were read in full and coded: 33 chosen in four batches from a seed list and structured web searches, and 20 drawn in two further batches, in the order search results appeared, to test whether more sources would change the results. Two sources that could be read only in part were dropped. Each source was coded for the uses and risks it discusses, who wrote it, whether it is empirical, whether the AI it describes is actually deployed, whether the author has a commercial or organizational interest in the claim (the advocacy flag), the principles it proposes, and, for empirical studies, a Low, Medium or High quality rating. A separate set of 10 studies from comparable settings outside DAOs (for example, AI advice to judges, collective input to AI models, controls on trading algorithms) was used only to suggest hypotheses, never to fill map cells. Eight standards and frameworks were read and compared against the eight risks. An AI research agent searched, read and drafted codes under the Principal Researcher's direction; every code, theme, score and recommendation is subject to human review at the protocol's approval gates, and the agent's role and limits are set out in the protocol (Sections 4.3 and 10).

## 3. How to read this report and the map [All RQs]

### 3.1 The map

![Figure 1. The evidence gap map. Each cell is one use of AI (row) crossed with one governance risk (column).](../assets/img/egm-grid.png)

**Rows: eight uses.**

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

**Columns: eight risks.**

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

**Inside each cell.** The large number counts the sources that discuss that use and risk. The smaller number counts how many of those are empirical studies ("tested"). Most sources appear in several cells, so the cells add up to more than 53. The color shows the gap type:

| Color | Gap type | Meaning |
|---|---|---|
| Green | No gap | Three or more sources, including at least one empirical study rated Medium |
| Pale yellow | Thin | Only one or two sources, though one is a Medium-rated study |
| Orange | Weak | Empirical studies exist, but all are rated Low |
| Red | Evidence gap | Discussed, but no empirical study at all |
| Grey | Discourse gap | No source discusses this use and risk |

A black border marks the ten highest-priority gaps (Annex A). An exclamation mark means studies from other fields bear on the cell but no Medium-rated DAO study exists.

**Two worked examples.**

- **A1 × R8, voting and decision quality (green, 16 sources, 7 tested).** Sixteen sources discuss whether AI voting leads to good decisions, and seven test it, two with Medium quality. This looks well covered, but Section 4.1 shows what the tests measure: mostly whether AI agrees with how humans voted in the past, which is not the same as better decisions. Green means "studied", not "settled".
- **A4 × R1, grants and accountability (red, 1 source, 0 tested, top-10 border).** Only one source discusses who is responsible when AI helps decide who gets a grant, and no study tests it, although several grant programmes already use AI. This combination of real use, high stakes and no evidence is what puts it at the top of the priority list.

**What the map cannot show.** It counts what has been written, not what is happening in all DAOs. A cell with many sources is not necessarily a cell with a problem, and an empty cell may reflect where people write (Section 5).

### 3.2 Labels used in the text

- **Empirical** sources report data, an experiment or a measured outcome. **Design proposals** describe a system or rule without testing it. **Syntheses** review other work. **Opinion** pieces argue a position.
- **Quality rating** (empirical studies only), in brief: **Medium** means a clear method with a reasonable sample or comparison; **Low** means a single case, self-reported data or no comparison. No study in the sample was rated High.
- **Deployment:** live, pilot, beta or research deployment means the AI described is actually in use; concept means it is proposed.
- **Advocacy flag:** the author has a commercial or organizational interest in the claim (for example, a vendor describing its own product). Flagged sources are included but not treated as independent.

## 4. Results

### 4.1 Uses of AI in DAO governance [RQ1]

#### Findings

1. **AI appears in all six DAO governance uses, but unevenly.** Voting and delegation (A1) dominates with 26 of 53 sources and most of the empirical work. Drafting and summarizing (A2) has 12 sources, treasury and execution (A5) 10, grants (A4) 7, disputes (A6) 4 and deliberation (A3) 4.
2. **Use is real but early.** Of the 53 sources, 10 describe live use, 5 pilots, 1 a beta and 1 a research deployment; 16 are concepts and 20 are not tied to any deployment. Live or piloted examples include:
    - an AI agent that votes for members on ENS DAO through DeGov (S06; this deployment report carries an advocacy flag still to be checked);
    - AI-assisted review in a Gitcoin grants round run by Token Engineering Commons (S10) and AI copilots for Optimism's retroactive funding reviewers (S09);
    - Deep Funding, where competing AI models propose funding allocations and experts spot-check them (S11);
    - CyberGov's three AI governance agents (S03);
    - AI-facilitated community dialogues in Scroll DAO, which engaged more than 40 delegates with completion rates of 80% and 75.7%, though the AI's summaries needed substantial human review (S46; Low rating, and a co-author is affiliated with Metagov);
    - Kleros's AI juror court in beta (S33).
3. **Grant allocation (A4) is the clearest case of use running ahead of evidence.** Six A4 sources describe live or pilot use (S03, S09, S10, S11, S20, S37), yet the only empirical sources are two Low-rated practitioner accounts: a review of one grants round (S10) and a three-week test of AI delegates voting on treasury funding requests (S03).
4. **The first live test of limits on AI voting power has happened in Arbitrum.** A pool of 7 million ARB in voting power, delegated from the DAO's treasury, switched to voting through AI agents without a new mandate. Delegates objected that the mandate had changed without consent, that the agents' logic was opaque, and that it was unclear who controlled the 187 active agents, where about 18 human voters had taken part before. One delegate wrote: "We don't have a clear understanding of how these agents make decisions, what values guide them, or where to see their voting record." They voted to cut the pool to 100,000 ARB, an amount that "would not put them in a position to swing any vote decisively"; the pool later stopped voting and the delegation was cancelled (S55; [Arbitrum forum](https://forum.arbitrum.foundation/t/rfc-proposal-to-adjust-the-voting-power-of-the-arbitrum-community-pool-ratifying-the-agentic-governance-pivot/29280); Low rating, as a single case).
5. **Most empirical work measures agreement with past human decisions.** Six studies test AI against historical votes or rulings: 3,383 proposals from eight DAOs (S02), 508 Nouns DAO proposals (S23), 102 PowerDAO votes (S25), 259 disputed UMA prediction markets (S31), 99 consumer disputes previously handled by Kleros (S32) and 65 KlimaDAO proposals (S35). They report high agreement (for example, 97% in S35 and 71% to 90% in S31). But agreeing with past outcomes is not the same as making better decisions, and none of these studies observes how AI advice changes what voters or jurors actually do.
6. **The strongest evidence is on control and attribution, not accuracy.** S24 (Medium) shows that when deliberation is separated from execution without a record of who decided what, outcomes cannot be attributed to anyone, even when every transaction is visible.
7. **Security is a new and growing concern.** Security firms describe how an AI governance agent can be compromised by hidden instructions in proposal text (prompt injection) or by manipulated memory and outside data, leading to corrupted votes or irreversible treasury transfers (S40, S47, S52). These are analyses and scenarios, not measured incidents, and both firms behind them sell security services.

#### Conclusions

AI in DAO governance is past the idea stage in voting, grants, deliberation and disputes. The evidence is mostly design proposals and tests of agreement with past decisions. Evidence on what AI does in live governance (to voter behaviour, to who holds power and to the quality of decisions) is almost absent. The Arbitrum case shows that DAOs are starting to set limits on AI in practice before research has said what those limits should be.

### 4.2 DAOs and decentralized mechanisms governing AI [RQ2]

#### Findings

1. **There are two distinct strands.** Collective governance of AI (B1, 9 sources) covers communities governing AI models, data and alignment rules (S14, S15, S19, S34, S38, S43, S44, S49, S54). Decentralized AI networks and agents (B2, 11 sources) covers rules for open networks of agents and the models they run, including agent standards (S16, S17, S18, S26, S27, S33, S39, S41, S48, S50, S53).
2. **B1 has the best experimental evidence in the map.** Two related studies of the Inclusive.AI platform (S15, 177 participants voting on a text-to-image model; S34, 114 participants voting on a political video model in a randomized experiment) find that the voting method and the distribution of voting power change which model update wins and how fair the process feels. Quadratic voting and equal voting power were seen as fairest and helped minority views. The samples differ, and they are treated as two sources from one research programme.
3. **Recent B1 sources are mostly designs for "AI commons".** Proposals cover community ownership and governance of AI as digital commons (S43, S44), tokenized AI models (S49) and on-chain voting on AI alignment rules (S54). None is tested, and S54 promotes its own protocol.
4. **B2 is mostly analysis and stated commitments.** Studies of Bittensor, a decentralized AI network, find no single controller, with influence spread across protocol governance, validators, subnets and capital (S17); a delegates' charter commits signatories to oppose centralized control (S18, advocacy-flagged). One empirical study finds high participation inequality both in the open ERC-8004 discussion and in a corporate agent-protocol process (S27, Medium).
5. **Some authors question whether decentralized AI can be governed by rules at all.** Rules addressed to people and companies may not reach AI agents that run on decentralized infrastructure and resist being switched off (S16, S39). These authors propose limits built into the technology itself.

#### Conclusions

Community governance of AI is better tested in small, designed experiments (B1) than in real decentralized AI networks (B2), where claims about decentralization are largely unmeasured. Most new proposals are designs, not tests.

### 4.3 Governance risks and strength of evidence [RQ3]

#### Findings

1. **Capture, decision quality and loss of oversight are the most often named risks.** Capture (R4) is named in 32 of 53 sources, decision quality (R8) in 31, loss of oversight (R6) in 29 and opacity (R2) in 28. Accountability (R1) and security (R3) are named in 25 each, legitimacy (R5) in 22 and privacy (R7) in 15.
2. **Coverage is broad but shallow.** 61 of 64 cells have at least one source. Three are empty: deliberation × security (A3×R3), deliberation × oversight (A3×R6) and treasury × legitimacy (A5×R5).
3. **Most cells lack adequate evidence.** Of 64 cells, 12 are evidence gaps (no empirical study), 19 have only Low-rated studies, 6 are thin, 3 are discourse gaps and 24 have no gap.
4. **Empirical evidence is concentrated in voting (A1).** A1 has empirical studies in every column except privacy, and three of them are rated Medium (S02, S23, S24). Grant allocation (A4) has two Low-rated studies (S03, S10) across all eight risks, and four of its eight cells have none.
5. **Many cells depend on sources with an interest in the result.** Twenty-eight of 53 sources carry an advocacy flag (13 Yes, 14 Partly, 1 to check). Without them, covered cells fall from 61 to 54, and nine cells lose all their empirical evidence, mostly in disputes (A6) and agent networks (B2). No Medium-rated study is lost, so what is lost is self-reported or vendor material (Annex C).
6. **Studies from other fields mostly challenge optimistic claims.** Of 10 studies from comparable settings, 5 challenge, 3 are mixed and 2 support the idea that AI's benefits would carry over to DAOs. For example, LLM scores of grant applications agreed only weakly with expert scores (rank correlation 0.22; I05); AI summaries showed bias by author status (I06); and failures of web identity certificates came mainly from issuers not following rules, not from broken cryptography (I09). These studies suggest hypotheses only (Annex D).

#### Conclusions

The risks named most often (capture, oversight and decision quality) have little rigorous evidence outside voting. In several rows, the apparent evidence rests on self-reported or vendor sources. The ranked gaps in Annex A show where new evidence would matter most: grant allocation first, then treasury and execution, agent networks, deliberation and AI juries.

### 4.4 Principles proposed, and by whom [RQ4]

#### Findings

1. **Two principles have broad and independent support.** Human final authority, review and override (P01) appears in 26 of 53 sources from eight kinds of authors, and transparency and explainability (P02) in 22 sources from seven.
2. **A second tier is widely shared:** audit trails and decision records (P03, 18 sources), inclusive participation and the right to contest decisions (P14, 17), evaluation and spot-checking of AI outputs (P16, 17), staged autonomy, meaning start small and expand only after testing (P07, 12), and clear roles and accountability (P15, 12).
3. **Practical safeguards are rarer and often come from sellers.** Execution limits such as spending caps, approved address lists and time delays (P06) appear in 6 sources, four of them advocacy-flagged (S36, S40, S47, S53). Treating outside text as data, not instructions (P05), appears in 5. Model and version change control (P21) appears in 3 (S32, S33, S40).
4. **A new principle has emerged: caps on AI's share of governance power (P22).** It was first proposed in S41, which notes that no current DAO bounds the voting power of AI agents; S48 proposes limits on agents' wealth concentration; and the Arbitrum vote (S55) applied such a cap in practice.
5. **Who proposes what.** Academic researchers are the largest group (21 of 53 sources), followed by vendors and builders (11), protocol or DAO teams (6), foundations (4) and individual commentators (4). Ten of the 22 principle themes come from three or fewer kinds of author.
6. **Principles are mostly untested.** No source evaluates whether a principle, once adopted, reduces the risk it targets. The Arbitrum cap (S55) is the closest case, but it records a decision, not its effects.

#### Conclusions

There is enough agreement on human override and transparency to begin setting standards. The practical rules that would make them work (how to cap spending, how to change models safely, how much voting power AI may hold) are written down in only a handful of sources, often by those who sell the solution. This is a practice gap as well as an evidence gap.

### 4.5 Standards coverage and gaps [RQ5]

#### Findings

1. **DAO standards do not address AI.** The DAO interface standard ERC-4824, the COALA DAO Model Law and Wyoming's DUNA Act (a law for decentralized nonprofit associations) do not mention AI. The DUNA Act allows decisions by "reasonable algorithmic means" without requiring human review ([Wyoming SF0050](https://wyoleg.gov/2024/Enroll/SF0050.pdf)). The COALA Model Law addresses accountability and transparency for DAO governance in general, but not for AI.
2. **The only bridge is narrow.** The draft agent registry standard ERC-8004 ([EIP-8004](https://eips.ethereum.org/EIPS/eip-8004)) covers agent identity, reputation and validation, giving partial coverage of 12 cells (voting, treasury and agent networks × accountability, opacity, security and decision quality). The other 52 cells are standards gaps.
3. **General AI frameworks cover most risks but are weakest on the two most specific to DAOs.** NIST AI 600-1, the [OECD AI Principles](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449) and the [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) address accountability, transparency, security and human oversight directly. The EU AI Act, for example, requires that high-risk systems let people override or stop them (Art. 14) and resist attempts to alter their outputs (Art. 15(5)). None directly addresses capture of power (R4) or the participation of affected people in decisions (R5). [ISO/IEC 42001](https://www.iso.org/standard/42001) could be coded only from its public overview, because the full text is paywalled.
4. **The frameworks address the wrong party for DAOs.** General frameworks assign duties to providers, deployers or "AI actors … based on their roles" (OECD 1.5). In a DAO, it is often unclear who the deployer is and who answers for an AI delegate's vote. A legal analysis argues that responsibility follows control and can reach the token holders who vote to govern a protocol an agent uses (S53, law firm, advocacy-flagged). None of the frameworks mentions DAOs or AI agents acting on behalf of people.

#### Conclusions

The standards gap is built into the field: DAO standards ignore AI, and AI standards assume an identifiable organization and say least about capture and legitimacy, two of the risks DAO sources name most.

### 4.6 Is the sample sufficient? [M1]

#### Findings

1. **No new principles are appearing.** The last 14 sources coded (S42 to S55) added no new principle theme, well past the five required. The final batch of 10 added none, below the 5% threshold. The estimate of unseen themes (Chao1) is 22, equal to the 22 observed, because only one theme appears in a single source.
2. **The priority ranking is stable.** Removing the final batch of 10 sources leaves the ten highest-priority gaps unchanged. Eight of 40 scores change by one point, all in drafting and summarizing (A2) because S46 adds a live use, and the rank correlation between the two rankings is 0.98. Removing both expansion batches (20 sources) changes the gap type of 10 cells but keeps 9 of the top 10.
3. **Coverage of cells stopped growing.** The map has covered 61 of 64 cells since the 34th source.
4. **A human check agreed with the AI-drafted codes.** The Principal Researcher re-coded five sources without the theme list and agreed with the codes; no new themes emerged.

#### Conclusions

For this report's purpose (showing where evidence is present or missing and which principles have been proposed), the sample is sufficient: more sources from the same kind of search stopped changing the results. It is not sufficient to say how common AI use is across DAOs or how well it works. These conclusions hold only within the search frame described in Section 5.

## 5. Limitations [All RQs]

1. **The search frame.** Sources were found through English-language web searches. Governance discussion in chat channels (such as Discord and Telegram), in other languages and in private reports is under-represented. The extra batches used to test saturation came from the same kind of search, so they show that this frame is exhausted, not that other channels would add nothing.
2. **Counts are not prevalence.** The map counts what has been written, not what is happening. A use with many sources may be more written about, not more common. Deployment scores in the gap ranking reflect the sample: for example, AI in disputes scores Low because only one source describes a live (beta) system.
3. **Small and uneven sample.** Fifty-three sources is small for 64 cells. Deliberation (A3) and disputes (A6) have only four sources each, so their cell-level findings are fragile.
4. **Weak evidence base.** No study is rated High. Most empirical studies are single cases, self-reported or tests against past decisions. Nine cells lose all their empirical evidence when advocacy-flagged sources are removed.
5. **The estimate of unseen themes is unreliable at small counts.** Chao1 is based on how many themes are seen once or twice; with one theme seen once, small changes in coding can move it.
6. **AI-assisted coding.** An AI research agent drafted the codes and the principle themes while reading. This can make themes look saturated earlier than they are. To check this, the Principal Researcher re-coded five sources without the theme list and agreed with the codes, with no new themes; a check on five sources reduces this risk but does not remove it.
7. **Full-text rule.** Two sources that could be read only in part were dropped, and one comparison study (I02) is included with a few clipped sentences. ISO/IEC 42001 was assessed from its overview only.
8. **Conflict of interest.** The study is run by Metagov. Three sources are Metagov-affiliated (S13, S14, S46). Removing them changes one cell's gap type and none of the top ten gaps.
9. **Scoring rules are a proposal.** The gap-ranking rules (Annex A) were drafted from the coded data and are subject to the Principal Researcher's approval. A coding error in the deployment rule was found and corrected for this version (Annex A).

## 6. Discussion and recommendations

The recommendations are for review. They are grouped by question and by audience.

### 6.1 Uses of AI [RQ1]

1. **Researchers:** move from tests of agreement with past decisions to studies of AI in live governance, for example comparisons of delegated and non-delegated votes, or before-and-after studies, measuring voter behaviour, who holds power and decision quality.
2. **DAO and protocol teams:** report AI use in governance in a consistent way: which model, which decisions, who can override it and with what results. A short disclosure template would make deployments comparable.
3. **Funders:** prioritize evaluation of AI in grant allocation (A4), where several programmes already use AI and evidence is thinnest.

### 6.2 DAOs governing AI [RQ2]

1. **Researchers:** repeat the Inclusive.AI experiments with token-weighted voting and real stakes, and measure decentralization claims in live AI networks using participation and control measures such as those in S17 and S27.
2. **DAO and protocol teams:** attach community governance to longer-lived assets (datasets, model families, registries) rather than single models, which are soon replaced (hypothesis H-B1-2).

### 6.3 Risks and evidence [RQ3]

1. **Researchers:** start with the top-ranked gaps (Annex A): AI in grant allocation across accountability, security, capture, oversight and decision quality; AI voting and privacy; and treasury oversight.
2. **Funders:** require independent evaluation in AI governance pilots, given how much of the dispute and agent-network evidence is self-reported.
3. **All readers:** treat claims of high agreement between AI and humans as weak evidence of good decisions.

### 6.4 Principles [RQ4]

1. **Standards bodies and DAO teams:** start from the agreed principles (human override, transparency) and specify them in practical terms: what must be recorded, who can override and how quickly.
2. **DAO teams:** close the practice gap on execution limits (P06), model change control (P21) and caps on AI voting power (P22). Arbitrum's cut to a voting pool (S55) is an early model; document its rationale and effects.
3. **Researchers:** test whether adopted principles reduce the risks they target.

### 6.5 Standards [RQ5]

1. **DAO standards bodies:** add an AI-use profile to DAO interface and legal standards: disclosure of AI decision roles, human review for decisions by "algorithmic means" and records of who decided what.
2. **Agent standards (ERC-8004 and successors):** extend from identity and validation to limits on authority and accountability for agents acting for token holders.
3. **General AI governance bodies:** clarify how provider and deployer duties apply where no single organization deploys an AI system, and address capture and participation in collectively governed systems.

### 6.6 Research agenda, including transfer from other fields [All RQs]

1. **Evidence:** a staged programme on the top-ranked cells, starting with grants, where use exists and testing is feasible, and treasury execution, where losses can be irreversible.
2. **Standards:** a working group to draft an AI-use profile for DAO standards, using the crosswalk (Annex E) as a baseline.
3. **Transfer from other fields:** the search of other fields was deliberately limited to 10 studies. Seven related fields were considered but not searched (Annex D), including reliance on automated advice, reliability of AI used as an evaluator, financial controls, online dispute resolution, internet standards bodies and data cooperatives. Exploring these fields and testing the ten hypotheses in DAO settings is a core agenda item.
4. **Beyond the search frame:** a targeted look at Discord and Telegram governance channels, and at non-English DAO communities, would show whether the gaps found here hold outside English-language web sources.
5. **Standards check [RQ5]:** decide whether to obtain the full text of ISO/IEC 42001.

## Annexes

### Annex A. Gap ranking [RQ3, RQ5]

**How gaps are scored.** Each gap cell gets three scores, each Low (1), Medium (2) or High (3), and the total runs from 3 to 9. The rules come from protocol Section 9.2 and were applied to the coded data so that every score can be traced.

| Criterion | Rule | Data used |
|---|---|---|
| Deployment prevalence (scored per row) | High: 4 or more sources in the row describe AI that is live, piloted, in beta or in a research deployment; Medium: 2 or 3; Low: 0 or 1 | Coded AI deployment status (inventory column L) |
| Risk severity (per cell) | Uses that can move funds or settle outcomes (A1, A4, A5, A6, B2) crossed with risks that lead to wrong or unaccountable outcomes (R1, R3, R4, R6, R8) are High. Advisory uses (A2, A3, B1) crossed with the other risks (R2, R5, R7) are Low. All others are Medium | Map row and column |
| Gap depth (per cell) | High: no source or no empirical study; Medium: empirical studies exist but none is rated Medium; Low: at least one Medium-rated study | Cell counts and quality ratings |
| Ties | Broken by the priority flag from other fields, then by standards gap over partial coverage, then by cell ID | |

**Correction in this version.** The script that scored deployment prevalence counted a source as deployed if the words "live", "pilot" or "production" appeared anywhere in its deployment field. This wrongly counted S32 (where "production" refers to human jurors) and S41 (which states that no system is deployed). The rule now reads only the coded deployment status. As a result, disputes (A6) drop from Medium to Low prevalence, and A6×R1 and A6×R6 fall from 7 to 6 points (from ranks 10 and 11 in v0.2 to ranks 24 and 25).

**Known limits.** Prevalence reflects the sample, not the field. The severity split is coarse; a privacy failure in an advisory tool can still be serious. The standards gap is used only to break ties, because 52 of 64 cells are standards gaps.

Top 20 of 40 ranked cells. Flag = studies from other fields bear on the cell but no Medium-rated DAO study exists. The full list is in the [gap ranking file](../data/files/gap_ranking.csv).

| Rank | Cell: use × risk | Gap type | Prev. | Sev. | Depth | Total | Flag |
|---|---|---|---|---|---|---|---|
| 1 | A4R1: Grants and funding × Accountability | Evidence gap | H | H | H | 9 |  |
| 2 | A4R4: Grants and funding × Capture | Evidence gap | H | H | H | 9 |  |
| 3 | A4R8: Grants and funding × Decision quality | Weak | H | H | M | 8 | Yes |
| 4 | A5R6: Treasury and execution × Loss of oversight | Evidence gap | M | H | H | 8 | Yes |
| 5 | A5R3: Treasury and execution × Security and manipulation | Evidence gap | M | H | H | 8 | Yes |
| 6 | A5R8: Treasury and execution × Decision quality | Evidence gap | M | H | H | 8 | Yes |
| 7 | A1R7: Voting and delegation × Privacy | Evidence gap | H | M | H | 8 |  |
| 8 | A4R3: Grants and funding × Security and manipulation | Weak | H | H | M | 8 |  |
| 9 | A4R5: Grants and funding × Legitimacy | Evidence gap | H | M | H | 8 |  |
| 10 | A4R6: Grants and funding × Loss of oversight | Weak | H | H | M | 8 |  |
| 11 | A4R7: Grants and funding × Privacy | Evidence gap | H | M | H | 8 |  |
| 12 | B2R1: Decentralized AI networks and agents × Accountability | Weak | M | H | M | 7 | Yes |
| 13 | B2R3: Decentralized AI networks and agents × Security and manipulation | Weak | M | H | M | 7 | Yes |
| 14 | A2R3: Drafting and summarizing × Security and manipulation | Evidence gap | M | M | H | 7 |  |
| 15 | A3R3: Deliberation × Security and manipulation | Discourse gap | M | M | H | 7 |  |
| 16 | A3R6: Deliberation × Loss of oversight | Discourse gap | M | M | H | 7 |  |
| 17 | A4R2: Grants and funding × Opacity | Weak | H | M | M | 7 |  |
| 18 | A5R5: Treasury and execution × Legitimacy | Discourse gap | M | M | H | 7 |  |
| 19 | A5R7: Treasury and execution × Privacy | Evidence gap | M | M | H | 7 |  |
| 20 | B1R6: Collective governance of AI × Loss of oversight | Evidence gap | M | M | H | 7 |  |

**Reading the ranking.** Grant allocation (A4) takes six of the top ten places because it combines live and pilot use, decisions that move money and almost no evidence. Treasury and execution (A5) takes three (oversight, security and decision quality), and voting and delegation privacy (A1×R7) completes the ten. Places 3 to 11 all score 8, so the line between ten and eleven is set by the tie-break rules; A4×R7 is eleventh. The rest of treasury and execution, agent networks (B2) and the empty deliberation cells follow.

### Annex B. Saturation [M1]

| Measure | Result |
|---|---|
| Direct sources coded | 53 (four collection batches of 33, two expansion batches of 10) |
| Sources dropped as partial text | 2 (S01, S21) |
| Principle themes | 22 (P01 to P22) |
| Run of sources with no new theme | 14 (S42 to S55); test requires 5 |
| New themes in the final batch | 0%; test requires less than 5% |
| Chao1 estimate of total themes | 22.0 (observed 22, so 100%); test requires 95% |
| Map cells covered | 61 of 64 |
| Ranking stability without the final batch | Same top 10; 8 of 40 scores up by one point; rank correlation 0.98 |
| Re-coding check by the Principal Researcher | Done: five sources re-coded; codes agreed; no new themes |

### Annex C. Sensitivity analyses [RQ3]

| Analysis | Covered cells | Cells losing all empirical evidence | Medium-rated evidence lost | Reading |
|---|---|---|---|---|
| All 53 sources | 61 | — | — | — |
| Without advocacy-flagged sources (28; 25 remain) | 54 | 9 (A6×R1, R2, R6, R7; B2×R1, R3, R6, R7, R8) | None | Dispute and agent-network findings are fragile; 16 gap types change; 6 of the top 10 stay |
| Without Metagov-affiliated sources (S13, S14, S46) | 61 | 0 | None | Robust: 1 gap type changes; same top 10 |
| Without the final expansion batch (S46 to S55) | 61 | 0 | None | Robust: same top 10; rank correlation 0.98 |
| Without both expansion batches (33 sources) | — | — | None | 10 gap types change; 9 of the top 10 stay |
| Without the distant comparison study (I02) | — | — | — | No change to the map; only hypothesis H-A3-1 rests on it |

### Annex D. Hypotheses from other fields [RQ3, agenda]

These hypotheses come from studies outside DAOs and are to be tested in DAO settings; they are not findings. "Direction" shows whether the outside study supports, challenges or gives a mixed picture of the idea that AI's benefits would carry over to DAOs.

| ID | Source | Key result of the outside study | Cells | Hypothesis (abridged) | Direction |
|---|---|---|---|---|---|
| H-A6-1 | [I01](https://arxiv.org/html/2603.19042) | Judges followed AI risk recommendations 70% of the time, with no change in error rates (randomized trial, N = 1,891) | A6×R1; A6×R6; A6×R8 | Adding AI advice to DAO dispute resolution will change outcomes less than its benchmark accuracy suggests, because human jurors selectively follow or ignore it; evaluations should measure AI-plus-juror outcomes, not AI alone | Mixed |
| H-A3-1 | [I02](https://www.science.org/doi/abs/10.1126/science.adq2852) | 5,734 UK participants preferred AI-written group statements 56% of the time | A3×R5; A3×R8 | AI-written consensus statements could reduce division in DAO forum deliberation, but only where participants act in good faith; under pseudonymity and financial stakes the same mechanism is open to flooding by fake accounts | Supports |
| H-A3-2 | [I03](https://ar5iv.labs.arxiv.org/html/2608.28368) | 42 of 112 Polis conversations could not be reproduced | A3×R2; A3×R5; A3×R8 | In DAO sensemaking tools, convener choices and unreproducible clustering will shape which "consensus" is reported; publishing exports and settings is needed for the result to be auditable | Challenges |
| H-B1-1 | [I04](https://arxiv.org/html/2406.07814) | Input from 1,002 adults produced a model with lower bias and equal capability | B1×R4; B1×R5; B1×R8 | Collective input can measurably change model behaviour without loss of capability, but the effect depends on who is sampled; token-weighted DAO voting and low participation would give a different result | Supports |
| H-A4-1 | [I05](https://www.degruyterbrill.com/document/doi/10.1515/jdis-2026-0048/html) | LLM grant scores agreed weakly with expert scores (rank correlation 0.22) | A4×R8 | LLM screening of DAO grant applications will be weakly aligned with expert judgement and is best limited to triage, with human checks on anything rejected | Challenges |
| H-A2-1 | [I06](https://arxiv.org/html/2604.17247v1) | AI summaries showed bias by author status | A2×R5; A2×R8 | AI summaries of DAO proposals and forum threads may under-represent contributors who appear lower status (for example, new or low-token accounts) | Challenges |
| H-A1-1 | [I07](https://digitalcommons.law.seattleu.edu/cgi/viewcontent.cgi?params=/context/sulr/article/2853/&path_info=008_Matsusaka___Shu_605_634__COLOR_.pdf) | 33% of funds followed proxy advisers automatically but held only 1.5% to 2% of votes | A1×R4; A1×R5; A1×R6 | Delegating DAO votes to AI agents is likely to be common among small holders; where AI-delegated stake is pivotal, a few agent providers gain "kingmaker" power | Mixed |
| H-A5-1 | [I08](https://www.sec.gov/files/algo_trading_report_2020.pdf) | Market circuit breakers reduce extreme price moves | A5×R3; A5×R6; A5×R8 | Hard execution limits and pauses for DAO treasury agents should reduce extreme losses but will trigger most in stress, when many agents may halt together | Mixed |
| H-B2-1 | [I09](https://academic.oup.com/cybersecurity/article/7/1/tyab025/6470936) | Of 557 web certificate incidents, most came from issuers not following rules | B2×R1; B2×R3; B2×R4 | Agent identity and reputation registries such as ERC-8004 will fail mainly through issuers not following rules rather than broken cryptography; public incident logs and credible removal are needed | Challenges |
| H-B1-2 | [I10](https://dl.acm.org/doi/full/10.1145/3715275.3732206) | Only 8.5% of Hugging Face models had any community interaction | B1×R1; B1×R5 | DAOs formed to govern a single AI model may lose participation as models are replaced; governance attached to longer-lived assets is more likely to last | Challenges |

I02 is included with a flag: its full text could be read except for some clipped opening sentences ([author full text](https://www.science.org/stoken/author-tokens/ST-2196/full)).

Fields considered but not searched (leads for the transfer agenda): reliance on automated recommendations (A1); AI summarization of legislation and policy documents (A2); reliability of LLMs used as evaluators (A4); automation in financial internal controls (A5); online dispute resolution platforms (A6); internet and open-source standards bodies (B2); data cooperatives and data trusts (B1).

### Annex E. Standards crosswalk [RQ5]

Yes = addressed directly; Partly = addressed in part; No = not addressed. An asterisk (*) means the standard addresses the risk for DAO governance in general but not for AI use. One read per standard; draft for review.

| Standard | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| [ERC-8004](https://eips.ethereum.org/EIPS/eip-8004) (draft) | Partly | Partly | Partly | No | No | No | No | Partly |
| [ERC-4824](https://eips.ethereum.org/EIPS/eip-4824) | Partly* | Partly* | Partly* | Partly* | Partly* | No | No | Partly* |
| [COALA DAO Model Law](https://coala.global/wp-content/uploads/2022/03/DAO-Model-Law.pdf) | Yes* | Yes* | Partly* | Partly* | Partly* | Partly* | Partly* | Partly* |
| [Wyoming DUNA Act](https://wyoleg.gov/2024/Enroll/SF0050.pdf) | Yes* | Partly* | Partly* | Partly* | Partly* | Partly* | Partly* | Partly* |
| [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) | Yes | Yes | Yes | Partly | Partly | Yes | Yes | Yes |
| [OECD AI Principles](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449) | Yes | Yes | Yes | Partly | Partly | Yes | Yes | Partly |
| [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) | Yes | Yes | Yes | Partly | Partly | Yes (high-risk) | Yes | Yes |
| [ISO/IEC 42001](https://www.iso.org/standard/42001) (overview only) | Partly | Yes | Partly | No | No | No | No | Partly |

Types: ERC-8004 is a draft agent standard; ERC-4824 a DAO interface standard; the COALA DAO Model Law a model law; the Wyoming DUNA Act a statute that permits algorithmic decisions; NIST AI 600-1 an AI risk framework; the OECD AI Principles intergovernmental principles; the EU AI Act a regulation; and ISO/IEC 42001 a management-system standard. Only ERC-8004 and the four AI frameworks mention AI.

The COALA row was revised in this version after the full text was re-read (opacity raised to Yes*, privacy to Partly*). Cell-level detail, obligations and quotations are in the [standards crosswalk](../data/files/standards_crosswalk.csv) and [standards reference set](../data/files/standards_reference_set.csv) files.

### Annex F. The 53 direct sources [All RQs]

Evidence: Emp = empirical (with quality rating), Des = design proposal, Syn = synthesis, Op = opinion, Dep = deployment report. Adv = advocacy flag.

| ID | Title | Author or organization | Date | Evidence | Adv |
|---|---|---|---|---|---|
| S02 | [DAO-AI: Evaluating Collective Decision-Making through Agentic AI in Decentralized Governance](https://arxiv.org/html/2510.21117) | Capponi, Gliozzo, Han, Lee | 27 Oct 2025 | Emp (Medium) |  |
| S03 | [Cybergov: What I learned running three AI agents as blockchain governance delegates](https://karimjedda.com/cybergov-what-i-learned-running-three-ai-agents-as-blockchain-governance-delegates/) | Karim Jedda | Not stated | Emp (Low) |  |
| S04 | [Agentic Governance Initiative (AGI)](https://forum.arbitrum.foundation/t/agentic-governance-initiative-agi/29244/1) | EventHorizonDAO (Arbitrum DAO forum) | 19 May 2025 | Des | Yes |
| S05 | [Open Discussion: AI Tooling for Governance via Tally](https://forum.arbitrum.foundation/t/open-discussion-ai-tooling-for-governance-via-tally/27321) | 0xAlecJames (ORA) and commenters, Arbitrum DAO forum | 28 Oct 2024 | Des | Yes |
| S06 | [ENS DAO is Now Live on DeGov](https://discuss.ens.domains/t/ens-dao-is-now-live-on-degov/21404) | passionn (ENS forum) | 10 Sep 2025 | Dep | Check |
| S07 | [How AI Is Reshaping the Role of DAO Delegates](https://stablelab.xyz/blog/how-ai-is-reshaping-the-role-of-dao-delegates) | StableLab | 22 Sep 2025 | Op | Partly |
| S08 | [AI Agents in DAOs: What Should Be the Boundary of Agent Authority?](https://ethereum-magicians.org/t/ai-agents-in-daos-what-should-be-the-boundary-of-agent-authority/30564) | MconnectDAO (Ethereum Magicians) | 1 Dec 2026 | Des |  |
| S09 | [AI Copilots for Optimism RetroPGF](https://gov.optimism.io/t/ai-copilots-for-optimism-retropgf/7636/1) | akrtws and rororowyourboat (Token Engineering Academy, … | 9 Feb 2024 | Des | Partly |
| S10 | [GG23 Token Engineering the Superchain Part 2: A Retrospective](https://gitcoin.co/case-studies/gg23-token-engineering-superchain-part-2-retrospective) | natesuits (Token Engineering Commons), via Gitcoin | 14 Jun 2025 | Emp (Low) | Partly |
| S11 | [Deep Funding: A Visual Guide in 3 Easy Steps](https://gitcoin.co/research/deep-funding-visual-guide) | Kevin Owocki (Gitcoin) | 4 Mar 2026 | Des | Partly |
| S12 | [Harmonica: open-source AI agents for sensemaking and deliberation](https://opencollective.com/harmonica) | Harmonica (Open Collective page) | Not stated | Emp (Low) | Yes |
| S13 | [AI Governance Agents (gov/acc solution entry)](https://gov-acc.metagov.org/solutions/AI-Governance-Agents) | Metagov gov/acc (author not stated) | Not stated | Syn |  |
| S14 | [Collective Governance for AI: Points of Intervention](https://metagov.org/cg-ai/) | Nathan Schneider (ed.) with Metagov contributors incl. … | Nov 2025 | Syn |  |
| S15 | [Democratic governance through DAO-based deliberation and voting for inclusive decision making in AI models](https://www.nature.com/articles/s41598-026-40180-8) | Sharma, Potter, Park, Liu, Huang, Liu, Song, Hancock, … | 3 Mar 2026 | Emp (Medium) |  |
| S16 | [Is Decentralized AI Governable? From Regulative Policy to Constitutive Protocol](https://arxiv.org/html/2605.24538) | Botao 'Amber' Hu, Helena Rong | 23 May 2026 | Syn |  |
| S17 | [Who Controls Bittensor?](https://www.tao.media/who-controls-bittensor/) | Tristan Hillerich (TAO Media) | 21 Sep 2026 | Syn | Partly |
| S18 | [The Bittensor Delegates Charter](https://charter.bittensor.com/) | Opentensor Foundation and co-signing entities | Not stated | Op | Yes |
| S19 | [The promise and challenges of crypto + AI applications](https://vitalik.eth.limo/general/2024/01/30/cryptoai.html) | Vitalik Buterin | 30 Jan 2024 | Des |  |
| S20 | [AI as the engine, humans as the steering wheel](https://vitalik.eth.limo/general/2025/02/28/aihumans.html) | Vitalik Buterin | 28 Feb 2025 | Des |  |
| S22 | [When AI Runs Your DAO It Inherits All Your Worst Habits](https://daotimes.com/when-ai-runs-your-dao-it-inherits-all-your-worst-habits/) | Jamie Larson (DAO Times) | 18 Feb 2026 | Emp (Low) |  |
| S23 | [Assisted Governance with LLM-based Algorithmic Committees: Reliability, Systematic Divergence, and a Tiered-Trust Workflow](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5569238) | Chao Wang (SSRN) | 16 Oct 2025 | Emp (Medium) |  |
| S24 | [Structural limits of decision attribution in modular automated governance systems](https://onlinelibrary.wiley.com/doi/full/10.1002/aaai.70101) | Manuele Tele Junior Fernandez (AI Magazine, Wiley) | 7 Oct 2026 | Emp (Medium) |  |
| S25 | [QOC DAO: Stepwise Development Towards an AI Driven DAO](https://arxiv.org/html/2511.08641) | Marc Jansen, Christophe Verdot (arXiv) | Not stated | Emp (Low) | Partly |
| S26 | [Decentralized Governance of AI Agents (ETHOS)](https://arxiv.org/html/2412.17114) | Chaffer, von Goins II, Cotlage, Okusanya, Goldston (arXiv) | 24 Dec 2024 | Des | Partly |
| S27 | [Agentic Analysis for Agentic Infrastructure: An LLM-Powered Pipeline for Comparative Governance of DAO and Corporate AI Protocols](https://arxiv.org/html/2606.26203) | Yutian Wang, Luyao Zhang (Duke Kunshan) | 24 Jun 2026 | Emp (Medium) |  |
| S28 | [Autonomous Agents on Blockchains: Standards, Execution Models, and Trust Boundaries](https://arxiv.org/html/2601.04583v1) | Saad Alqithami (arXiv) | 8 Jan 2026 | Syn |  |
| S29 | [SoK: Security and Privacy of AI Agents for Blockchain](https://cris.unibo.it/retrieve/handle/11585/1037262/92c65bca-622f-4494-9141-eb603556ef4d/AI_Agents_for_Blockchain.pdf) | Romandini, Mazzocca, Otsuki, Montanari (Univ. Bologna) | 2025 | Syn |  |
| S30 | [Three Stages of AI Governance](https://rettig.substack.com/p/three-stages-of-ai-governance) | Lane Rettig (NEAR Foundation; Head of Research per his … | 2 Feb 2025 | Des | Partly |
| S31 | [Can LLMs Help Decentralized Dispute Arbitration? A Case Study of UMA-Resolved Markets on Polymarket](https://arxiv.org/html/2604.15674v1) | Junhao Wen, Juncen Zhou, Junjie Huang (Southwest … | 17 Apr 2026 | Emp (Medium) |  |
| S32 | [The New Arbitrator-Selection Problem in the Age of AI: Choosing Which Model Decides Your Dispute](https://legalblogs.wolterskluwer.com/arbitration-blog/the-new-arbitrator-selection-problem-in-the-age-of-ai-choosing-which-model-decides-your-dispute/) | Federico Ast, William George, Robert Dean (Kleros), … | 22 Jul 2026 | Emp (Low) | Partly |
| S33 | [Kleros Live Stream, 26 August 2026: a dispute was filed during the call and five agents ruled it before it ended](https://blog.kleros.io/kleros-live-stream-26-august-2026-a-dispute-was-filed-during-the-call-and-five-agents-ruled-it-before-it-ended/) | Kleros (no byline; speakers include Federico Ast, … | 26 Aug 2026 | Emp (Low) | Yes |
| S34 | [Aligning AI with Public Values: Deliberation and Decision-Making for Governing Multimodal LLMs in Political Video Analysis](https://arxiv.org/html/2410.01817v2) | Tanusree Sharma, Yujin Potter, Zachary Kilhoffer, Yun … | 22 Jul 2025 | Emp (Medium) |  |
| S35 | [Intelligent Decentralized Governance: A Case Study of KlimaDAO Decision-Making](https://www.mdpi.com/2079-9292/14/12/2462) | Jun-Hao Chen, Chia-Wei Hsu, Yun-Cheng Tsai (National … | 17 Jun 2025 | Emp (Low) |  |
| S36 | [AI Agents & Realms](https://docs.realms.today/developer-resources/ai-agents-and-realms) | Realms (documentation; no author) | Not stated | Des | Partly |
| S37 | [AI Agents and Public Goods: The Emerging Agentic Economy](https://gitcoin.co/research/ai-agents-and-public-goods-the-emerging-agentic-economy) | Kevin Owocki (Gitcoin) | 5 Mar 2026 | Syn | Partly |
| S38 | [Overcoming Algocracy: AI, Blockchain and Crowdsourcing for Designing Better Dispute Systems](http://americanbar.org/groups/dispute_resolution/resources/just-resolutions/2023-november/ai-blockchain-crowdsourcing-designing-better-dispute-systems/) | Federico Ast (Kleros), ABA Just Resolutions | 30 Nov 2023 | Des | Yes |
| S39 | [Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI](https://arxiv.org/html/2602.14951) | Botao Amber Hu (Oxford), Helena Rong (NYU Shanghai) | 16 Feb 2026 | Syn |  |
| S40 | [Agentic DeFi security: when AI agents control treasury, trading, and liquidations](https://www.zealynx.io/research/adversarial-security/agentic-defi-security) | M3D (Zealynx) | 1 Jun 2026 | Syn | Yes |
| S41 | [Toward Web 4.0: Bidirectional Trust between AI Agents and Blockchain](https://arxiv.org/html/2605.08922v1) | Yunfeng Xia, Chao Li et al. (Beijing Jiaotong University … | 9 May 2026 | Syn |  |
| S42 | [User Scenario, Use Case Analysis, and Wireframe Design for MosslandAI's AI-DAO-Summarization Project](https://github.com/MosslandOpenDevs/MosslandAI/blob/main/AI-DAO-Summarization/Optimizing_AI_Agent_DAO_User_Interface/MosslandAI_AI_DAO_Summarization_Use_Cases.md) | Mossland Lab | 12 Feb 2025 | Des | Yes |
| S43 | [Digital commons governance in the era of AI: Blockchain, tokenization, and institutional design](https://iacis.org/iis/2026/1_iis_2026_335-355.pdf) | Seung C. Lee (University of Minnesota Duluth) | 2026 | Syn |  |
| S44 | [Governing the large language model commons: using digital assets to endow intellectual property rights](https://www.cambridge.org/core/journals/journal-of-institutional-economics/article/governing-the-large-language-model-commons-using-digital-assets-to-endow-intellectual-property-rights/313C81710DF6534058928096B3F139B2) | Christos A. Makridis, Joshua D. Ammons | 15 May 2025 | Des |  |
| S45 | [Generating Proposals for DAOs using LLM: An Experiment](https://www.linumlabs.com/articles/generating-proposals-for-daos-using-llm-an-experiment) | Merna Moustafa (Linum Labs) | 30 Jun 2023 | Emp (Low) | Partly |
| S46 | [Co-Creation Cycle #3 - Final Report: Org Design Through AI-Facilitated Deliberation](https://forum.scroll.io/t/co-creation-cycle-3-final-report/1254) | Artem Zhiganov, Harry Eastham, Eugene Leventhal, Jamilya … | Sep 2025 | Emp (Low) | Partly |
| S47 | [Prompt Injection (Blockchain Security Glossary)](https://www.zealynx.io/glossary/prompt-injection) | Zealynx (no individual author) | Not stated | Syn | Yes |
| S48 | [The Agent Economy: A Blockchain-Based Foundation for Autonomous AI Agents](https://arxiv.org/html/2602.14219) | Minghui Xu (Shandong University; Quan Cheng Laboratory) | Feb 2026 | Des |  |
| S49 | [Tokenized AI Models: Can You Own a Slice of Open Source Intelligence?](https://toktimes.com/tokenized-ai-models-can-you-own-a-slice-of-open-source-intelligence/) | TokTimes (author not stated) | Not stated | Syn |  |
| S50 | [Markets for better decisions (Futarchy Labs documentation)](https://docs.futarchy.fi/) | Futarchy Labs | Not stated | Des | Yes |
| S51 | [Pre-Proposal: An Annual Practice for Collective Sensemaking in ArbitrumDAO](https://forum.arbitrum.foundation/t/pre-proposal-an-annual-practice-for-collective-sensemaking-in-arbitrumdao/30184) | Arbitrum forum (author not identified) | Not stated | Des |  |
| S52 | [Context Manipulation: A Red Team Guide to Attacking Web3 AI Agents](https://redasgard.com/blog/context-manipulation-web3-ai-agents) | Red Asgard Security Team | 15 Dec 2025 | Syn | Yes |
| S53 | [Who Is Liable When an AI Agent Loses Your Money?](https://astraea.law/insights/who-is-liable-when-ai-agents-lose-money) | Chanté Eliaszadeh, Brandon Orewyler (Astraea Counsel APC) | Jul 2026 | Op | Yes |
| S54 | [GNOZACULAR: The Open Alignment Layer for AI](https://github.com/gnozacular/gnozacular-network) | gnozacular (GitHub project) | Not stated | Des | Yes |
| S55 | [(RFC) Proposal to Adjust the Voting Power of the Arbitrum Community Pool & Ratifying the Agentic Governance Pivot (full thread, pages 1-4)](https://forum.arbitrum.foundation/t/rfc-proposal-to-adjust-the-voting-power-of-the-arbitrum-community-pool-ratifying-the-agentic-governance-pivot/29280) | Sinkas (L2BEAT), with responses from Arbitrum delegates … | 22 May 2025 - 2026 | Emp (Low) | Partly |

### Annex G. Glossary [All RQs]

| Term | Meaning |
|---|---|
| Advocacy flag | A mark that the author has a commercial or organizational interest in the claim |
| Agent (AI agent) | An AI system that takes actions, such as voting or sending funds, not only answering questions |
| ARB | The governance token of Arbitrum DAO; holding or being delegated ARB gives voting power |
| Chao1 | A statistical estimate of how many themes exist in total, including ones not yet seen, based on how many were seen once or twice |
| DAO | Decentralized autonomous organization: an online organization whose members decide together, usually by token voting, with rules and funds partly managed by blockchain software |
| Delegate | A member who votes on behalf of others who have lent them their voting power |
| Deployment status | Whether the AI described is live, piloted, in beta, in a research deployment or only proposed |
| Discourse gap | A cell no source discusses |
| ERC / EIP | Ethereum technical standards (Ethereum Request for Comments / Ethereum Improvement Proposal) |
| Evidence gap | A cell that is discussed but has no empirical study |
| Evidence gap map | A table showing where evidence exists and where it is missing, across uses and risks |
| Grey literature | Writing not published in peer-reviewed journals, such as forum posts, reports and preprints |
| LLM | Large language model, the kind of AI behind chat assistants |
| Prompt injection | Hidden instructions placed in text an AI reads, such as a proposal, to make it act against its users |
| Quadratic voting | A voting method in which each additional vote on the same question costs more, reducing the influence of large holders |
| Rank correlation | A measure from −1 to 1 of how similar two rankings are; 1 means identical order |
| Saturation | The point at which reading more sources stops producing new themes |
| Token-weighted voting | Voting in which each token counts as one vote, so larger holders have more say |
| Treasury | The funds a DAO holds and controls |

### Annex H. Changes from the interim report (v0.2) [All RQs]

1. The sample grows from 35 to 53 direct sources, after two expansion batches. S01 and S21 are dropped because only part of their text could be read.
2. A new principle theme, caps on AI's share of governance power (P22), is added.
3. The comparison study I02 is restored with a flag, and hypothesis H-A3-1 with it.
4. The deployment-prevalence rule in the gap ranking is corrected (Annex A).
5. The COALA crosswalk row is revised after a full re-read.
6. New sections: key findings at a glance, how to read the map, limitations, the source list and a glossary.
