# Ideas for later lessons

Core first: understand the LLM itself (the ML part). Applied topics come near the end.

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

## Applied (near the end)
- Context, context window.
- API calls, the OpenAI API format.
- Tool calling, structured output, streaming.
- Running and configuring local LLMs, vLLM.
