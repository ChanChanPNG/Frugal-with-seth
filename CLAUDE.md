# Frugal With Seth

Static HTML/CSS/JS site on Vercel (www.frugalwithseth.com). No build step, no package.json, no tests. Clean URLs: link to `/about`, not `about.html`.

## Reading files cheaply
- Root `*.html` pages are minified onto ONE line (6-15 KB each). Grep with `-o` and a narrow pattern, and review with `git diff --word-diff=porcelain`; a plain grep or diff prints the whole page.
- Never read `assets/tools/lounge-map.html` whole (1.4 MB, data on lines 146-147). `assets/tools/gowild-calendar.html` line 115 is 44 KB of data.
- Keep pages on one line; make small exact-string edits instead of rewriting or reformatting.

## Layout
- `styles.css`: shared styles; colors are variables in `:root`. `script.js`: shared JS.
- `tools-<slug>.html`: page around a tool. `assets/tools/<slug>.html`: the tool itself, self-contained, shown in an iframe.
- Header, footer and Google Tag Manager are copied into every page, so a menu or footer change means editing all of them.
- `templates/article.html`: article starter. Steps are in README.md under "Articles".

## Adding a tool
1. Build `assets/tools/<slug>.html` (support `data-theme="dark"`, which the page sets, and add a canonical link to `/tools-<slug>`).
2. Copy `tools-split-the-bill.html` to `tools-<slug>.html`. Change the title, descriptions, og tags, canonical link, JSON-LD block, h1, intro, iframe, note, "How it works" text, "Quick answers" and "What to do next" cards. The answers are repeated word for word in the page's `FAQPage` JSON-LD, so edit both.
   - Answers quote numbers and check dates from the tool. When a tool's data changes, update its page too.
3. Add a preview at `assets/tools/previews/<slug>.png` plus a `.webp` copy (1000x625).
4. Add a card in the right section of `tools.html` and an entry in its JSON-LD list (its description also states the tool count), a link in `about.html`, and a line in `sitemap.xml`.
5. Update the tool count in `index.html`.

## Images
Pages use `.webp`; `.jpg`/`.png` originals stay as sources. Remake the `.webp` when a source changes.

## Copy
First person as Seth, plain and friendly, short sentences. Don't invent facts, numbers or experiences for him.

## Checking work
- Preview: the `site` config in `.claude/launch.json` (port 8080).
- Copy-only edits don't need a browser check. For layout changes, check one desktop and one mobile width.
- Work on a branch and merge to `main` by pull request.
