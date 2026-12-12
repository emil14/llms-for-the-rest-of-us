An LLM textbook for builders with no ML background, in English, written as MDX and built to static HTML with Astro (`src/pages/lessons/`, widgets in `src/components/`). The bar for every page is that Emil gets it at once, with no effort; if he doesn't, the text is wrong, so simplify, swap words or pick a dumber example until it clicks. Each new idea starts with an almost embarrassingly simple example and a small task, and only then gets its ML or math name. Tasks get a little harder each time and build on earlier ones where it helps. Use as few words as possible: no filler, no hype, no AI-sounding phrasing. Widgets show the whole computation (input, what the program computed, the right answer, ✓/✗) and use blue/orange plus icons, never red/green alone. Tasks are answered on the page and solved by looking at a widget, not by mental arithmetic; the lesson's summary and the link to the next lesson appear only after every answer is right (`<Step>` sections open one by one; the next-lesson link waits in the pager in `Lesson.astro`). Variables and expressions in prose go in inline code (`X = 30`). Design stays plain: system font, one column, no decoration.

Lesson titles stay plain and a bit playful ("Pick a number", "Where do the right answers come from?"), not dry technical names. Every widget makes it obvious what the reader can and should do (e.g. an input is labeled and asked for in the text). Visually distinguish what's current, what already happened, and what's ahead. Validate custom input before running the example and make it easy to edit and rerun. Top nav links to the index only. The previous and next links live at the bottom, and the previous lesson is always available. The index shows every lesson and explains how to unlock each locked one. Lesson completion is saved in localStorage. Ideas for later lessons are in `ROADMAP.md`.

When a question asks readers to work out a result, show the evidence and save the result for answer feedback.

Write in plain English for readers whose first language isn't English: short sentences, common words, no idioms ("on a tie", "is exact", "one face off"). ML terms stay; plain English is about everything around them. Refer to the previous one or two lessons by number; for anything older, add the title and one short reminder ("like `X` in lesson 1, *Pick a number*: the number we moved until every card showed ✓").

When a lesson is finished, a short confetti burst plays and the pager shows "✓ Every answer is right" (in `Lesson.astro`); keep it small and quiet, nothing under reduced motion.

Once a lesson introduces an ML term (embedding, vector, loss, parameter, sampling…), later lessons keep using it instead of plain stand-ins like "the numbers"; remind what it means the next one or two times, then use it as is. Learning the terms is one of the book's goals.

Bring back the relevant piece of a previous widget when a new example builds on it. When a widget shows several numbers, name the source the question uses.

Before a new mechanism, show on a concrete case what goes wrong with the previous one and what that costs, so the new step answers a question the reader already has ("why not just borrow the die?", "why not just count?"). When people write part of a solution, say which part they write and which part the data fills in (a rule with a gap). Don't write lines that sound like the opposite of what the page does ("we don't guess" right before trying every option). Toy data is fine: say once that it's simple on purpose and that a real LLM reads far more. Before a procedure of several steps, give a short numbered plan; readers come back days later and lose the thread. When a lesson simplifies, say plainly how an LLM differs. When a widget computes a loss, show the arithmetic (`6 − 3 = 3`, `3 + 2 = 5`), not only the total. Lesson 7 is the ceiling for density: no lesson heavier than it.

Keep snippets focused on the idea. Use literal inputs when setup syntax would get in the way. Show a second input when one could make a general rule look like a special case.

Animate computations step by step when motion helps readers follow the changes. Keep the steps readable with reduced motion.

Mix short, medium, and long lessons. Use lesson 1 as a short reference and lesson 3 as a medium-long reference. Go at most two sections beyond lesson 3.

Don't ask questions whose answer is written right next to them; ask what the reader has to find in a widget. Just before asking about a value, remind why it came out that way. Show missing data visually (e.g. `?` faces), not with labels. Don't make every example fit perfectly: somewhere show a loss above 0, so 0 doesn't look like the norm. Explain a code idiom (like `["hunts"] * 3`) once or twice at most. In widgets, make whole rows and cards clickable, not only small buttons.

Who decides what is the question Emil asks most. For every mechanism, say who sets each part (we, the text, training) at the point where it's used, and mark our assumptions as guesses, not facts about the world. When values are reset or replaced (typed embeddings erased before training), show the before and after, e.g. a table with `?`; Emil reads like a programmer and wants to see the state change. Introduce code where it's used, not earlier. When a count appears ("4 numbers"), say what was counted ("one per animal"). When a new problem echoes an earlier fix (borrowing in lesson 6), refer to it. Don't tease later topics the reader has no question about yet (e.g. optimization).

Show the same computation the same way in every lesson: same labels, same component (`src/lib/dieCard.ts` for rule-vs-text dice and faces that differ). For scale, use GPT-2 with rounded numbers (~50k tokens, 768 numbers per embedding, ~8 million web pages) and the ML terms already introduced.

The book is a living draft. When renaming a function, term or widget label, grep `src/pages/lessons` and `src/components` and rename it in every lesson; never explain the rename in the text.

Every reply that reports an update includes a direct, clickable link to what changed, even if the link was already shared or the page is already open: the page on the Harness dev server (`http://localhost:4322`) for local changes, the page on `https://emil14.github.io/llms-for-the-rest-of-us/` after a deploy, and the draft or post itself for anything published elsewhere.

Each lesson has `description` (one plain line) and `published` (the date it goes live) in its frontmatter; the RSS feed at `/rss.xml` uses both.

## Reviews and workflow

Emil reviews a lesson by quoting lines and commenting, often through voice transcription, so read for intent. Fix every point.

The loop that keeps his reviews short:

1. **Plan.** Before writing, propose the lesson top-down as a widget. For each step, show who decides each part (we, the text, training), what changes in the state (e.g. typed embeddings erased), and the example's key numbers. Get approval.
2. **Write.** Check `LESSONS.md` for earlier terms, data, code names and widget formats, and reuse them.
3. **Pre-review.** Before showing a lesson or a revision to Emil, run the `lesson-reviewer` agent (`.claude/agents/lesson-reviewer.md`) on it. Pass it a page text snapshot from the browser. Fix what it finds, then show the lesson to Emil.
4. **Archive.** After each review round, append Emil's comments to `reviews/lesson-NN.md` in the format from `reviews/README.md`. When a pattern repeats, add a rule here.
5. **Index.** When a lesson changes, update its entry in `LESSONS.md`. If a comment questions the lesson's structure, first propose the new structure top-down as a widget and get approval, then rewrite. A lesson goes live only after Emil approves it; until then it stays on the branch (or in `src/drafts/`, which isn't built).

- Dev server: `npx astro dev --port 4322` from the worktree; it keeps running in the background. If localhost shows stale content or the live site, restart it. If `node_modules` is missing, symlink it to `/Users/emil/projects/llm-under-the-hood/node_modules` and never commit it.
- Deploy: commit on the branch, then `git worktree add --detach /tmp/llm-deploy origin/master`, cherry-pick the commits, `git push origin HEAD:master`, remove the worktree, and check the live page once GitHub Pages rebuilds. Never push the whole branch: it carries commits that must not reach master (e.g. d779171).
- Testing in the Harness browser marks lessons complete in localStorage (`solved:/lessons/<slug>/`), which opens every step when Emil reads the page. Remove the keys your tests set; leave the ones Emil set himself.
- The safety hook blocks file writes through shell redirects and heredocs; edit files with the Edit and Write tools.
- Promotion and crossposting run in a separate chat; lesson chats only write lessons.
