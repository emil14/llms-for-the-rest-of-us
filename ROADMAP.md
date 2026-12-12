# Ideas for later lessons

The book explains the ML inside an LLM. The core ends with a tiny model on the page that the reader trains on a short text and that writes next words: the same parts as a real LLM, only smaller (agreed 2026-12-08).

The level: like an application programmer's understanding of CPU, memory and the OS. Solid fundamentals of how an LLM works, not how to train one in practice (libraries, best practices).

No libraries: every idea is shown in plain Python with lists and loops, and the widgets run it in the browser. Libraries like PyTorch add speed and automatic gradients, not ideas. At most, an optional box maps our code to PyTorch line by line, so nanoGPT-style code stops looking scary.

## Core (ML)
- Lessons 7–8 (approved 2026-12-11). Lessons 1–6 stay. Nothing is "forgotten": the die and the roll stay (an LLM outputs a die every step), embeddings stay, counts become the right answers.
  - 7: borrowing gives the lynx a copy of the cat die and ignores its own embedding. People write a rule with a gap (`n = one number of the embedding`); the counted cat and dog dice are the right answers, and the number with the smallest loss (aggression) fills the gap. The lynx gets a die of its own.
  - 8 (live 2026-12-12, revised after the pre-review): why typing embeddings fails (GPT-2 has ~38 million numbers with no names). A text with hunts/runs and bites/licks sentences, counted separately: cat 6/6, dog 3/2, the lynx only hunts/runs (8), the hamster only bites/licks (1). Missing dice are drawn as `?` faces; "why not just say never?" motivates filling them, with our guess that aggression drives biting. Typed `aggression` values are erased first (a table with `?`). Training tries every aggression 0–10 per animal and keeps the first with the smallest loss (bars like lesson 2's sweep, a rule-vs-text die card with framed differing faces). The dog's 2 and 3 tie at loss 1; the typed 4 gives 3. `bite_die` code appears only when filling the holes. Payoff: the lynx bites more than the cat (borrowing would copy the cat), the hamster hunts less than the dog. Ending: who decided what; 60 sentences became 4 numbers; an LLM keeps parameters, not text.
- Rerun a covered idea on a new example (spam emails or similar), this time using the ML terms from the start. Maybe a bit harder.
- Vectors, vector embeddings, arithmetic on vectors.
- The rules are parameters too (after temperature): people write only the shape (multiply and add); training finds which embedding numbers a rule uses and how much, together with the embeddings. Lesson 7's `0 × size + 0 × speed + 1 × aggression` is the hook. Answers Emil's recurring "who picks the number the rule looks at?". Hook: the old "AI is just a bunch of ifs" meme. Old AI was rules people wrote; in an LLM, training finds the rules.
- Name the Transformer once attention and matrices are in place: embeddings + attention + multiply-and-add rules, repeated in layers. That's the "T" in GPT.
- Attention: an LLM looks at the whole text before the gap, not only the previous word ("the cat … <a word like runs>"). Needed for the tiny model at the end of the core.
- Matrices: the embedding table is a matrix (a row per word); many multiply-and-add rules at once is matrix multiplication, which is what GPUs do fast. Flat storage in memory is the same matrix. Show how big real ones are (768–16k numbers per token, 50k–200k tokens) and a picture of one long embedding.
- Optional sidebar: why "neural network", what a "neuron" is here (one multiply-and-add plus a bend), and why parameters compare to synapses (~100 trillion), not neurons (~86 billion).
- A sidebar on the word "prediction": an LLM "predicts" the next word only in the sense of giving a die for it; nothing about the future.
- One die over the whole vocabulary: a die with 10–100 faces (later thousands), one face per possible next word, maybe drawn in 3D. Good near temperature.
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
