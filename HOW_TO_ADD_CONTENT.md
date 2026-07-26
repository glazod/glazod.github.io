# How to add a new project or insight article

The site now generates project cards, article listings, and the tag
filters automatically from two folders. You never need to touch the
navigation, the styling, or any JavaScript to add new content — just
add one file in the right place.

## Adding a new project

1. Duplicate any existing file in `_projects/` (e.g. `_projects/auditboard.html`) and rename it — the filename becomes the page's URL, so `_projects/my-new-project.html` publishes at `/my-new-project.html`. **Use lowercase words separated by hyphens (`my-new-project.html`) — avoid underscores and `&` in the filename.** GitHub Pages' build silently failed to publish several project pages that had underscores in their source filename; hyphens are the safe, proven pattern.
2. Replace the block between the two `---` lines at the top (the "front matter") with this project's details:

   ```yaml
   ---
   title: "My New Project"
   description: "One sentence describing it for the card and search engines."
   image: "/assets/project/my-new-project.png"
   category: "Finance Systems"
   tags: ["Analytics", "Automation"]
   tools: ["Power BI"]
   date: 2026-03-01
   developed: "2026"
   last_updated: "2026"
   time_saved: "TBD"
   cost_savings: "TBD"
   ---
   ```

   - `date` controls sort order ("Newest") — use the format `YYYY-MM-DD`, no quotes.
   - `tags` and `tools` are the little pill badges — keep them consistent with tags already used elsewhere (check `_projects/` for existing ones) so the tag filter buttons don't multiply pointlessly.
   - `time_saved` / `cost_savings` can be left off entirely if unknown — it'll show "TBD" automatically.
3. Below the second `---`, write the page body using the same pattern as the existing projects: a `<section class="toc">` table of contents, then one `<section id="...">` per topic (Executive Summary, Problem Statement, etc.). You don't need `<html>`, `<head>`, navigation, or footer — the site adds all of that automatically.
4. Add the project's screenshot/thumbnail to `assets/project/` and point `image:` at it.
5. Commit and push. The homepage, `/projects.html`, and the tag filters all update on their own — nothing else to edit.

## Adding a new insight article

1. Add a new file to `_insights/`, named after the article (e.g. `_insights/why-audit-teams-need-data-literacy.html`). This becomes its URL: `/insights/why-audit-teams-need-data-literacy/`.
2. Front matter:

   ```yaml
   ---
   title: "Why Audit Teams Need Data Literacy"
   description: "One sentence for the card and search engines."
   pillar: "Execution & Delivery"
   tags: ["AI", "Finance", "Leadership"]
   date: 2026-03-01
   word_count: 1200
   ---
   ```

   - `word_count` just drives the "X min read" label — an honest estimate is fine, it doesn't need to be exact.
   - `pillar` is the colored tag shown on the article and its card — reuse an existing pillar name where it fits (check `_insights/` for the current list) rather than inventing a new one for every post.
3. Below the front matter, write the article body as plain HTML paragraphs (`<p>...</p>`, `<h2>...</h2>`, etc.) — no boilerplate needed.
4. Commit and push. `/insights.html` and the homepage's featured list pick it up automatically.

Five placeholder articles already exist in `_insights/` (from the original site plan) with real titles/tags but a "coming soon" body — open any of those and replace the placeholder paragraph with the real article whenever you're ready.

## What NOT to touch (unless you mean to)

- **`_layouts/`, `_includes/`** — these are the shared nav, footer, and page shell used by *every* page. Editing them changes the whole site at once (which is the point if you want to, e.g., add a new nav link — do it once in `_includes/nav.html` and it appears everywhere).
- **`js/projects-data.js`, `js/insights-data.js`** — these are auto-generated from the collections at build time. Don't hand-edit them; any changes will be overwritten by the next build. If a project/article isn't showing up, the fix is always in `_projects/`/`_insights/`, not here.
- **`_config.yml`** — controls the collections and URL patterns. No need to touch this for routine content additions.
- **File names** inside `_projects/`/`_insights/` become part of the public URL — pick the final name before it's live, since renaming later breaks anyone who bookmarked or linked the old URL.

## Quick sanity check before pushing

- Every front-matter block needs matching `---` lines top and bottom, and string values with special characters (`&`, `:`) should be wrapped in quotes, e.g. `title: "Concur T&E"`.
- `tags:` and `tools:` are lists — use square brackets: `["A", "B"]`, not bare words.
- If something looks broken after pushing, the most common cause is a small YAML typo in one new file's front matter — check that file first.
