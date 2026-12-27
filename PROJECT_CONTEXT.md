# Portfolio Website — Project Context

Last inspected and updated: 2026-12-26  
Owner/project: Saikat Sarkar — personal portfolio website  
Purpose: provide Codex with portable project context. This document is a reconstruction of conversation history, not a substitute for inspecting the repository and live services.

## 1. Project overview
A personal portfolio website for Saikat Sarkar, with public-facing profile/content pages and an administrative dashboard for managing portfolio content. The project has evolved from a static portfolio into a site with Supabase-backed content and administration, plus Google Analytics.

## 2. Domains, hosting, and email
- Original/previous portfolio domain referenced: `saikatsarkar.in`.
- A later migration involved `saikatsarkar.com`, registered through Hostinger.
- The user reported that synchronisation and changes were live on December 25, 2026.
- GitHub Pages is the recorded hosting platform. The exact current production host, canonical domain, DNS records, and redirect configuration must be checked in the repository and provider dashboards.
- Public routes recorded during the migration work: `/`, `/about/`, `/projects/`, `/blog/`, `/contact/`.
- The user created `hello@saikatsarkar.com` with Hostinger. Preserve mail DNS/MX records during any future website-domain work.
- Do not assume the `.in` to `.com` migration, redirects, canonical tags, or DNS configuration are fully correct without live verification.

## 3. Frontend and libraries
Historical implementation details:
- HTML5, CSS3, vanilla JavaScript (ES6); no frontend framework was identified.
- Font Awesome for icons.
- marked.js for Markdown rendering.
- Responsive layout.
- Dark/light mode.
- Public content areas include profile/about information, projects, blogs, certifications, achievements, and GitHub links.
- Contact form previously used EmailJS.
- A `site.webmanifest` existed during the earlier development period.
- SEO/PWA work previously discussed included `robots.txt` and `sitemap.xml`; their current presence and correctness are unknown.

Verify actual files and dependencies before relying on this list.

## 4. Public routes and admin
Routes recorded in prior migration discussions:
- `/`
- `/about/`
- `/projects/`
- `/blog/`
- `/contact/`

Administrative dashboard:
- Located at `/admin/`.
- Supports CRUD operations for portfolio content.
- Supabase authentication is used for administrative access.
- Prior history also mentions media upload and delete, plus backup/restore functionality.
- Confirm exact modules, data models, and current behavior from source code; do not infer table names or schema from this summary.

## 5. Supabase architecture and security
Recorded services:
- Supabase PostgreSQL database.
- Supabase Authentication.
- Row Level Security (RLS).
- Storage bucket: `portfolio-media`.
- Public frontend historically contains the Supabase project URL and public/anon (publishable) key. These are not equivalent to a service-role secret; safety depends on correctly configured RLS, storage policies, and admin authorization.
- Never place service-role keys or other secrets in frontend files or version control.

Security review history:
- On December 25, 2026, a storage delete policy was identified as too broad: it applied to the `authenticated` role and filtered by the `portfolio-media` bucket, which could allow any authenticated user to delete objects in that bucket.
- An administrator-only restriction was proposed. Earlier conversation context records an administrator UUID, but this project document intentionally does not reproduce it. Retrieve the authoritative admin identity from Supabase Auth when required.
- The conversation later records the user's confirmation that the security/configuration work was completed and the site was working. However, the exact final SQL and final policies are not preserved in the retrieved history.
- Therefore, inspect the live Storage policies and database RLS policies before making further changes. Do not reapply a proposed policy blindly or assume the final configuration.
- The user explicitly questioned broad default permissions for future tables. Do not create blanket/default access policies for future tables. Apply least privilege per table and operation.

## 6. Google Analytics
- Google Analytics setup began on December 25, 2026.
- The user added the website URL/property information and configured the property/tag flow.
- The user confirmed that Analytics was recognising users.
- Exact Measurement ID, tag installation method, consent configuration, event configuration, and production-domain coverage are not present in retrieved history. Do not invent these values.
- Verify the actual tag in the source and use the Analytics real-time/debug view to confirm page views on the intended canonical domain before changing it.

## 7. User preferences and constraints
- Preserve the existing design and avoid unnecessary visual redesign.
- Prefer targeted changes that do not disturb working features.
- Explain security-sensitive permission changes; do not silently broaden access.
- Avoid unnecessary dependencies or architectural changes.
- The user expects the agent to understand the existing implementation before making updates.
- Keep public site, admin dashboard, Supabase integration, analytics, and business email functioning together.

## 8. Reconstructed progress timeline
### July 23, 2026
- Portfolio and admin panel reported working before hosting.
- Responsive HTML/CSS/JavaScript frontend.
- Features included dark/light mode, blogs, projects, certifications, achievements, GitHub links, and EmailJS.
- `saikatsarkar.in` identified as custom domain.
- `site.webmanifest` existed; SEO/PWA files such as `robots.txt` and `sitemap.xml` were discussed.

### December 25, 2026 — migration and backend review
- Website used GitHub Pages.
- Supabase DB/Auth/RLS and `portfolio-media` storage were in use.
- `/admin/` CRUD dashboard was present.
- Clean public routes were part of domain migration work.
- Supabase public URL/key exposure was discussed; distinguish public anon/publishable credentials from secret service-role credentials.
- Overly broad storage delete access was identified; administrator-only restriction was proposed.
- User later confirmed the changes were working, but exact final SQL is unavailable in the retrieved conversation summary.

### December 25, 2026 — domain email and analytics
- Hostinger mailbox `hello@saikatsarkar.com` was created.
- Portfolio domain synchronisation/changes were reported live.
- Google Analytics setup was completed to the point that Analytics recognised users.

## 9. Open verification checklist
These are verification tasks, not claims that something is broken:
- [x] Inspect repository tree and identify actual entry points, CSS/JS files, admin files, and configuration.
- [x] Confirm the repository's configured canonical domain (`saikatsarkar.com`) and GitHub Pages references; live hosting still needs provider verification.
- [ ] Verify HTTP/HTTPS, redirects, clean routes, canonical URLs, and 404 behavior.
- [ ] Confirm mail DNS/MX records are untouched and `hello@saikatsarkar.com` remains functional if DNS is changed.
- [ ] Inspect Supabase schema, RLS policies, Auth configuration, and Storage policies (especially upload/update/delete for `portfolio-media`).
- [x] Inspect client-side files for service-role keys or other obvious secrets; none were found in the current checkout. Git history/live provider still needs separate review.
- [ ] Confirm admin authorization is restricted to the intended administrator.
- [x] Verify the source tag and Measurement ID (`G-M67DKVE1K7`); real-time page views on the canonical production domain remain unverified.
- [ ] Check `robots.txt`, `sitemap.xml`, metadata, Open Graph tags, and `site.webmanifest` if these remain part of the site.
- [ ] Run responsive, accessibility, console, and broken-link checks.
- [x] Document tables referenced and admin features from source; live schema and policy definitions remain unverified.

## 10. Important unknowns — do not fabricate
The retrieved ChatGPT history does not establish:
- Exact current repository tree or branch.
- Exact database table names, columns, relationships, or SQL migrations.
- Exact final RLS and Storage policy definitions.
- Exact admin UUID or current admin identity.
- Exact Supabase project URL or public key.
- Exact Google Analytics Measurement ID or tag implementation.
- Exact current canonical domain, DNS records, redirects, or production hosting configuration.
- Whether all earlier SEO/PWA recommendations were implemented.

## 11. Repository verification (2026-12-26)

The checked-out repository is a static GitHub Pages style site with no package manifest, build configuration, Supabase migrations, SQL policy files, or server-side runtime. The current branch is `main` at commit `ade61b4` and has the documentation files `AGENTS.md`, `PROJECT_CONTEXT.md`, and `CHANGELOG.md` untracked. The top-level structure includes public page folders (`about/`, `projects/`, `blog/`, `contact/`), legacy redirect HTML files, `css/`, `js/`, `assets/`, `admin/`, and an empty `api/contact.js`.

Verified public implementation:
- Clean route entry points exist at `/`, `/about/`, `/projects/`, `/blog/`, and `/contact/`; each inner route has an `index.html`. `CNAME` contains `saikatsarkar.com`, and `robots.txt`/`sitemap.xml` point to that domain.
- Google Analytics gtag.js is included in all five public route entry pages with Measurement ID `G-M67DKVE1K7`. Repository inspection cannot prove that production real-time collection is currently working.
- Supabase browser client configuration is in `admin/js/supabase.js`, using project URL `https://vgudgxgqtfwphipmxojx.supabase.co` and a publishable key. No service-role key was found in the inspected client files.
- Public pages query `projects`, `blogs`, `about_cards`, `certificates`, and `skills`. Markdown is rendered with marked.js. The public content is browser-rendered, and blog/project details use modal views.
- Contact submission uses EmailJS in `contact/index.html` and `js/contact.js` with public client/service/template identifiers; `api/contact.js` is zero bytes and is not used by the form.

Verified admin implementation:
- Login is in `admin/index.html` and calls Supabase `auth.signInWithPassword`. The protected dashboard file is named `admin/dasboard.html` (misspelled). `admin/js/auth.js` redirects only when the path ends in `dashboard.html`, so the filename and guard condition do not match and the protection behavior needs a browser verification/fix decision.
- `admin/js/app.js` implements CRUD for `projects`, `blogs`, `certificates`, `about_cards`, and `skills`; media list/upload/move/delete and WebP conversion for `portfolio-media`; storage and certificate counters; and JSON export/import for projects, blogs, and certificates.
- The repository contains no authoritative database schema, Auth administrator identity, RLS definitions, or Storage policy definitions. Live Supabase policy/Auth verification therefore remains outstanding and was not claimed here.

Current discrepancies and limitations:
- The project history says EmailJS and Supabase are in use, which is confirmed, but it also describes server/API and policy details that are absent from this checkout.
- The README lists `dashboard.html`, while the actual file is `dasboard.html`.
- `PROJECT_CONTEXT.md` previously treated Analytics recognition and Supabase security completion as historical user confirmations; source inspection can verify the tag/configuration but not live analytics or policy state.
- `.nojekyll` is described in `SEO-DEPLOYMENT.md` and `readme.md` but is not present in the repository tree inspected.

## 12. Visual theme implementation (2026-12-26)

The public site now uses a centralized Midnight Aurora / Royal Indigo and Cyan design system in `css/style.css`. Light mode uses Aurora Light tokens and dark mode uses Midnight Aurora tokens through the existing `data-theme="dark"` mechanism. Shared navigation, active links, profile ring, highlighted hero text, primary and secondary buttons, form controls, cards, modal backdrop, focus indicators, atmospheric gradients, and reduced-motion behavior were updated without changing page markup, routes, integrations, or JavaScript behavior.

Primary action buttons use a shared cyan/indigo hover glow: this applies to the homepage View Projects action and the contact page Send Message action.

Phase 1 of the blog platform upgrade adds client-side sorting, category filtering, debounced search, reset/empty states, persistent grid/list view preference, and estimated reading time to `/blog/`. Published rows are selected from the existing `blogs` query; no schema or RLS changes were made. Modal reading remains temporarily in place until the dedicated article reader phase is implemented and approved.

Phase 2 adds `/blog/article/?slug=...`, which loads a published article by slug from Supabase, handles missing/invalid/unavailable articles, renders a dedicated readable article layout, updates title/description/Open Graph metadata, and provides a Back to Blogs link. Blog cards now navigate to this route and the listing modal has been removed. Dynamic metadata remains subject to JavaScript crawler limitations.

Phase 3 adds a native contenteditable rich-text editor to the admin blog form with a custom accessible toolbar for bold, italic, underline, strike-through, paragraphs, headings, lists, blockquotes, links, clear formatting, undo/redo, word count, and estimated reading time. The editor saves semantic HTML into the existing `blogs.content` field and reuses the existing media picker. A native editor was chosen over adding a CDN editor/build dependency to keep the no-build vanilla architecture and existing admin bundle unchanged.

Phase 3 also includes editable slug generation, draft/published status selection, duplicate-slug checking, live preview, and fullscreen writing mode. These use existing `slug`/`status` fields and do not apply schema or policy changes.

The editor also prompts for alt text and an optional caption when inserting a Media Library image, and warns before leaving with unsaved editor changes.

Phase 4 publishing management now displays draft/published status in the admin blog table and counts only published (plus legacy statusless) records in the dashboard blog statistic. The editor writes the existing `status` field and public queries exclude drafts; no RLS or schema changes were applied.

Phase 5 adds dynamic article canonical metadata, BlogPosting JSON-LD, lazy/async loading for article images, and optional GA4 events for article views, searches, category filters, and grid/list changes. It reuses the existing `gtag` installation and does not add another tag or automatic page-view call. Dynamic metadata remains limited by JavaScript execution support in crawlers and social scrapers.

Admin destructive actions now share a red icon, border, hover, and confirmation-button treatment through `admin/css/admin.css`, covering delete actions across content, blogs, projects, skills, certificates, and media.

Phase 6 static verification completed for JavaScript syntax and Git whitespace. The article template now includes the existing GA4 tag and changes its initial noindex state to index/follow only after a published article loads; missing/unpublished results remain noindex.

The admin dashboard now uses `admin/js/auth.js` as an administrator guard. It verifies a session with `getSession()`, validates the server-side user with `auth.getUser()`, compares the UUID to the designated administrator, hides the dashboard until verification succeeds, and redirects unauthorized/invalid sessions to `/admin/`. `app.js` waits for the guard promise before initializing CRUD functionality; the login page performs the same administrator check after password login.

Editor toolbar state is synchronized with the current selection, including bold, italic, underline, strike-through, bulleted and numbered lists. Fullscreen toggles its expand/compress icon and keeps the image insertion control visible. Clicking an inserted image offers width and left/center/right alignment controls; images remain responsive and resizable within the editor.

Global public themes are defined through `data-public-theme` CSS tokens for Midnight Aurora, Aurora Light, Ocean Depths, Copper Ember, and Graphite Minimal. `js/theme.js` loads the active theme from `site_theme_settings` with Midnight Aurora fallback. The guarded admin dashboard includes Appearance preview/activation controls. The user confirmed that the `site_theme_settings` migration was applied in Supabase with explicit table grants, public SELECT policy, and designated-administrator-only UPDATE policy.

Navbar glass backgrounds and borders now use theme-specific `--bg-nav` and `--nav-border` tokens, so the navbar changes with the globally active theme instead of retaining the indigo default.

The public theme loader applies the last selected valid theme from `localStorage` synchronously before refreshing the authoritative Supabase value, eliminating the Midnight Aurora flash on subsequent visits. The cache is only a startup optimization; Supabase remains authoritative.

The dedicated article page now loads the Supabase SDK before its client/theme scripts, preventing an early client initialization error that blocked article queries and theme loading.

The theme system now includes `monochrome-light`. Visitor mode is stored locally and is independent from the globally published theme: light mode maps dark themes to Aurora Light, while dark mode restores the visitor's previously selected dark theme. Monochrome Light maps to Graphite Minimal in dark mode. The migration constraint has been updated locally; the production constraint still requires a separately approved migration.

Theme conflict fix: `js/theme.js` now has the single theme registry and resolution function. It resolves exactly `displayMode === 'light' ? 'aurora-light' : globallyPublishedTheme`; the visitor mode is stored in `public-theme-mode`, while the cached Supabase value is stored separately as `public-active-theme`. Monochrome Light remains `monochrome-light` in dark mode. Legacy `theme` storage is only read as a compatibility fallback.

Monochrome Light now uses darker neutral grey/charcoal tokens and neutral atmospheric gradients to remove the bluish cast.

Primary action buttons now use per-theme contrast tokens. Monochrome Light uses white text on charcoal buttons with a grey hover treatment; the other themes use theme-specific dark text values selected for contrast against their accent gradients.

Copper Ember primary buttons now override the generic cyan hover glow with copper/amber gradients, warm borders, and restrained amber shadows.

The Projects and Contact pages now load the Supabase CDN before the shared Supabase client/theme loader. This prevents an early `window.supabase` error that stopped Projects data loading and prevented theme application on those pages.

Resolve these by inspecting the checked-out repository and, when authorized, the relevant provider dashboards. Do not put credentials or secrets in these documentation files.
## Projects feature upgrade (2026-12-27)
The public Projects page now fetches projects once and supports case-insensitive search across title, summary, tags, and content; newest/oldest sorting; persistent grid/list view selection; and reset/no-results states. Cards and the detail modal preserve repository links and add `live_demo_url` links when populated.

The admin project form retains existing CRUD fields and currently-building progress, while adding a contenteditable write-up editor with basic formatting commands and media-library image insertion, separate repository/live-demo URL inputs, and HTTP(S) validation. Existing plain-text/HTML `content` values remain editable and render in the public modal.

The repository includes the review-only migration `supabase/migrations/20261227000001_projects_live_demo.sql` to add nullable `projects.live_demo_url` with an HTTP(S) check. It has not been applied to production. Browser/Supabase CRUD verification remains a manual follow-up.
