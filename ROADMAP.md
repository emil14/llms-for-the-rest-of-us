# Ideas for later lessons

The book explains the ML inside an LLM. The core ends with a tiny model on the page that the reader trains on a short text and that writes next words: the same parts as a real LLM, only smaller (agreed 2026-12-08).

No libraries: every idea is shown in plain Python with lists and loops, and the widgets run it in the browser. Libraries like PyTorch add speed and automatic gradients, not ideas. At most, an optional box maps our code to PyTorch line by line, so nanoGPT-style code stops looking scary.

## Core (ML)
- Approved arc for lessons 7–8 (2026-12-08). Lessons 1–6 stay. Nothing is "forgotten": the die and the roll stay (an LLM outputs a die every step), embeddings stay, counts become the check.
  - 7: problem: a fox sits between cat and dog, and borrowing copies one die whole. Fix: compute the die with a formula from the lesson 6 embedding (`hunts faces = aggression`). People write the formula, like `t > X` in lesson 1. Only the source of the die changes. Don't mention "nobody types embeddings" here.
  - 8: training picks the numbers from text, moving each until its die matches the counts from lesson 4. It knows nothing about "aggression", so the number becomes "how often it hunts".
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
