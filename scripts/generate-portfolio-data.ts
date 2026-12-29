/*
  Regenerates supabase/functions/_shared/portfolioData.ts from the
  authoritative portfolio data in src/data/products.ts.

  Run automatically before every build (npm run build / prebuild) and
  on demand via:  npx tsx scripts/generate-portfolio-data.ts

  The real TypeScript module is imported and executed (through tsx), so no
  text-level rewriting of the source happens. Fields are mapped explicitly
  and validated, so structural drift fails loudly instead of silently.
*/

import { writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DATA_TS = '../src/data/products';
const OUT_FILE = 'supabase/functions/_shared/portfolioData.ts';

async function loadProducts() {
  // tsx registers a TS loader when invoked via `npx tsx`; a dynamic import of
  // the real module compiles it with full type stripping done by the compiler.
  const mod = await import(pathToFileURL(`${import.meta.dirname}/${DATA_TS}.ts`).href);
  return mod.products as unknown as RawProduct[];
}

interface RawProduct {
  slug: string;
  name: string;
  category: string;
  status: string;
  tagline: { en: string; ar: string };
  description: { en: string; ar: string };
  overview: { en: string; ar: string };
  problem: { en: string; ar: string };
  features: { en: string; ar: string }[];
  technologies: string[];
  links: { liveDemo?: string; github?: string; demoVideo?: string; licensingInquiry: boolean };
  media: { screenshots: string[]; video?: string };
  featured: boolean;
}

function fail(message: string): never {
  console.error(`generate-portfolio-data: ${message}`);
  process.exit(1);
}

function assertString(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) fail(`field ${field} is missing or empty`);
  return value;
}

function optionalString(value: unknown, field: string): string | undefined {
  if (value === undefined) return undefined;
  return assertString(value, field);
}

function stringList(value: unknown, field: string): string[] {
  if (!Array.isArray(value)) fail(`field ${field} must be an array`);
  return value.map((entry) => assertString(entry, field));
}

const products = await loadProducts();
if (!Array.isArray(products) || products.length === 0) fail('no products discovered');

const seen = new Set<string>();
const out = products.map((product, index) => {
  const where = `products[${index}]`;
  const slug = assertString(product.slug, `${where}.slug`);
  if (seen.has(slug)) fail(`duplicate slug ${slug}`);
  seen.add(slug);

  // Assistant-facing content is English-only; the bilingual `ar` fields are
  // intentionally not copied into the snapshot.
  return {
    slug,
    name: assertString(product.name, `${where}.name`),
    category: assertString(product.category, `${where}.category`),
    status: assertString(product.status, `${where}.status`),
    tagline: assertString(product.tagline?.en, `${where}.tagline.en`),
    description: assertString(product.description?.en, `${where}.description.en`),
    overview: assertString(product.overview?.en, `${where}.overview.en`),
    problem: assertString(product.problem?.en, `${where}.problem.en`),
    features: stringList(product.features?.map((f) => f?.en), `${where}.features`),
    technologies: stringList(product.technologies, `${where}.technologies`),
    featured: product.featured === true,
    links: {
      liveDemo: optionalString(product.links?.liveDemo, `${where}.links.liveDemo`),
      github: optionalString(product.links?.github, `${where}.links.github`),
      demoVideo: optionalString(product.links?.demoVideo, `${where}.links.demoVideo`),
      detailPath: `/applications/${slug}`,
    },
  };
});

const banner = `/*
  Snapshot of the portfolio data for the HASAN AI MCP edge function.

  Generated from src/data/products.ts (the authoritative source) by
  scripts/generate-portfolio-data.ts — runs automatically before every build.
  Do not edit by hand; regenerate with:  npx tsx scripts/generate-portfolio-data.ts
*/

export const PORTFOLIO_DATA = ${JSON.stringify(out, null, 2)};
`;

writeFileSync(OUT_FILE, banner);

const tmp = 'scripts/.types-shim.mjs';
if (existsSync(tmp)) unlinkSync(tmp);

console.log(`generate-portfolio-data: wrote ${out.length} projects to ${OUT_FILE}`);
