# Ideas for later lessons

The book explains the ML inside an LLM. The core ends with a tiny model on the page that the reader trains on a short text and that writes next words: the same parts as a real LLM, only smaller (agreed 2026-12-08).

No libraries: every idea is shown in plain Python with lists and loops, and the widgets run it in the browser. Libraries like PyTorch add speed and automatic gradients, not ideas. At most, an optional box maps our code to PyTorch line by line, so nanoGPT-style code stops looking scary.

## Core (ML)
- Lessons 7–8 (approved 2026-12-11). Lessons 1–6 stay. Nothing is "forgotten": the die and the roll stay (an LLM outputs a die every step), embeddings stay, counts become the right answers.
  - 7: borrowing gives the lynx a copy of the cat die and ignores its own embedding. People write a rule with a gap (`n = one number of the embedding`); the counted cat and dog dice are the right answers, and the number with the smallest loss (aggression) fills the gap. The lynx gets a die of its own.
  - 8: a text with hunts/runs and bites/licks sentences; the lynx only hunts or runs. Training starts every aggression at 5 and nudges it ±1 to lower the loss; it ends at the numbers we typed. Payoff: the lynx gets a bites die though the text never says it bites, which counting can't do.
- Rerun a covered idea on a new example (spam emails or similar), this time using the ML terms from the start. Maybe a bit harder.
- Vectors, vector embeddings, arithmetic on vectors.
- Temperature: lesson 9, short, right after 7–8. Reuse the die from lesson 5; frame it as a knob on the computed die (in an LLM it acts on the scores before they become the die).
- Multi-token prediction, mixture of experts.
- How to measure the distance between two long vectors. Start from Emil's guess (subtract element by element, add up) and show why negatives cancel; then squares (`dist`), and the dot product / cosine that LLMs actually use.
- Why it's fast: the model file is a big table of numbers, finding a word's embedding is just reading row N, and an LLM doesn't search for similar words. Every step is plain multiplications and additions, billions of them, done in parallel on a GPU. Not a database. Vector databases with indexes are a different tool (RAG).

## Out of scope for now (builder topics, not ML; maybe a separate book)
Keep only what follows from the mechanism: the context window is the text before the gap, and a tool call is just text the model writes.
- Context, context window.
- API calls, the OpenAI API format.
- Tool calling, structured output, streaming.
- Running and configuring local LLMs, vLLM.
