# Changelog — Portfolio Website

This file records progress reconstructed from ChatGPT discussions. Entries are not a substitute for Git history. Where exact implementation details were not preserved, that limitation is stated.

## 2026-12-26 — Codex continuity documentation
- Reconstructed project context from prior ChatGPT discussions.
- Added `AGENTS.md` instructions for safe, incremental repository work.
- Added `PROJECT_CONTEXT.md` with known architecture, history, preferences, and verification checklist.
- No application source code, database, DNS, or hosting configuration changed as part of this documentation preparation.

## 2026-12-26 — Midnight Aurora visual theme
- Updated `css/style.css` with centralized Aurora Light and Midnight Aurora color tokens, indigo glass navigation, cyan/violet gradients, atmospheric backgrounds, consistent buttons, profile ring styling, focus indicators, and reduced-motion support.
- Preserved existing page structure, responsive rules, JavaScript integrations, Supabase, contact form, analytics, and admin files.
- Verification: `git diff --check` completed without whitespace errors. Browser and live-service verification remain to be performed.

## 2026-12-25 — Google Analytics
- User completed Google Analytics property/tag setup steps.
- User confirmed Analytics was recognising users.
- Measurement ID, tag implementation details, and full production-domain validation were not captured in retrieved history.

## 2026-12-26 — Primary button hover glow
- Added a consistent blue/cyan glow and subtle lift effect on hover for the homepage `View Projects` button and contact `Send Message` button through the shared stylesheet.

## 2026-12-26 — Blog platform Phase 1: listing controls
- Added newest/oldest sorting, category filtering, debounced title/excerpt/category search, clear/reset controls, empty results messaging, and persistent grid/list view selection to the public blog listing.
- Added estimated reading time and keyboard-focusable article cards while preserving the existing modal reader for the next phase.
- No database schema, RLS policy, or existing blog content was changed.

## 2026-12-26 — Blog platform Phase 2: dedicated article reader
- Added `blog/article/index.html` and `js/article.js` for slug-based published article URLs.
- Added readable article styling, loading/not-found states, dynamic document metadata, and Back to Blogs navigation.
- Routed blog cards to the dedicated reader and removed the listing modal.
- No database schema or policy changes were made.

## 2026-12-26 — Blog platform Phase 3: admin rich-text editor
- Replaced the blog content textarea with a native contenteditable editor and custom toolbar.
- Added semantic formatting controls, media-library insertion compatibility, word count, reading time, and unsaved-change status.
- Preserved the existing Supabase `blogs.content` field and admin authentication; no schema or policy changes were made.
- Added editable slug/status controls, duplicate-slug validation, live preview, and fullscreen writing mode.
- Added image alt-text/caption prompts and an unsaved-changes browser warning.
- Added active toolbar states, fullscreen expand/compress icon switching, a dedicated image tool, and image width/alignment controls. List buttons use the browser's `insertUnorderedList`/`insertOrderedList` commands.

## 2026-12-26 — Blog platform Phase 4: publishing management
- Added draft/published status visibility to the admin blog table.
- Updated the dashboard blog count to count published and legacy statusless records only.
- Preserved existing Supabase authorization and made no schema or RLS changes.

## 2026-12-26 — Blog platform Phase 5: SEO, analytics and performance
- Added dynamic canonical URL, BlogPosting JSON-LD, and article metadata updates to the dedicated reader.
- Added lazy/async loading for article images.
- Added optional GA4 events for article views, searches, category filters, and view-mode changes using the existing `gtag` function.

## 2026-12-26 — Admin destructive action styling
- Standardized delete icons, delete buttons, and the confirmation Delete action with a red destructive color and hover treatment across the admin dashboard.

## 2026-12-26 — Phase 6 static verification
- Passed JavaScript syntax checks for public and admin scripts and `git diff --check`.
- Added the existing GA4 tag to the article template and corrected dynamic robots behavior for valid published articles.
- Browser-authenticated workflow, responsive visual checks, live Supabase policy verification, and real-time analytics verification remain manual checks.

## 2026-12-27 — Admin authentication guard
- Added a Supabase `getUser()` administrator guard with hidden dashboard loading state and redirect handling for signed-out, invalid, expired, refreshed, or unauthorized sessions.
- Delayed `admin/js/app.js` initialization until administrator verification succeeds.
- Added administrator verification after login and preserved the existing CRUD implementation and RLS model.

## 2026-12-27 — Global public theme switcher
- Added five centralized public theme token sets and a Supabase-backed public theme loader with Midnight Aurora fallback.
- Added guarded admin Appearance controls for preview, cancel preview, and administrator-only activation.
- Added an unapplied SQL migration for `site_theme_settings` with constrained theme IDs and administrator-only update policy.

## 2026-12-27 — Global theme migration applied
- User confirmed applying `site_theme_settings` in Supabase with explicit `anon`/`authenticated` grants, public SELECT RLS, and designated-administrator-only UPDATE RLS.
- Synchronized the repository migration file with the applied SQL.

## 2026-12-27 — Theme-aware navbar
- Added theme-specific navbar surface and border tokens for all five public themes.
- Updated the shared navbar to consume those tokens so its glass treatment changes with the active global theme.

## 2026-12-27 — Public script-order fix
- Corrected Projects and Contact script ordering so the Supabase SDK loads before `admin/js/supabase.js` and `js/theme.js`.
- Restored Projects data loading and global theme initialization on both pages.

## 2026-12-27 — Theme startup flash fix
- Public pages now synchronously apply the last selected theme from a local cache before fetching Supabase, then reconcile with the authoritative active theme.
- Admin activation records the selected theme in that cache so subsequent page visits start with the selected palette.

## 2026-12-27 — Article script-order fix
- Corrected the article page script order so Supabase initializes before the article loader and theme loader.
- Restored article fetching and theme consistency on dedicated blog article pages.

## 2026-12-27 — Monochrome Light and visitor mode preferences
- Added the sixth `monochrome-light` theme and admin preview card.
- Preserved Aurora Light as the universal light appearance for dark themes and paired Monochrome Light with Graphite Minimal in dark mode.
- Stored visitor mode locally without changing the centrally published Supabase theme.
- Updated the unapplied migration constraint to include `monochrome-light`; production migration remains pending approval.

## 2026-12-27 — Global theme and mode conflict fix
- Centralized effective-theme resolution so light mode always uses Aurora Light and dark mode uses the exact published Supabase theme.
- Separated local visitor mode storage from the cached global theme and removed the previous dark-theme remapping behavior.

## 2026-12-27 — Monochrome Light contrast refinement
- Darkened the Monochrome Light background and replaced its cyan/violet atmosphere with neutral charcoal/grey gradients.

## 2026-12-27 — Theme-aware primary buttons
- Added per-theme primary button text contrast tokens.
- Added charcoal/grey Monochrome Light button styling with white text and neutral grey hover effects for View Projects, Send Message, and shared primary actions.

## 2026-12-27 — Copper Ember hover correction
- Replaced the generic cyan hover glow on Copper Ember primary buttons with warm copper/amber gradients and shadows.

## 2026-12-25 — Domain and website updates
- User reported domain synchronisation and website changes were live.
- `saikatsarkar.com` was being used for the Hostinger business mailbox `hello@saikatsarkar.com`.
- Historical portfolio domain `saikatsarkar.in` and GitHub Pages hosting were also recorded. Exact current canonical domain/host should be verified.

## 2026-12-25 — Supabase security review
- Supabase PostgreSQL, Auth, RLS, and `portfolio-media` Storage were part of the application.
- A Storage delete policy scoped to authenticated users and the `portfolio-media` bucket was identified as overly broad.
- An administrator-only restriction was proposed.
- User subsequently confirmed the configuration work was working, but the exact final SQL policy was not preserved in the retrieved history. Inspect live policies before changing them.
- User objected to broad default permissions for future tables. Future table policies must be explicit and least-privilege.

## 2026-12-25 — Portfolio architecture and admin
- Recorded frontend stack: vanilla HTML5, CSS3, ES6 JavaScript, Font Awesome, and marked.js.
- Recorded backend: Supabase PostgreSQL/Auth/RLS and `portfolio-media` Storage.
- Admin dashboard under `/admin/` with CRUD functionality.
- Public routes recorded: `/`, `/about/`, `/projects/`, `/blog/`, `/contact/`.
- Prior history also mentions media upload/delete and backup/restore.

## 2026-07-23 — Initial portfolio baseline
- Responsive HTML/CSS/JavaScript portfolio and admin panel reported working.
- Features included dark/light mode, blogs, projects, certifications, achievements, GitHub links, and EmailJS contact form.
- `saikatsarkar.in` identified as custom domain.
- `site.webmanifest` existed; `robots.txt` and `sitemap.xml` were discussed as SEO/PWA work.

---

## Changelog rules for future updates
For each meaningful change, add a dated entry with:
- What changed.
- Why it changed.
- Files/services affected.
- Tests or verification performed.
- Any known limitation or follow-up.

Do not record a task as completed unless it was implemented and verified.
# 2026-12-27 — Projects browsing and editor upgrade
- Added public Projects search, newest/oldest sorting, persistent grid/list view controls, reset, loading/empty/no-match states, and optional Live Demo links.
- Upgraded the project editor with a contenteditable rich-text write-up area, basic formatting toolbar, media-library image insertion, URL validation, and separate Live Demo URL storage.
- Added review-only `supabase/migrations/20261227000001_projects_live_demo.sql`; it has not been applied to production.
