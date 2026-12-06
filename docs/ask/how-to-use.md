# How to use Ask the Map and Ask the Report

The site has two question boxes. They answer different kinds of question.

| | Ask the Map | Ask the Report |
|---|---|---|
| Answers from | The coded map data: 53 sources, 64 cells, the gap ranking and the studies from other fields | The text of the results report |
| Best for | Counts, cells, sources, gaps and principles | Findings, conclusions, recommendations, methods and limits |
| Example | "What evidence is there on AI reviewing grants?" | "What should DAOs do before letting AI review grants?" |
| What you get | A short answer with a list of sources and links | The best-matching report passages, each linked to its section |

## Good questions for Ask the Map

- **A cell:** use a code such as `A4R1` or `A5 R6`, or name a use and a risk: "AI jurors and security".
- **A row or a column:** "What about treasury?", "privacy".
- **A source:** "Tell me about S24" or "I03" (I numbers are studies from other fields).
- **Priorities:** "Which gaps matter most?", "top 5 gaps".
- **Gap types:** "Which cells have no sources?", "Show evidence gaps".
- **Principles:** "Who proposes human override?", "P06", "What principles are proposed?"
- **Counts:** "How many empirical studies?", "How many live deployments?"
- **Terms:** "What is an evidence gap?"

If the question does not match a cell, row, risk or source, Ask the Map lists the sources whose titles or key claims best match your words, and says so.

## Good questions for Ask the Report

- Ask about conclusions and advice: "What should standard-setters do first?"
- Ask about the method and its limits: "Is the sample big enough?", "How was AI used in this research?"
- Use the question filter to stay within one research question (RQ1 to RQ5), the sample-sufficiency check (M1) or the research agenda.

Ask the Report does not write a new answer. It shows the report's own words, so read the linked section for context.

## What Ask cannot do

- It cannot go beyond the map and the report. It does not search the web.
- It does not judge whether a tool or DAO is safe. The map shows how much evidence exists, not whether a practice works.
- Code answers follow fixed patterns, so an unusual wording may not be recognized. Try a code (such as `A4R1` or `S24`) or a simpler phrase.

## Optional: use your own AI key

Both boxes can use an AI model to rewrite the answer in plain prose. This is optional; the code answers work without it.

1. Open "Optional: use your own AI key" under either box.
2. Choose a provider (OpenAI, Anthropic or OpenRouter), and optionally a model.
3. Paste your API key. It stays in this page's memory only. It is not saved, not sent to this site and is forgotten when you close or reload the page. It is sent only to the provider you choose.
4. Ask as usual.

The AI sees only the records the code found for your question. Its answer is then checked: every source or cell it cites must be among those records, and every number must appear in them. If a check fails, the AI answer is not shown and the code answer is shown instead, with the reason. Calls are billed to your own account by the provider.

## Using your own assistant

You can also download the data and give it to an AI assistant of your choice: [map-data.json](../map/map-data.json) (the map) and [report.json](files/report.json) (the report, split into passages). Ask the assistant to cite source IDs and section names, and check its answers against the map.
