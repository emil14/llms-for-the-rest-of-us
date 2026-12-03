---
name: habr-article
description: Write and prepare a Habr (habr.com) article or draft for this course. Use when drafting a Russian post for Habr, picking hubs and tags, or placing screenshots and GIFs.
---

# Habr article for "LLMs for the Rest of Us"

Habr readers punish anything that reads like an ad. Lead with the idea and a worked example, not with the link.

## Structure

1. Hook, one or two lines in the author's voice.
2. The course link once, near the top ("for the impatient"). Do not repeat it at the end.
3. Subheadings, same order as the Telegram post: where it came from, the idea, what came out, what next.
4. One real example from a lesson with a screenshot or GIF (for example Roll the dice: the sentence grows word by word, the die faces highlighted). Prefer a story told through images over a list of chapters.
5. Ending: a short pitch for the author's Telegram channel (author's own, no ads, no LLM-written posts, posts when inspired). Ask for a GitHub star and issues/PRs once, in the body or here, not twice.

## Style

- Follow `~/.claude/writing-style.md`: plain, a bit ironic, no marketing, no em-dashes.
- Honest scale: five lessons, an experiment, no promises about later chapters.
- Do not duplicate the same link or call to action in several places.

## Hubs, tags, limits (checked in the editor, 2026-12-03)

- Required: language, target audience (pick one, e.g. "AI и ML"), hubs, keywords.
- Hubs: 1 to 5. Used: Искусственный интеллект, Машинное обучение*, Учебный процесс в IT, Natural Language Processing*, Научно-популярное. `*` marks profile hubs.
- Keywords: 1 to 10. Allowed characters: letters, digits, `- _ . $ + #` and spaces inside a keyword. Type each keyword followed by a comma with NO space after the comma, one at a time; typing them all at once drops most of them.
- Feed preview (text before "Читать далее"): 100 to 3000 characters, filled from the first paragraphs. Put the course link there so it is clickable in the feed.
- Cover: taken from the first image (under 1 MB).
- Format: Пост. Difficulty: Простой.
- The account has no published articles yet, so the article goes through the Sandbox (moderated, debut posts).

## Editor tricks

- Switching WYSIWYG/Markdown saves an account setting; leave it alone without asking.
- Fill the body by dispatching a `paste` event with `text/html` into the `.ProseMirror` editor. Headings become h3.
- Images: use public URLs (`https://raw.githubusercontent.com/emil14/llms-for-the-rest-of-us/master/promo/...`); Habr copies them to habrastorage. In an existing draft this happens only after the edit page is reopened: save, reopen `/ru/article/edit/<id>/`, check that every `src` starts with habrastorage.org, save again.
- The feed preview text and cover are stored separately and do not follow body edits. Update them on the settings step; the cover upload input accepts a local file.
- Russian copy: avoid calques from English ("и это оказалось отличной идеей", "пока не кликнет"). Say "кубик", not "кость".
- GIFs and screenshots: `node promo/record.mjs <out-dir> <lesson-url> writer|pairs|shots` (headless Chrome over CDP, no deps), then ffmpeg with real frame timings. See the script.

## Process

1. Draft in the editor, set hubs and tags first, then save as a draft (not publish).
2. Preview on mobile and desktop. Check that images load and code blocks are readable.
3. Publish only after the author reads the final text.
4. Optionally cross-post the same text to vc.ru (shorter, softer title) and Zen.
