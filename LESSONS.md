# Lessons index

Check this before writing or reviewing a lesson: terms, names, data, widgets and references must match what earlier lessons show. Data lives in `src/lib/threshold.ts` (lesson 1–2), `src/lib/bigram.ts` (3–7), `src/lib/animals.ts` (6–8), `src/lib/dieCard.ts` (7–8).

## 1. Pick a number
- Slug `01-pick-a-number`. Reader learns: a program has a number nobody wrote by hand, picked so the examples come out right.
- **Terms introduced**: **parameter** (a number in the program that nobody wrote by hand), **training data** (the examples with known answers), **training** (picking `X` so the program gets the examples right).
- **Example data**: temperatures with right answers: 15° not hot, 22° not hot, 28° hot, 33° hot. Any `X` from 22 to 27 works.
- **Code names**: `temperature`, `X`; program `if temperature > X: print("hot") else: print("not hot")`.
- **Widgets**:
  - `Threshold`: slider `X` 10–35 (starts at 10). One card per example: `28°`, `28 > X? yes/no`, "program: hot", "should be: hot", ✓/✗. Card border blue (✓) / orange (✗). Score "All 4 correct ✓" or "n of 4 correct".
  - `ThresholdAnswer`: "Your X:" input; feedback names the first wrong example (`` `22 > 20`? yes → program says "hot", should be "not hot" ``).
- **Questions**: What `X` did you get? (any 22–27). Is it the only `X` that works? → No (22 to 27).
- **Ends with**: the three terms. No explicit hand-off.

## 2. Let the computer pick
- Slug `02-let-the-computer-pick`. Reader learns: the computer tries every `X` and keeps the one with the fewest mistakes.
- **Terms introduced**: **loss** (the number of mistakes for one `X`). Training = finding the `X` with the smallest loss.
- **Example data**: same four examples. `X = 10` → 2 mistakes; `X = 24` → 0; `X = 30` → 1 (28° is hot). 22–27 give 0. Test temperature 25°: hot with `X = 22`, not hot with `X = 27`.
- **Code names**: `X`.
- **Widgets**:
  - `Cards x={10}` / `Cards x={24}`: the lesson 1 cards for a fixed `X`.
  - `Sweep`: button "Try every X" animates `X` = 10…35, bar chart "mistakes" (orange bars, 0 = thin blue bar), then click a bar to see its cards. Reused in lesson 8 inside "Remind me: lesson 2's widget".
- **Questions**: mistakes at `X = 10` → 2; at `X = 24` → 0; bar at `X = 30` → 1; with `X = 22`, is 25° hot → Yes; with `X = 27` → No.
- **Ends with**: trying every value works for one number; an LLM has billions, "it needs a smarter way. That comes later."

## 3. Where do the right answers come from?
- Slug `03-where-answers-come-from`. Reader learns: in any text, the next word is a right answer, so nobody has to label it.
- **Terms introduced**: **labels** (right answers written by people), **labeling** (writing them). Reminded: parameter, loss ("roughly, how often it guesses wrong"), training data.
- **Example data**: lesson 1 table (15/22/28/33). Spam click = labeling. `Happy birthday to ___` → you. Sentence "The cat sat on the mat" → 5 examples. Program that always says "the" → 4 mistakes (right once: after "The cat sat on").
- **Scale facts**: "An LLM learns from trillions of words"; "parameters too, only billions of them".
- **Code names**: none new.
- **Widgets**: `NextWord` (slider over the sentence; words before the box blue, answer boxed dashed blue, later words muted; rows `n | The cat ___ | → sat`). `NextWord sentence="" editable` (reader types a sentence, "Show examples", "Edit sentence", own NumberAnswer). `NextWord guess="the"` (rows `program: the | right: sat | ✓/✗`, blue/orange borders).
- **Questions**: lesson 1 `X` is a → parameter; lesson 2 mistakes → loss; who decided 22° is not hot → A person; Happy birthday → you; examples from the sentence → 5; who labeled them → Nobody: the next word is the answer; your sentence → count; "always the" mistakes → 4.
- **Ends with**: an LLM is a program with parameters that guesses the next word; training changes parameters to make the loss smaller, like `X` in lesson 2.

## 4. Count what comes next
- Slug `04-count-what-comes-next`. Reader learns: a program reads text, counts which word follows which, and guesses the biggest count.
- **Terms introduced**: **bigram model** (guesses from the last word only; bigram = a pair of words). Bolded again as reminders: **parameters** (the counts), **training** (reading text to get them).
- **Example data**: `TRAINING_TEXT` (used in 4–7): "The cat sat on the rug." / "The cat sat on the sofa." / "The dog sat on the mat." → 15 pairs. Counts (first-seen order): `the`: cat ×2, rug ×1, sofa ×1, dog ×1, mat ×1; `cat`: sat ×2; `sat`: on ×3; `on`: the ×3; `dog`: sat ×1. Words lower-cased.
- On "The cat sat on the mat": 1 mistake (last row says cat, right is mat). Loss 4 → 1.
- **Code names**: `counts`, `read(text)`, `pairs(text)`, `word`, `next_word`, `counts[word][next_word] += 1`, `guess(text)`, `last_word = text.split()[-1]`, `biggest_count(counts[last_word])`.
- **Widgets**:
  - `PairCounts`: slider "Pairs read"; read words blue, current pair in a dashed blue box, table `word | what came next` with cells like `cat ×2`, new cell boxed.
  - `NextWord learned`: guess rows with the last word underlined; gray lookup box "Row i: the last word is the. In the text, after “the” came: … Biggest count: cat." Hover a row to see it.
- **Questions**: "always the" 4 mistakes is its → loss; who labeled → Nobody; `guess` after "the" → cat; mistakes now → 1; why "cat" in last row → It only looks at the last word, “the”.
- **Ends with**: an LLM looks at all the text before the gap, not just the last word.

## 5. Roll the dice
- Slug `05-roll-the-dice`. Reader learns: instead of the biggest count, roll a die weighted by the counts.
- **Terms introduced**: **probability** (a chance written as a number: count / row total, `2 / 6`), **sampling** (picking a word at random using those chances). Reminded: parameters.
- **Example data**: greedy loop "The cat sat on the cat sat on the cat…". Die for `the` = 6 faces `cat, cat, rug, sofa, dog, mat`; `cat` = 2-sided coin `sat, sat`. Chance of `cat` = 2 of 6. New sentence example: "The cat sat on the mat".
- **Code names**: `dice` (dict word → list of faces), `from random import choice`, `last_word`, `die = dice[last_word]`, `next_word = choice(die)`.
- **Widgets**:
  - `Dice`: lesson 4 table with the biggest count bold, then `SamplingSolids batchRolls` (3D 6-sided die for `the`, 3D coin for `cat`; drag or arrow keys; "Roll the die", "Roll 100 times", "Flip the coin"), tally table "Roll results after `the`".
  - `Writer`: shows the training text, "Write a sentence" starts from `The cat`; step rows `last word | die faces (hit outlined) | add`; tags "★ new", "in the text", "cut off" (12-word limit); list "All attempts".
- **Questions**: counts are → parameters; after "the" lesson 4 says → cat; chance of `cat` → 2 of 6; can it write a sentence not in the text → Yes.
- **Ends with**: an LLM uses probabilities to sample its next piece of text; that's why the same question can get different answers.

## 6. Never seen a lynx
- Slug `06-never-seen-a-lynx`. Reader learns: words as lists of numbers; the program borrows the die of the closest word.
- **Terms introduced**: **vector** (a list of numbers like `[5, 8, 8]`; drawable as a dot with 1–3 numbers), **embedding** (a vector that represents a word). Reminded: sampling, parameters, probabilities.
- **Example data** (`ANIMALS`, typed by us; order size, speed, aggression, 0–10): lynx `[5, 8, 8]` (new), cat `[3, 7, 6]`, dog `[5, 5, 4]`, hare `[4, 8, 1]`, squirrel `[1, 5, 2]`. "Longer text" gives dice for cat, dog, hare, squirrel; the cat die is still lesson 5's coin `sat, sat`.
- Closest to lynx: 1 number (size) → dog (5 = 5); 2 numbers → hare (1.0); 3 numbers → cat (`dist` 3.0; dog 5.0, hare 7.1, squirrel 7.8). After `The lynx` → `sat`.
- 1000-number example: `lynx = [5, 8, 8, 0.4, 2.1, ...]`, `cat = [3, 7, 6, 0.5, 1.9, ...]`.
- **Code names**: `dice`, `last_word`, `from math import dist`, `dist(lynx, cat)  # 3.0`, `lynx`, `cat`, `die_for(word)`, `closest(word)` (comment: "the animal with the smallest dist").
- **Widgets**:
  - `SamplingSolids counts` (die for `the`, coin for `cat`) as warm-up.
  - `Neighbors dims={1|2|3}`: line / plot (size right, speed up) / turnable box. Animals are blue dots; lynx is a hollow orange diamond. Table `animal | size, speed, aggression`, lynx row "lynx (new)" bold; `distances` adds "dist to lynx" with blue bars, one decimal. No emoji icons in this lesson.
- **Questions**: picking at random using counts → sampling; after `The cat` → sat; after `The lynx` (no die) → nothing: there's no die for lynx; closest by size → dog; by 2 → hare; by 3 → cat; after `The lynx` with `die_for` → sat.
- **Ends with**: in an LLM each word has a learned embedding (hundreds or thousands of numbers). "A real LLM doesn't search and doesn't borrow. How it does without that is the next lesson."

## 7. A die of its own
- Slug `07-a-die-of-its-own` (was `07-where-do-the-numbers-come-from` until 2026-12-12; the old URL redirects, and `src/lib/solved.ts` maps the old completion key). Reader learns: build a die from the word's own embedding with a rule; the text (counted dice) picks which number the rule uses.
- **Terms**: none new. Introduced idea: multiply and add `0 × size + 0 × speed + 1 × aggression`. Reminded (not bold): loss ("the same word lesson 2 used for the number of mistakes"), probability (`6 / 10`), bigram model, vector, sampling, embedding, `X`.
- **Example data**: `SEVEN_TEXT`, 20 sentences, 4 kinds shuffled: cat hunts 6 / runs 4, dog hunts 3 / runs 7 (`TEXT_HUNTS = { cat: 6, dog: 3 }`). Every die has 10 faces (`hunts`/`runs`). Animals `SEVEN`: 🐆 lynx `[5, 8, 8]`, 🐱 cat `[3, 7, 6]`, 🐶 dog `[5, 5, 4]` (🐆 leopard always next to the name "lynx").
- PickNumber losses: size `3 + 2 = 5`, speed `1 + 2 = 3`, aggression `0 + 1 = 1` (dog typed 4 vs counted 3). Borrowed lynx die = copy of cat: 6 `hunts`. Rule lynx die: 8 `hunts`, 2 `runs`.
- Scale fact: "A real LLM reads far more, up to trillions of words from books, sites and forums" (matches lesson 3).
- **Code names**: `die_for`, `closest`, `dist` (recap); `hunt_die(word)` with gap `n = ...`; `["hunts"] * n + ["runs"] * (10 - n)` (idiom explained: `["hunts"] * 3` is `["hunts", "hunts", "hunts"]`); final `_, _, aggression = embedding[word]` (`_` = skip; `embedding` explained as the lesson 6 table, `embedding["cat"]` is `[3, 7, 6]`); `dice["cat"]` (widget label).
- **Widgets**:
  - `SamplingSolids counts` recap of lesson 5.
  - `DieFromEmbedding source="text"`: rows cat, dog; column "die counted in the text: 10 faces" with the shared `dc-strip` (no count labels: reader counts faces); 3D ten-sided die (hunts on top), "Roll the die", "Roll 100 times", tally bars; label `dice["cat"]`.
  - `BorrowedDie`: table `animal | aggression | die: 10 faces | where the die came from` (shared `dc-strip`, no count labels); lynx row tinted orange, "borrowed: a copy of the cat die".
  - `PickNumber`: buttons size / speed / aggression → `n = …`; per animal: embedding with the chosen number bold, rule strip, counted strip, differing faces framed on both, "faces that differ" `6 − 3 = 3`, total "Loss with `n = size`: 3 + 2 = 5", "Tried so far" line.
  - `HuntsLine`: one aggression axis 0–10, 🐑 "not aggressive" at 0, 🦈 "very aggressive" at 10, cat 6, dog 4; dashed drops to dice at 0 / 5 / 10: "always runs", "half and half", "always hunts".
  - `DieFromEmbedding` (rule, default; shared `dc-strip`, the rolled face lifts with an underline; frames stay reserved for "faces that differ"): rows 🐆 lynx (new), 🐱 cat, 🐶 dog; column "embedding: size, speed, **aggression**" `[5, 8, **8**]`; label `hunt_die("lynx")`; click a row to load its die.
- **Questions**: faces of lesson 5 die/coin → Counted in the text; `die_for("lynx")` → the cat die; dog die `hunts` faces → 3; lynx with borrowed die hunts → just as often as the cat; smallest loss → aggression (loss 1, not 0); lynx with its own die hunts → more often than the cat (mirrors the borrowed-die question).
- **Ends with**: rules in an LLM also multiply and add; "We still typed the embeddings ourselves. Where an LLM gets them is the next lesson."

## 8. Nobody types them in
- Slug `08-nobody-types-them-in`, `published: 2026-12-12`. Reader learns: training finds the embeddings from text; one number serves two rules, so it fills dice the text never gave.
- **Terms**: none new. Reminded (not bold): loss (sum of faces that differ over the dice of one animal, where the text has them), parameters (embeddings are parameters, like `X` in lesson 2), training data (the text), embedding, training, rule.
- **Example data**: `EIGHT_TEXT`, 60 shuffled sentences (fixed seed). Two kinds (`KINDS`): `hunts/runs`, `bites/licks`, counted separately ("keeps the example simple; a real LLM has one die over all its words"). Counts out of 10 (`EIGHT`):
  - 🐱 cat: hunts 6, bites 6
  - 🐶 dog: hunts 3, bites 2
  - 🐆 lynx: hunts 8, bites/licks missing
  - 🐹 hamster: hunts/runs missing, bites 1 (lib embedding `[1, 4, 1]`, only aggression is used)
- `aggression` typed by hand (lessons 6–7) → erased (`?` table) → found: cat 6 → 6, dog 4 → 2, lynx 8 → 8, hamster never typed → 1. Dog: 2 and 3 both loss 1; training keeps the first, 2. The typed 4 gives the dog loss `1 + 2 = 3`. Cat at 6: loss `0 + 0 = 0`.
- Filled holes: lynx `bites/licks` die → 8 `bites` (more than the cat's 6; borrowing would copy 6); hamster `hunts/runs` die → 1 `hunts` (less than the dog's 2).
- Who decides: lesson 7's loss picked `aggression` for `hunt_die`; we wrote `bite_die` and guessed it reads `aggression` too; training picks the values; after training the rules build every die (the dog's `hunts/runs` die now has 2, not the text's 3).
- Scale facts: GPT-2 has about 50k words and word pieces, each with an embedding of 768 numbers ≈ 38 million; GPT-2 read about 8 million web pages.
- **Code names**: `hunt_die` (comment "skip size and speed: we only need aggression", idiom explained again), `bite_die(word)` → `["bites"] * aggression + ["licks"] * (10 - aggression)`, shown only in "Filling the holes"; `embedding[word]`, `aggression`.
- **Widgets**:
  - `HuntsLine withLynx` (adds 🐆 at 8); `DieFromEmbedding only="lynx"`.
  - `EightCounts`: table `animal | hunts/runs die | bites/licks die`, no count labels (reader counts faces); missing die = 10 gray `?` faces. Legend H/R/B/L.
  - `Sweep` inside `<details>` "Remind me: lesson 2's widget".
  - `TrainSweep only="cat"`: "Try every aggression", bars "loss" over `aggression` 0–10 with the number on top (orange, 0 = thin blue; scale 0–16), click a bar → die card "🐱 cat, trying `aggression` = 6" with framed faces, "faces that differ" `a − b = n`, and loss `a + b = total`.
  - `TrainSweep`: "Train all" runs cat, dog, lynx, hamster in turn; kept bar outlined blue, tick "2 kept"; animal buttons "🐶 dog: 2"; "Start over".
  - `DieCard`: "🐆 lynx, `aggression` = 8 from training": rule dice vs counted (`?` for bites/licks), "nothing to compare".
- **Questions**: where the lynx's 8 came from → We typed it in; dog `bites` faces → 2; which dice counting didn't give → the lynx's bites/licks and the hamster's hunts/runs; cat smallest loss → 6; dog smallest loss → 2 and 3; lynx bites more or less than the cat → more; who hunts more, hamster or dog → the dog.
- **Ends with**: "Who / What they did" table (Lesson 7's loss: picked `aggression`; We: `bite_die` and the guess; The text: counted dice with holes; Training: found `aggression`; The rules: now build every die). 60 sentences → 4 numbers; an LLM keeps only parameters and trains on every next word. Hand-off: "In an LLM, nobody writes rules like `hunt_die`: training finds the rules too … That's a later lesson."

## Cross-lesson conventions
- **Reference format**: previous one or two lessons by number only; older ones, the first time in a lesson, with title and a one-line reminder: "like `X` in lesson 1, *Pick a number*: the number we moved until every card showed ✓", "lesson 2, *Let the computer pick*", "lesson 4, *Count what comes next*".
- **Warm-up**: lessons 3–8 open with one or two Choice questions on the previous lesson's terms, before the first `<Step>`.
- **Summary**: last `<Step>` is `## What just happened` (lesson 1: "What you just did"), bullets, then the pager.
- **Colors**: `--ok` blue, `--bad` orange. ✓ blue, ✗ orange. `hunts`/`bites` faces blue, `runs`/`licks` orange. Read/earlier/current = blue, ahead = muted gray. The new word (lynx) is the orange diamond in `Neighbors`.
- **Face letters**: H = `hunts`, R = `runs`, B = `bites`, L = `licks` (first letter, upper case). Missing die = 10 gray `?` faces (lesson 8).
- **Dice**: lesson 5 dice come from `TRAINING_TEXT`: 6-faced die for `the`, 2-sided coin for `cat` (both `sat`). Lessons 7–8: every die has 10 faces, `aggression` faces of the "yes" word, `10 − aggression` of the other. Dice named by their words: "`hunts/runs` die", "`bites/licks` die", "the cat die", "counted die", "borrowed die".
- **Embeddings**: order is always size, speed, aggression; values 0–10. Lynx `[5, 8, 8]`, cat `[3, 7, 6]`, dog `[5, 5, 4]` are fixed from lesson 6 on. Emoji from lesson 7 on: 🐆 lynx, 🐱 cat, 🐶 dog, 🐹 hamster (lesson 6 has none).
- **Loss display**: per animal "faces that differ" as `bigger − smaller = n` (`6 − 3 = 3`); differing faces framed on both strips; total `a + b = total` (`3 + 2 = 5`). Lesson 7 sums over animals (one die each); lesson 8 sums over two dice of one animal. Some loss above 0 is shown on purpose (dog: 1 in both lessons).
- **Sweeps**: "Try every X" (lesson 2) ↔ "Try every aggression" / "Train all" (lesson 8); orange bars for loss, thin blue bar at 0; click a bar to see the evidence below.
- **Ties**: training keeps the first value with the smallest loss (lesson 8 dog: 2 and 3 tie, keeps 2).
- **Count notation**: `cat ×2` (word, then ×count) in lessons 4–5 count tables only. Face strips (`src/lib/dieCard.ts` `stripHTML`, `.dc-strip` in `global.css`) carry no count labels in every lesson; the reader counts faces.
- **Terms in bold**: only where a term is introduced; later lessons use it plain.
- **3D objects**: drag or arrow keys to turn; "Roll the die" / "Flip the coin"; tally after rolls. Reduced motion: no spin.
- **Toy-data line**: "simple on purpose" said in lesson 7 and lesson 8, each with the real-LLM scale.
- **Python**: short snippets, comments carry the explanation (`# the gap: …`, `# skip size and speed`). Python's `dist`, `choice` imported explicitly.

## Where names appear

| Name / term | Lessons | Components / lib |
| --- | --- | --- |
| `X` | 1, 2, 3, 4 (hint), 7, 8 | Threshold, ThresholdAnswer, Cards, Sweep; `lib/threshold.ts` |
| parameter(s) | 1 (intro), 3, 4, 5, 6, 8 | — |
| training data | 1 (intro), 3, 4 | NextWord (comment) |
| training | 1 (intro), 2, 3, 4, 7, 8 | TrainSweep |
| loss | 2 (intro), 3, 4, 5, 6 (options), 7, 8 | PickNumber, TrainSweep; `lib/dieCard.ts` (`lossParts`, `lossText`) |
| label / labeling | 3 (intro), 4, 5 (option), 7 ("labeled") | — |
| bigram model | 4 | (`lib/bigram.ts` is the code name) |
| `counts`, `read`, `pairs`, `guess`, `biggest_count` | 4 | PairCounts, NextWord, Dice; `lib/bigram.ts` (`countPairs`, `pairsOf`, `mostOften`) |
| `last_word` | 4, 5, 6 | — |
| `dice`, `choice` | 5, 6, 7 (`dice` only) | DieFromEmbedding (`dice["cat"]` label) |
| probability | 5 only | — |
| sampling | 5 (intro), 6 | SamplingSolids (lessons 5 via Dice, 6, 7) |
| `TRAINING_TEXT` | 4, 5, 6, 7 | PairCounts, NextWord, Dice, Writer; `lib/bigram.ts` |
| vector | 6 only | — |
| embedding | 6 (intro), 7, 8 | DieFromEmbedding, PickNumber |
| `dist` | 6, 7 (comment) | Neighbors; `lib/animals.ts` (`dist`) |
| `closest`, `die_for` | 6, 7 | — |
| size / speed / aggression | 6, 7, 8 | Neighbors, PickNumber, DieFromEmbedding, BorrowedDie, HuntsLine, DieCard, TrainSweep; `lib/animals.ts` (`FEATURES`) |
| hare, squirrel | 6 | Neighbors; `lib/animals.ts` (`ANIMALS`) |
| lynx | 6, 7, 8 | Neighbors, BorrowedDie, DieFromEmbedding, HuntsLine, EightCounts, TrainSweep; `lib/animals.ts` |
| hamster | 8 | EightCounts, TrainSweep; `lib/animals.ts` (`EIGHT`) |
| `hunt_die` | 7, 8 | DieFromEmbedding (`fn` default) |
| `bite_die` | 8 | — |
| `embedding[word]` | 7, 8 | — |
| `n` (rule gap) | 7 | PickNumber |
| `hunts/runs` die | 7 (as "die"), 8 | DieFromEmbedding, BorrowedDie, PickNumber, DieCard, EightCounts, TrainSweep; `lib/animals.ts` (`KINDS`, `TEXT_HUNTS`) |
| `bites/licks` die | 8 | EightCounts, TrainSweep, DieCard (via `KINDS`) |
| `SEVEN_TEXT` / `EIGHT_TEXT` | 7 / 8 | `lib/animals.ts` |
| faces that differ | 7, 8 | PickNumber, `lib/dieCard.ts` (DieCard, TrainSweep) |
| Sweep widget | 2, 8 (reminder) | `Sweep.astro` |
| SamplingSolids widget | 5 (inside Dice), 6, 7 | `SamplingSolids.astro`, `Dice.astro` |
| HuntsLine widget | 7, 8 | `HuntsLine.astro` |
| DieFromEmbedding widget | 7, 8 | `DieFromEmbedding.astro` |
