# Lesson 8, Nobody types them in

Three rounds on 2026-12-12, then live. The approved outline had training as ±1 nudging from 5 with ties and rounds; round 1 showed that nobody could follow it. Most rounds went to `who-decides`, `consistency` and things the outline left implicit (erasing the typed embeddings).

After the three rounds, the first `lesson-reviewer` run still found real problems (see "Pre-review" at the end). Emil said "fix everything".

## Round 1

> Where did that 8 come from?
- **Emil:** show the aggression scale and the 3D die here.
- **Fix:** `HuntsLine` and `DieFromEmbedding` at the top.
- **Pattern:** `missing-visual`

> To see where they come from, the program reads a new text
- **Emil:** *we* (the readers) want to understand where the values come from, so why does the *program* read a text?
- **Fix:** rewritten as "So an LLM finds its embeddings in text."
- **Pattern:** `who-decides`

> The program counts, like in lesson 4, and gets dice:
- **Emil:** how do real LLMs handle words that aren't next to each other ("the cat … <a word like runs>")?
- **Fix:** answered in chat; attention added to `ROADMAP.md`.
- **Pattern:** `aside`

> lynx
- **Emil:** is the leopard/cheetah emoji OK for a lynx?
- **Fix:** kept 🐆; there is no lynx emoji.
- **Pattern:** `aside`

> The lynx is in the text this time, but only in hunts/runs sentences.
- **Emil:** I forgot that the lynx wasn't in lesson 7's text at all. If a word isn't in the text, does it have no embedding? Is that how LLMs work (rare words)?
- **Fix:** a closing paragraph: without the text there is nothing to compare, so the embedding means nothing; LLMs learn little about rare words.
- **Pattern:** `reminder`

> ["bites"] * aggression
- **Emil:** make sure list multiplication was explained somewhere before.
- **Fix:** a comment in the code in lesson 7.
- **Pattern:** `consistency`

> In this lesson, aggression is the only number we care about
- **Emil:** who actually writes these rules and picks which embedding number they read?
- **Fix:** "We wrote both rules ourselves"; later rounds said more.
- **Pattern:** `who-decides`

> 6 × licks
- **Emil:** maybe an animal that only does X and not Y (bites but never licks)?
- **Fix:** the hamster, which appears only in bites/licks sentences.
- **Pattern:** `missing-visual`

> Now forget the aggression we typed.
- **Emil:** "now forget" without saying what the problem is.
- **Fix:** a section "Why not type them in?" with the dog's wrong 4 and GPT-2's scale.
- **Pattern:** `no-problem-first`

> That's the loss from lesson 7.
- **Emil:** so LLMs do the same when learning: predict the next word and compare it with the text?
- **Fix:** a summary bullet that an LLM trains on every next word.
- **Pattern:** `aside`

> On a tie, stay.
- **Emil:** "on a tie" is hard for non-native readers; use simpler English.
- **Fix:** rule added to `CLAUDE.md`; the tie logic was removed.
- **Pattern:** `english`

> Stop when a whole round changes nothing. / the training widget
- **Emil:** I clicked through and didn't understand what was picked (aggression? the rule?), when it stopped, or why.
- **Fix:** replaced ±1 nudging with "try every aggression 0–10" plus loss bars, like lesson 2's sweep.
- **Pattern:** `widget-noise`

> At 4, the hunts die is 1 face off … the bites die is exact … on a tie it stays
- **Emil:** too hard: "tie", "exact", "one face off"; why is the loss after the colon; why can't 3 and 4 both work? Readers quit at moments like this.
- **Fix:** plain wording; the 3/4 tie became an explicit question in round 2.
- **Pattern:** `english`

> It only made the loss smaller.
- **Emil:** unclear who or what made the loss smaller.
- **Fix:** removed; training is described as numbered steps.
- **Pattern:** `who-decides`

> Look at the lynx's bites die …
- **Emil:** this is the key idea (more than retelling the text). The weak spot: we invented the rule ourselves. Who decides which number to look at? I keep asking this.
- **Fix:** a "Who / What they did" table; "rules are parameters" added to `ROADMAP.md`.
- **Pattern:** `who-decides`

> What just happened
- **Emil:** wants a small celebration, like Telegram's confetti, minimal.
- **Fix:** confetti and "✓ Every answer is right" in `Lesson.astro`.
- **Pattern:** `aside`

> the results table (cat/dog/lynx rows with rule/text strips)
- **Emil:** the training section is still unclear; maybe a little Python would help.
- **Fix:** Python training loop added; removed in round 2.
- **Pattern:** `code-placement`

> like X in lesson 1 / like in lesson 2
- **Emil:** by lesson 8, lesson 1 is forgotten. Refer back one or two lessons at most; otherwise add the title or a one-sentence reminder.
- **Fix:** rule added to `CLAUDE.md`.
- **Pattern:** `old-reference`

> Counting can't do that; that's why an LLM keeps embeddings, not just counts.
- **Emil:** does an LLM keep embeddings, counts, or both? If it has embeddings, why counts?
- **Fix:** "From 60 sentences, the program kept 4 numbers … it keeps no text, only parameters."
- **Pattern:** `who-decides`

> An LLM's embeddings have hundreds of numbers …
- **Emil:** hard to imagine. How big are they really; are "neurons" comparable to the brain; what about matrices and flat storage? The book's level is like a programmer's understanding of a CPU.
- **Fix:** answered in chat; `ROADMAP.md` got matrices, a neuron sidebar and the book level.
- **Pattern:** `scale`

## Round 2

> Lesson 7 called it die_for; here it's hunt_die, because a second rule is coming
- **Emil:** never explain patches to the reader; go back and rename everywhere. The book is a living draft.
- **Fix:** renamed in lesson 7; rule added to `CLAUDE.md`.
- **Pattern:** `consistency`

> _, _, aggression = embedding[word]
- **Emil:** add a comment that we skip size and speed.
- **Fix:** comment added.
- **Pattern:** `code-placement`

> lesson 7 we typed 4
- **Emil:** the digits 7 and 4 run together.
- **Fix:** reworded.
- **Pattern:** `english`

> So the rule's dog die had 4 hunts faces … 4 − 3 = 1 face off, loss 1.
- **Emil:** the idea of two ways to get a die (count vs rule from the embedding) is under-explained.
- **Fix:** the lesson opens with "There are two ways to get a die".
- **Pattern:** `no-problem-first`

> (aside) weights vs a database
- **Emil:** "it's just weights" feels incomplete; shouldn't it hold the data somehow?
- **Fix:** answered in chat; "60 sentences → 4 numbers" in the summary.
- **Pattern:** `aside`

> An LLM knows about 100,000 words … what is the aggression of table?
- **Emil:** every word has the same structure, so the table's aggression could just be 0. Where does 100,000 come from?
- **Fix:** GPT-2's real numbers instead; "positions have no names".
- **Pattern:** `scale`

> hunts or runs
- **Emil:** emojis for hunts/runs/bites/licks?
- **Fix:** kept letters H/R/B/L with a legend.
- **Pattern:** `aside`

> 6 × hunts, 4 × runs
- **Emil:** readers can count the faces; drop the count labels.
- **Fix:** labels removed in lesson 8.
- **Pattern:** `widget-noise`

> The lynx only hunts or runs. The hamster … only bites or licks.
- **Emil:** say the problem more strongly. Why not just probability 0 for what's not in the text?
- **Fix:** a "Why not just say "never"?" section.
- **Pattern:** `no-problem-first`

> it uses the same number
- **Emil:** "the same number" is unclear.
- **Fix:** "It also reads `aggression`".
- **Pattern:** `english`

> # ["bites"] * 3 is …
- **Emil:** the same code appears earlier without the comment; explain an idiom once or twice at most.
- **Fix:** one explanation; rule added to `CLAUDE.md`.
- **Pattern:** `consistency`

> Both rules use only aggression
- **Emil:** what about the 3D space; do we only need a line now?
- **Fix:** "we only look along one line: the aggression scale above".
- **Pattern:** `aside`

> How many faces of the counted 🐶 dog bites die say bites?
- **Emil:** the words make sense alone, but not together.
- **Fix:** "On the 🐶 dog's `bites/licks` die, how many faces say `bites`?"
- **Pattern:** `english`

> That's the loss from lesson 7.
- **Emil:** was loss introduced only in lesson 7?
- **Fix:** linked to lesson 2's mistakes and lesson 7's loss.
- **Pattern:** `old-reference`

> It's lesson 2, Let the computer pick, again
- **Emil:** show lesson 2's widget or a GIF here.
- **Fix:** lesson 2's `Sweep` inside a "Remind me" details block.
- **Pattern:** `reminder`

> hunts die
- **Emil:** call the dice "hunts/runs" and "bites/licks", not "hunts". Add a `CLAUDE.md` rule to check every lesson when renaming, maybe with an index.
- **Fix:** renamed; the rule added; `LESSONS.md` index.
- **Pattern:** `consistency`

> off: 7 − 6 = 1
- **Emil:** counting only one side confuses me: hunts +1 and runs −1 could be two mistakes.
- **Fix:** frames on the differing faces of both strips; "faces that differ".
- **Pattern:** `widget-noise`

> 1 + 1 = 2 (loss column)
- **Emil:** the loss doesn't line up with "off"; the table is noisy.
- **Fix:** the die card from `src/lib/dieCard.ts`.
- **Pattern:** `widget-noise`

> (aside) the word "prediction"
- **Emil:** why "prediction" when nothing is in the future? "Guess" fits better.
- **Fix:** a sidebar idea in `ROADMAP.md`.
- **Pattern:** `aside`

> (aside) one die with many faces
- **Emil:** one die over all next words, 10–100 faces in 3D.
- **Fix:** added to `ROADMAP.md` near temperature.
- **Pattern:** `aside`

> change the parameters, here the embeddings, to make the loss smaller. In Python:
- **Emil:** I don't understand this sentence; and the Python now feels unnecessary.
- **Fix:** Python removed; plain numbered steps.
- **Pattern:** `code-placement`

> 6 (animal button)
- **Emil:** make whole rows clickable. The table is noisy: maybe one table per animal, or 2 dice × 2 sources in one table.
- **Fix:** per-animal bars plus one die card.
- **Pattern:** `widget-noise`

> What aggression did training find for the 🐶 dog?
- **Emil:** avoid questions whose answer is written right there; ask, for example, which value other than the right one also gives the smallest loss.
- **Fix:** "Which aggression values give the dog the smallest loss?" (3 and 4).
- **Pattern:** `obvious-question`

> Nobody gave the program these numbers.
- **Emil:** stress the simple steps of the algorithm: try, compare with the text, keep the closest.
- **Fix:** a 4-step recap list.
- **Pattern:** `no-problem-first`

> the dog got 3, not our 4.
- **Emil:** confusing. Lesson 7's numbers were picked by the author, not by "us".
- **Fix:** reworded; erasing them was made explicit in round 3.
- **Pattern:** `who-decides`

> not in the text
- **Emil:** show it, don't say it: empty or `?` boxes. I didn't notice the label.
- **Fix:** `?` faces.
- **Pattern:** `missing-visual`

> Training set the lynx's aggression to 8 from the hunts sentences.
- **Emil:** don't assume readers absorb everything; remind why 8 (it gives the die closest to the text).
- **Fix:** reminder added before the question.
- **Pattern:** `reminder`

> 0 + 0 = 0
- **Emil:** zero loss everywhere makes 0 look like the norm.
- **Fix:** the dog's text became 3/4, so its loss is 1.
- **Pattern:** `too-perfect`

> The text was needed only for training
- **Emil:** what exactly is training here? We count, then pick embeddings; but we also decided that aggression matters and its direction. How would a computer learn that itself?
- **Fix:** the who/what table; "rules are parameters" stays a later lesson.
- **Pattern:** `who-decides`

## Round 3

> Typed numbers can be wrong.
- **Emil:** that's only a problem because we apply the rule embedding → die.
- **Fix:** "The rule builds a die from the typed `aggression`, so a wrong number gives a wrong die."
- **Pattern:** `no-problem-first`

> 1 loss 1
- **Emil:** count the loss the same way everywhere.
- **Fix:** lesson 7's widget uses the same frames and "faces that differ"; the card shows `4 − 3 = 1`.
- **Pattern:** `consistency`

> 50,257 words
- **Emil:** just say ~50k.
- **Fix:** rounded.
- **Pattern:** `scale`

> with 768 numbers each
- **Emil:** use the ML terms already introduced. Will the book explain Transformers?
- **Fix:** "each with an embedding of 768 numbers"; Transformer added to `ROADMAP.md`.
- **Pattern:** `term`

> a real LLM reads billions of words.
- **Emil:** I liked the GPT-2 reference; its numbers are small enough to imagine.
- **Fix:** "GPT-2 read about 8 million web pages".
- **Pattern:** `scale`

> The program counts
- **Emil:** say that counting is the first way of getting a die.
- **Fix:** "The program gets dice the first way: it counts".
- **Pattern:** `consistency`

> … so there's nothing to count. Its bites/licks die is all question marks.
- **Emil:** we already introduced borrowing and its problem; refer to it.
- **Fix:** a reference to lesson 6's borrowing and lesson 7's verdict.
- **Pattern:** `consistency`

> Could the program decide that the lynx never bites? …
- **Emil:** the old "AI is just ifs" meme; why did people say it, and why not now?
- **Fix:** answered in chat; a hook in `ROADMAP.md` for "rules are parameters".
- **Pattern:** `aside`

> It's aggressive, and an aggressive animal bites more often
- **Emil:** feels artificial, like our own conclusion.
- **Fix:** marked as "our guess, not something the text says; we build it into the rules".
- **Pattern:** `who-decides`

> Find each animal's aggression from the sentences the text has.
- **Emil:** still unclear who decides that an embedding position corresponds to particular words.
- **Fix:** "the loss chose `aggression` for `hunt_die` in lesson 7; we decided `bite_die` reads it too".
- **Pattern:** `who-decides`

> def bite_die(word):
- **Emil:** find aggression first, then show the rule's code that uses it.
- **Fix:** `bite_die` code moved to "Filling the holes".
- **Pattern:** `code-placement`

> Nobody told it the numbers. The cat got 6 …
- **Emil:** not obvious that the animals already had embeddings that must be erased first. As a programmer: free the variables we allocated by hand.
- **Fix:** an "Erase the typed numbers" table (typed → `?`), and the same table with the found values after training.
- **Pattern:** `state-change`

> gave the counted dice: the right answers
- **Emil:** don't forget the text had holes; the rules exist to fill them.
- **Fix:** "Some dice were missing" plus a "The rules: built the missing dice" row.
- **Pattern:** `who-decides`

> kept 4 numbers
- **Emil:** which numbers? Two dice, two rules…?
- **Fix:** "one `aggression` for each of the 4 animals".
- **Pattern:** `count`

> In an LLM, people write only the shape of the rules …
- **Emil:** "shape of the rules" sounds mystical; who picks what; and why not try every value? There's no optimization problem yet.
- **Fix:** "In an LLM, nobody writes rules like `hunt_die`: training finds the rules too."
- **Pattern:** `no-problem-first`

## Pre-review (lesson-reviewer, after going live)

The agent's comments that were applied. These are what three rounds of Emil's review didn't catch, so they are the patterns to check first next time.

> We typed `aggression` 4 … One face differs, so the loss is 1.
- **Agent:** lesson 7 called this same loss of 1 fine, and on the new text 4 tied with the trained 3, so the opening showed no real problem.
- **Fix:** the opening card was dropped; the opening argues from GPT-2's scale. The dog's text is now 3/2: the typed 4 gives loss `1 + 2 = 3`, training's 2 gives 1, shown after training.
- **Pattern:** `no-problem-first`

> Now each animal has two dice
- **Agent:** counting like in lesson 4 gives one die with H/R/B/L faces; who split them?
- **Fix:** "We count the two kinds of sentences separately … a real LLM has one die over all its words."
- **Pattern:** `who-decides`

> You pet the lynx. What can the counting program write next?
- **Agent:** the answer is in the line above it.
- **Fix:** "Which dice did counting not give?"; the explanation moved into the answer feedback.
- **Pattern:** `obvious-question`

> Lesson 7 used numbers we typed.
- **Agent:** lesson 6 typed them; "numbers" instead of `aggression`; what about `size` and `speed`?
- **Fix:** "Lessons 6 and 7 used `aggression` values typed by hand. This lesson's rules read only `aggression`…"
- **Pattern:** `state-change`

> there, the loss chose `aggression` for it
- **Agent:** "chose" means two things (which number vs its value).
- **Fix:** "the loss picked which number `hunt_die` reads … Now training picks the value."
- **Pattern:** `english`

> | We | wrote the rules: which number they read …
- **Agent:** contradicts lesson 7, where the loss picked `aggression`; and "built the missing dice" contradicts "kept 4 numbers": after training the rules build every die.
- **Fix:** rows "Lesson 7's loss" and "We"; "The rules: now build every die"; a bullet on the dog's die now having 2 `hunts` faces.
- **Pattern:** `who-decides`

> How many `bites` faces does the lynx's `bites/licks` die get?
- **Agent:** the answer follows from the line above; the widget is screens away.
- **Fix:** a `DieCard` for the lynx; ask "more or less often than the cat?" (closes the borrowing thread). The hamster question compares with the dog.
- **Pattern:** `obvious-question`

> like `X` in lesson 1, *Pick a number*
- **Agent:** in lesson 1 the reader set `X` by hand; lesson 2's sweep is the real parallel.
- **Fix:** "like `X` in lesson 2, *Let the computer pick*".
- **Pattern:** `consistency`

> That's training. For each animal, the program did four simple things:
- **Agent:** a second, differently worded copy of the 3-step plan.
- **Fix:** one line in the same words.
- **Pattern:** `consistency`

