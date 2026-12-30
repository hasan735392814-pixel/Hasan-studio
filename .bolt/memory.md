# Project memory

## Product intent & audience

- Personal developer/product portfolio (React + Vite) showcasing AI/FinTech/SaaS projects; audience is recruiters, clients, and collaborators.
- Ongoing redesign effort: complete current version state, never restart or recreate existing project records; duplicates forbidden.
- Arabic language switcher exists for interface chrome (bilingual UI), but project names/descriptions/card content must be English-only.
- HASAN AI assistant component (TensorPass-powered, `@tensorpass/aiconnect@0.1.30`) is a completed feature; site key supplied via runtime config — never hardcode, never print values in logs/reports.

## Brand personality & voice

- Premium, professional, tech-forward. English-only content tone.

## Visual design & UX direction

- Palette: navy ("Midnight Navy"), deep teal, electric mint (primary accent: header, footer, filters, detail pages), soft violet — Tailwind config + global CSS design tokens.
- Typography: Sora display font.
- Patterns: gradient-thumbnail project cards, featured + status badges, tech tags, action buttons (Details / Live Demo / GitHub / video / purchase); category filters grouping AI automation under "Artificial Intelligence"; detail pages with inline video/demo link blocks.
- HASAN AI panel has a status pill; amber "Assistant needs configuration" warning when site key unresolved; "Retry last question" button appears on tool-call failures.
- Responsive layouts required; mobile overflow at 360–430px still unverified.

## Decisions, constraints & rationale

- Central project data file; slugs/links must appear exactly once — verify programmatically before reporting.
- Known records: original 7 (SOLVORA AI, CULTUREPULSE AI, RIZQ AI, SKINTRACE AI, AYLUL, BASMATI, DemoForge AI) + RIZQ AI PAYMENTS (FinTech, featured) + HACKMIND AI (AI category, violet accent). Live endpoint reports 9 projects, 7 categories.
- Do not deploy/publish or enable billing without explicit user approval. Do not change Firebase/Supabase settings, Site Keys, wallet config, or IAM. Preserve React 18.3.1, the HASAN AI connection lifecycle, and the dynamic portfolio data architecture.
- Runtime config fix (applied earlier): `public/app-config.js` loaded in `index.html` before the bundle; hook reads runtime config first, falls back to build-time env. `.env` unchanged, git-ignored.
- MCP browser fetch failure root cause: browser MCP client sends custom headers causing a CORS preflight the deployed function rejected. Shared CORS config for `portfolio-mcp` now allows the MCP protocol headers (`MCP-Protocol-Version`, `MCP-Session-Id`, `mcp-wire-codec`, `Last-Event-ID`); a permanent live preflight regression test was added.
- **Deployed & verified (approved)**: `portfolio-mcp` edge function deployed with CORS fix only — website, keys, wallet config, Firebase, billing, IAM untouched. Live suite 19/19 PASS including browser-style preflight, tools/list (6 read-only tools), and representative tools/call (`get_portfolio_overview`). Baselines: 20/20 local tests, 4/4 discovery tests.
- Only claim TensorPass/MCP "working" after a real browser request succeeds; absence of warnings is not proof.
- Past failure mode: edits landed in wrong locations breaking syntax; always inspect current file state before editing.
- Final workflow: TypeScript + ESLint + production build must pass; report browser-specific verification separately from server-side tests.

## Open questions & assumptions

- Final MCP confirmation pending user's real browser test: hard-refresh preview on phone, re-send "What projects are on this portfolio?" — server-side fix is deployed and verified; browser success not yet confirmed.
- Published deployment still needs rebuild/re-publish (approval pending) — old bundle contains the compiled-false config check and returns SPA HTML instead of `app-config.js`.
- Project screenshots for newer records are styled placeholders; real captures pending.
- Whether legacy project records need English-only treatment — currently preserved untouched.