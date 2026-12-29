# Project memory

## Product intent & audience

- Personal developer/product portfolio (React + Vite) showcasing AI/FinTech/SaaS projects; audience is recruiters, clients, and collaborators.
- Ongoing redesign effort: complete current version state, never restart or recreate existing project records; duplicates forbidden.
- Arabic language switcher exists for interface chrome (bilingual UI), but project names/descriptions/card content must be English-only.
- HASAN AI assistant component (TensorPass-powered, `@tensorpass/aiconnect@0.1.30`) is a completed feature; site key supplied via env config — never hardcode, never print values in logs/reports.

## Brand personality & voice

- Premium, professional, tech-forward. English-only content tone.

## Visual design & UX direction

- Palette: navy ("Midnight Navy"), deep teal, electric mint (primary accent: header, footer, filters, detail pages), soft violet — Tailwind config + global CSS design tokens.
- Typography: Sora display font.
- Patterns: gradient-thumbnail project cards, featured + status badges, tech tags, action buttons (Details / Live Demo / GitHub / video / purchase); category filters grouping AI automation under "Artificial Intelligence"; detail pages with inline video/demo link blocks.
- HASAN AI panel has a status pill; amber "Assistant needs configuration" warning when site key unresolved.
- Responsive layouts required; mobile overflow at 360–430px still unverified.

## Decisions, constraints & rationale

- Central project data file; slugs/links must appear exactly once — verify programmatically before reporting.
- Known records: original 7 (SOLVORA AI, CULTUREPULSE AI, RIZQ AI, SKINTRACE AI, AYLUL, BASMATI, DemoForge AI) + RIZQ AI PAYMENTS (FinTech, featured) + HACKMIND AI (AI category, violet accent).
- Do not deploy/publish or enable billing without explicit user approval. Do not change Firebase/Supabase settings. Preserve React 18.3.1 and completed HASAN AI components.
- Env-var root cause (proven): Vite statically inlines `import.meta.env.VITE_*` at transform time; bundles built before `.env` existed have the config check compiled to a constant `false`. Restarting the long-running Vite process doesn't reliably fix it.
- Permanent fix (applied): runtime config via `public/app-config.js` (served fresh from disk, unprocessed by Vite), loaded in `index.html` before the bundle; hook reads runtime config first, falls back to build-time env. Files touched: `public/app-config.js`, `index.html`, `src/lib/assistant/useHasanAssistant.ts`, `src/components/assistant/HasanAssistant.tsx`. `.env` unchanged, git-ignored.
- Config-loading chain fully verified (this turn): script tag order in `index.html`, config keys present in `public/` and `dist/`, fresh build preserves the tag, assistant reads runtime config at call time (never cached as missing), no runtime errors.
- Key finding: the **preview** serves files straight from the project directory, so it picks up `app-config.js` immediately; the **published site** (`hasan-software-studio.bolt.host`) returns SPA HTML for `/app-config.js` because its deployment predates the fix — re-publish required (approval pending).
- Lesson: environment mismatches in preview may be stale build-time inlining, not missing config — prefer runtime-resolvable config for deploy-sensitive values.
- Only claim TensorPass "connected" after observing a real live provider conversation; absence of the warning is not proof.
- Past failure mode: edits landed in wrong locations breaking syntax; always inspect current file state before editing.
- Final workflow: TypeScript + ESLint + production build must pass; report covers files changed, projects added/preserved, English-only verification, build results.

## Open questions & assumptions

- User must hard-refresh the preview (Ctrl+Shift+R) and confirm the amber warning is replaced by the status pill; live TensorPass conversation test still pending ("List all projects in my portfolio…" message).
- If warning persists after hard refresh: preview may be serving cached HTML — next step is reopening the preview panel entirely.
- Published deployment needs a rebuild/re-publish (with approval) — its bundle permanently contains the compiled-false check and returns HTML instead of `app-config.js`; runtime config makes future publishes environment-var-free.
- Project screenshots for newer records are styled placeholders; real captures pending.
- Whether legacy project records need English-only treatment — currently preserved untouched.