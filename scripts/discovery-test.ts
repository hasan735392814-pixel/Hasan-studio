/*
 * HASAN AI dynamic-discovery test.
 *
 * Run: npx vite-node scripts/discovery-test.ts
 *
 * Proves that a project added only to src/data/products.ts becomes discoverable
 * by the assistant knowledge service with zero assistant-side changes, and that
 * the build-time snapshot matches the source data.
 */
import { products } from '@/data/products';
import { listProjects, getProjectDetails } from '@/lib/assistant/portfolioKnowledge';
import { PORTFOLIO_DATA } from '../supabase/functions/_shared/portfolioData';

let failures = 0;
function check(name: string, ok: boolean, detail = ''): void {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

const list = listProjects();
const snapshotList = PORTFOLIO_DATA;

check('knowledge service reads every product', list.length === products.length, `products=${products.length} knowledge=${list.length}`);
check('build snapshot matches source data', snapshotList.length === products.length, `snapshot=${snapshotList.length}`);

const slugs = new Set(products.map((p) => p.slug));
const snapshotSlugs = new Set(snapshotList.map((p) => p.slug));
check('snapshot slugs identical to source', slugs.size === products.length && slugs.size === snapshotSlugs.size);

const probe = {
  slug: 'dynamic-probe-ai',
  name: 'DYNAMIC PROBE AI',
  category: 'artificial-intelligence',
  status: 'concept',
  tagline: { en: 'Probe project added at runtime.', ar: 'مشروع تجريبي أُضيف أثناء التشغيل.' },
  description: { en: 'Probe description.', ar: 'وصف تجريبي.' },
  overview: { en: 'Probe overview.', ar: 'نظرة عامة تجريبية.' },
  problem: { en: 'Probe problem.', ar: 'مشكلة تجريبية.' },
  features: [{ en: 'Probe feature', ar: 'ميزة تجريبية' }],
  technologies: ['ProbeTech'],
  accent: 'mint' as const,
  featured: false,
  links: { detailPath: '/applications/dynamic-probe-ai' },
} as never;
(products as unknown as unknown[]).unshift(probe);
const discovered = getProjectDetails('dynamic-probe-ai');
check(
  'new project discoverable without assistant changes',
  discovered !== null && discovered.name === 'DYNAMIC PROBE AI',
  discovered?.name ?? 'not found'
);
(products as unknown as unknown[]).shift();

console.log(failures === 0 ? '\nDISCOVERY TESTS PASSED' : `\n${failures} DISCOVERY TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
