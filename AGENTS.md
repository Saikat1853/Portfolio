# AGENTS.md — Portfolio Website

## Project purpose
Maintain and improve Saikat Sarkar's personal portfolio website and its admin dashboard.

## Read before changing code
1. Read `PROJECT_CONTEXT.md` for reconstructed project history, architecture, known decisions, and unresolved verification items.
2. Read `CHANGELOG.md` for the recorded project timeline.
3. Inspect the actual source code and current Git state before assuming documentation matches implementation.

## Technical baseline
- Frontend: vanilla HTML5, CSS3, and JavaScript (ES6).
- Icons: Font Awesome.
- Backend services: Supabase (PostgreSQL, Auth, Row Level Security, and Storage).
- Storage bucket referenced in project history: `portfolio-media`.
- Markdown rendering: marked.js.
- Public site has historically been hosted on GitHub Pages.
- Admin dashboard is under `/admin/`.
- Google Analytics setup was completed to the point that the site was recognising users, according to the user's December 25, 2026 confirmation.

Treat this as a historical baseline, not proof that every current file still uses these technologies. Verify in the repository.

## Engineering rules
- Inspect relevant files and understand existing behavior before editing.
- Prefer small, targeted changes over broad rewrites.
- Preserve the existing visual identity, responsive behavior, routes, content, and admin workflows unless the user explicitly requests a change.
- Do not introduce a framework, build system, dependency, or backend service without a clear need and user approval where appropriate.
- Avoid changing package/dependency configuration unless necessary; explain why before doing so.
- Follow the project's existing naming, formatting, and code organization conventions.
- Do not remove or weaken authentication, authorization, validation, or Row Level Security.
- Never expose Supabase service-role keys, passwords, access tokens, private credentials, or other secrets in frontend code, Git, documentation, logs, or chat.
- A Supabase URL and publishable/anon key may be used client-side only with correctly enforced RLS and authorization. Verify the actual configuration; do not assume a public key makes data safe.
- Storage upload, update, and delete policies must be restricted to the intended administrator(s), not merely any authenticated user. Verify the live policy and actual admin identity before changing policies.
- Do not invent or hardcode an administrator UUID. Retrieve the authoritative value from the project's Supabase Auth configuration when needed, and avoid copying it into public documentation.
- Do not create broad default permissions for future tables. New tables require deliberate, least-privilege RLS policies.
- Preserve business email DNS/MX records when making domain or hosting changes. Do not alter mail records unless explicitly requested and the impact is understood.
- Treat production database and DNS changes as high-impact. Explain the intended change, scope, and rollback considerations before applying them.
- Do not claim a deployment, migration, analytics event, or security fix succeeded without checking the relevant evidence.

## Workflow for each task
1. Restate the requested outcome briefly and identify affected files/services.
2. Inspect the existing implementation and relevant configuration.
3. Explain material risks or assumptions before high-impact changes.
4. Implement the smallest complete change.
5. Run relevant checks available in the repository (syntax checks, tests, build, route checks, or manual verification).
6. Review the diff for unrelated changes, regressions, secrets, and security weakening.
7. Update `CHANGELOG.md` and `PROJECT_CONTEXT.md` when behavior, architecture, configuration, or project status materially changes.
8. Report exactly what changed, what was tested, and anything not verified.

## Documentation discipline
- `AGENTS.md` contains durable instructions for coding agents.
- `PROJECT_CONTEXT.md` contains architecture, decisions, current-state notes, and open questions.
- `CHANGELOG.md` records dated, factual changes.
- Distinguish user-confirmed completion from proposed work and items that still need repository/live-service verification.
