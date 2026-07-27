# How to add a new project or insight article

This is a plain HTML/CSS/JS site — no build step, no server required.
Every page is a complete, self-contained file: you can double-click any
`.html` file and it opens correctly in a browser, nav/footer and all.
The only "shared" pieces are two small data files that drive the
homepage and listing pages.

## Folder structure

```
index.html              homepage
about-me/about.html      About page
projects.html            full projects listing
insights.html            full insights listing
projects/                one .html file per project (case studies)
insights/                one .html file per article
assets/
  project-assets/        thumbnail + diagram images for project pages
  favicon/                favicons
css/                      style.css, utilities.css
js/                       shared scripts + the two data files below
```

## Adding a new project

1. Copy an existing file in `projects/` (e.g. `projects/auditboard.html`) and rename it, e.g. `projects/my-new-project.html`. That becomes its URL: `daniellazo.com/projects/my-new-project.html`.
2. In the new file, update:
   - `<title>` and the `description` meta tag near the top.
   - The `<h1>` and the `<div class="meta">` block (Developed / Last Updated / Annual Time Saved / Annual Cost Savings).
   - The `<section class="toc">` table of contents links and the `<section id="...">` blocks below it — one per topic (Executive Summary, Problem Statement, etc.), matching the existing pages' structure.
   - Leave the `<nav>` block and the `<footer id="footer">` block exactly as they are — that's the shared nav/footer, copied into every page on purpose. Note every link and asset path inside `projects/*.html` starts with `../` since the file lives one folder below the root (e.g. `../css/style.css`, `../about-me/about.html`) — copying an existing project page keeps this correct automatically.
3. Add a thumbnail image to `assets/project-assets/` for the homepage card.
4. Open `js/projects-data.js` and add one entry to the `projects` array (copy an existing entry as a starting point):

   ```js
   {
     title: "My New Project",
     file: "projects/my-new-project.html",
     description: "One sentence for the card and search engines.",
     image: "assets/project-assets/my-new-project.png",
     category: "Finance Systems",
     tags: ["Analytics", "Automation"],
     tools: ["Power BI"],
     date: "2026-03-01"
   }
   ```

   `tags`/`category` should reuse names already used elsewhere (check the file) so the tag filter buttons on `projects.html` don't multiply. `date` is only used when a visitor picks "Newest"/"Oldest" from the sort dropdown on the full listing page.

That's it — the homepage and `projects.html` both read from this one array automatically.

## Adding a new insight article

Same pattern, in the `insights/` folder:

1. Copy an existing file, e.g. `insights/cfo-in-the-age-of-ai.html`, rename it — that becomes `daniellazo.com/insights/your-new-slug.html`.
2. Update the `<title>`, description, `<h1>`, and the pillar/date/read-time line, then replace the placeholder paragraph with the real article body (plain `<p>`/`<h2>` tags — no boilerplate needed beyond what's already there).
3. Everything in the nav/footer inside an `insights/` page is prefixed `../` (e.g. `../about-me/about.html`, `../css/style.css`) since the file lives one folder below the root — copying an existing insights page keeps this correct automatically.
4. Add an entry to the `insights` array in `js/insights-data.js`:

   ```js
   {
     title: "Your New Article Title",
     file: "insights/your-new-slug.html",
     description: "One sentence for the card and search engines.",
     pillar: "Execution & Delivery",
     tags: ["AI", "Finance", "Leadership"],
     date: "2026-03-01",
     wordCount: 1200
   }
   ```

   `wordCount` just drives the "X min read" label shown on the card — an honest estimate is fine.

Five placeholder articles already exist with real titles/tags but a "coming soon" body — open any `insights/*.html` file and replace that one paragraph with the real article whenever it's ready. No other changes needed.

## Rearranging the homepage

The homepage shows the **first 6 entries, in the order they appear**, from `projects-data.js` and `insights-data.js` — not sorted by date. To change what shows on the homepage or in what order, just cut and paste an entry to a different position in the array in that file. Moving an entry to the top of the list makes it the first card shown.

The full listing pages (`projects.html`, `insights.html`) default to that same "Featured" order too, but visitors can switch to Newest / Oldest / By Pillar using the dropdown — that doesn't change the homepage or the underlying file, just what that visitor sees.

## What NOT to touch (unless you mean to)

- **The `<nav>` and `<footer>` blocks** — these are intentionally copy-pasted into every page rather than shared from one file, since that's what lets any page be opened directly with no server. If you want to change the nav or footer (e.g. add a new link), you'll need to make the same edit in every `.html` file — search-and-replace across files is the easiest way to do this consistently.
- **`js/script.js`** — runs the hamburger menu and fills in the footer year. No reason to touch this for routine content additions.
- **`js/home-preview.js`** — renders the homepage's featured project/insight cards from the two data files. Only edit this if you're changing *how* cards render, not to add content (that's what the data files are for).
- **File names** become part of the public URL — pick the final name before it's live; renaming later breaks anyone who bookmarked or linked the old URL.

## Previewing locally before you push

Just double-click any `.html` file, or open it in VS Code and use its built-in preview / drag it into a browser tab. Every page is fully self-contained (relative links to its own CSS/JS/images), so there's no server to start and nothing that behaves differently once it's live — what you see locally is exactly what GitHub Pages will serve.
