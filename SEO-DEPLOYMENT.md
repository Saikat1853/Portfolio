# Portfolio clean URLs and SEO deployment

## Clean public URLs

- `https://saikatsarkar.com/`
- `https://saikatsarkar.com/about/`
- `https://saikatsarkar.com/projects/`
- `https://saikatsarkar.com/blog/`
- `https://saikatsarkar.com/contact/`

GitHub Pages serves each inner page from its folder's `index.html`. The trailing slash is the canonical form for these folder URLs.

## What changed

- Moved each public inner page into its own folder with an `index.html`.
- Updated navigation and internal links; public pages use page-relative CSS, JavaScript, image, and document paths so nested pages resolve their assets correctly.
- Kept the old `.html` paths as immediate redirect documents with canonical links to the clean URLs.
- Added page-specific titles, meta descriptions, canonical URLs, Open Graph and Twitter metadata.
- Added Person structured data on the homepage and WebPage structured data on each public page.
- Added `robots.txt`, updated `sitemap.xml`, added `.nojekyll`, and created a simple `404.html`.
- Added semantic H1 headings to inner pages while retaining the existing visual style.

## Deploy to GitHub Pages

1. Download and extract this ZIP. The files and folders inside it are the repository-root contents.
2. Copy the extracted files and folders directly into the root of your existing GitHub repository (the same level as the current `index.html`), replacing matching files when prompted. Do **not** place them inside an additional `my-portfolio` folder.
3. Do **not** replace or delete your local `.git` folder; this ZIP intentionally excludes it.
4. Confirm that `CNAME` contains exactly `saikatsarkar.com`.
5. Commit and push the changes to the branch/folder configured in GitHub Pages.
6. Wait for the GitHub Pages deployment to finish.

## Verify after deployment

Open each URL in a browser:

- `/`
- `/about/`
- `/projects/`
- `/blog/`
- `/contact/`

Also test the legacy URLs, such as `/about.html`; they should immediately send visitors to `/about/`.

Check that CSS, images, the resume PDF, navigation, Supabase-powered sections, project cards, blog loading, and the contact form still work. If a dynamic feature fails, restore the previous version and investigate before proceeding.

## Google Search Console

1. Open the Domain property for `saikatsarkar.com`.
2. In **Sitemaps**, submit or resubmit `sitemap.xml`.
3. Inspect the five clean canonical URLs and use **Test Live URL**.
4. If each live test says the page can be indexed, request indexing for the important pages.
5. Monitor **Pages / Page indexing** over the following days and weeks. Google decides when and whether to index each URL.

Do not remove the old `.html` redirect files or change the canonical URLs back to `.html`.

## Important SEO limitation to address later

The projects, blog posts, and some About-page content are populated dynamically from Supabase in browser-side JavaScript. Search engines can sometimes render JavaScript, but this is less reliable than serving the content in the initial HTML. Blog posts also currently open in modal windows rather than having individual permanent URLs. For stronger SEO, the next improvement is to publish each important project and blog post as its own crawlable HTML page (or adopt a static-site build that generates those pages).
