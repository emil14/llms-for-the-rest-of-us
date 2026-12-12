# Review archive

Emil's review comments, one file per lesson (`lesson-NN.md`), so that later lessons don't repeat the same problems. The `lesson-reviewer` agent (`.claude/agents/lesson-reviewer.md`) reads these files before it reviews a new lesson.

After each review round, append the round to the lesson's file:

- `> quoted line` from the page, as Emil quoted it.
- **Emil:** his point in one plain English line (he often writes in Russian through voice transcription; keep the intent, not the wording).
- **Fix:** what changed.
- **Pattern:** a short tag from the list below, or a new one.

When a pattern shows up in two lessons or twice in one lesson, add a rule for it to `CLAUDE.md`.

## Patterns

- `who-decides`: unclear who sets a part (we, the text, training), or an assumption presented as a fact.
- `state-change`: values replaced or reset without showing before and after.
- `no-problem-first`: a mechanism, a step or a teaser before the reader has the question it answers.
- `english`: idioms or phrases a non-native reader can't parse.
- `term`: a plain stand-in instead of an introduced ML term, or a term used loosely.
- `consistency`: the same thing named or computed differently across lessons; renames explained in the text.
- `old-reference`: "lesson N" without a title or reminder when N is more than two lessons back.
- `obvious-question`: the answer is written right next to the question.
- `reminder`: a value is used without saying again why it came out that way.
- `count`: a number of things without saying what was counted.
- `widget-noise`: too much text in a widget; labels instead of visuals; small click targets.
- `missing-visual`: missing data or a state explained in words instead of shown.
- `too-perfect`: every example fits exactly (loss 0 everywhere), so it looks like the norm.
- `scale`: no feel for real sizes; Emil likes concrete GPT-2 numbers.
- `code-placement`: code shown before the step that uses it, or code that adds nothing.
- `aside`: a side question Emil asks out of curiosity; answer it in the chat and, if it fits, add it to `ROADMAP.md`.
