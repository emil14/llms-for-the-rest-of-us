# Ideas for later lessons

Core first: understand the LLM itself (the ML part). Applied topics come near the end.

## Core (ML)
- Rerun a covered idea on a new example (spam emails or similar), this time using the ML terms from the start. Maybe a bit harder.
- Vectors, vector embeddings, arithmetic on vectors.
- Temperature, after sampling has had time to sink in. Reuse the die from lesson 5.
- Multi-token prediction, mixture of experts.
- How to measure the distance between two long vectors. Start from Emil's guess (subtract element by element, add up) and show why negatives cancel; then squares (`dist`), and the dot product / cosine that LLMs actually use.
- Why it's fast: the model file is a big table of numbers, finding a word's embedding is just reading row N, and an LLM doesn't search for similar words. Every step is plain multiplications and additions, billions of them, done in parallel on a GPU. Not a database. Vector databases with indexes are a different tool (RAG).

## Applied (near the end)
- Context, context window.
- API calls, the OpenAI API format.
- Tool calling, structured output, streaming.
- Running and configuring local LLMs, vLLM.
