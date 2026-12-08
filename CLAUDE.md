An LLM textbook for builders with no ML background, in English, written as MDX and built to static HTML with Astro (`src/pages/lessons/`, widgets in `src/components/`). The bar for every page is that Emil gets it at once, with no effort; if he doesn't, the text is wrong, so simplify, swap words or pick a dumber example until it clicks. Each new idea starts with an almost embarrassingly simple example and a small task, and only then gets its ML or math name. Tasks get a little harder each time and build on earlier ones where it helps. Use as few words as possible: no filler, no hype, no AI-sounding phrasing. Widgets show the whole computation (input, what the program computed, the right answer, ✓/✗) and use blue/orange plus icons, never red/green alone. Tasks are answered on the page and solved by looking at a widget, not by mental arithmetic; the lesson's summary and the link to the next lesson appear only after every answer is right (`<AfterSolve>`). Variables and expressions in prose go in inline code (`X = 30`). Design stays plain: system font, one column, no decoration.

Lesson titles stay plain and a bit playful ("Pick a number", "Where do the right answers come from?"), not dry technical names. Every widget makes it obvious what the reader can and should do (e.g. an input is labeled and asked for in the text). Visually distinguish what's current, what already happened, and what's ahead. Validate custom input before running the example and make it easy to edit and rerun. Top nav links to the index only. The previous and next links live at the bottom, and the previous lesson is always available. The index shows every lesson and explains how to unlock each locked one. Lesson completion is saved in localStorage. Ideas for later lessons are in `ROADMAP.md`.

When a question asks readers to work out a result, show the evidence and save the result for answer feedback.

Once a lesson introduces an ML term (embedding, vector, loss, parameter, sampling…), later lessons keep using it instead of plain stand-ins like "the numbers"; remind what it means the next one or two times, then use it as is. Learning the terms is one of the book's goals.

Bring back the relevant piece of a previous widget when a new example builds on it. When a widget shows several numbers, name the source the question uses.

Keep snippets focused on the idea. Use literal inputs when setup syntax would get in the way. Show a second input when one could make a general rule look like a special case.

Animate computations step by step when motion helps readers follow the changes. Keep the steps readable with reduced motion.

Mix short, medium, and long lessons. Use lesson 1 as a short reference and lesson 3 as a medium-long reference. Go at most two sections beyond lesson 3.

Every reply that reports an update includes a direct, clickable link to what changed, even if the link was already shared or the page is already open: the page on the Harness dev server (`http://localhost:4322`) for local changes, the page on `https://emil14.github.io/llms-for-the-rest-of-us/` after a deploy, and the draft or post itself for anything published elsewhere.

Each lesson has `description` (one plain line) and `published` (the date it goes live) in its frontmatter; the RSS feed at `/rss.xml` uses both.
