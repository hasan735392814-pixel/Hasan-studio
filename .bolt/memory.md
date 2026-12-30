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
- Known records: original 7 (SOLVORA AI, CULTUREPULSE AI, RIZQ AI, SKINTRACE AI, AYLUL, BASMATI, DemoForge AI) + RIZQ AI PAYMENTS (FinTech, featured) + HACKMIND AI (AI category, violet accent).
- Do not deploy/publish or enable billing without explicit user approval. Do not change Firebase/Supabase settings, Site Keys, wallet config, or IAM. Preserve React 18.3.1, the HASAN AI connection lifecycle, and the dynamic portfolio data architecture.
- Runtime config fix (applied earlier): `public/app-config.js` loaded in `index.html` before the bundle; hook reads runtime config first, falls back to build-time env. `.env` unchanged, git-ignored. Published site (`hasan-software-studio.bolt.host`) needs re-publish to serve it; approval pending.
- MCP browser fetch failure root cause (confirmed by server-side preflight probe): the in-browser MCP client (`McpToolSource` → `StreamableHTTPClientTransport`) sends custom headers (`MCP-Protocol-Version`, `mcp-session-id`, `mcp-wire-codec`), triggering a CORS preflight; the deployed `portfolio-mcp` edge function's allow-list (`Content-Type, Authorization, X-Client-Info, Apikey`) rejected them, so the browser cancelled the POST → "Failed to fetch". Raw curl tests never trigger preflights, which is why 18/18 live HTTP tests passed.
- Fix (in source, awaiting deploy approval): shared CORS config for `portfolio-mcp` now allows the MCP protocol headers; added a permanent live preflight regression test. No tool logic, data, keys, or wallet code touched.
- Baseline MCP tests: 20/20 local, 4/4 discovery; live suite now 19 tests — the new preflight test intentionally fails until redeploy.
- Six MCP tools remain registered and callable; verified via local tests.
- Only claim TensorPass/MCP "working" after a real browser request succeeds; absence of warnings is not proof.
- Past failure mode: edits landed in wrong locations breaking syntax; always inspect current file state before editing.
- Final workflow: TypeScript + ESLint + production build must pass; report browser-specific verification separately from server-side tests.

## Open questions & assumptions

- Awaiting explicit approval to redeploy `portfolio-mcp` edge function; after deploy, re-run all 19 live tests (expect 19/19) and have user hard-refresh the preview and re-send "What projects are on this portfolio?" to confirm a real browser success.
- Published deployment still needs rebuild/re-publish (approval pending) — old bundle contains the compiled-false config check and returns SPA HTML instead of `app-config.js`.
- Project screenshots for newer records are styled placeholders; real captures pending.
- Whether legacy project records need English-only treatment — currently preserved untouched.