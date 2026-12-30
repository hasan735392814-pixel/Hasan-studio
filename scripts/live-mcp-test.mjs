// LIVE HTTP verification against the deployed portfolio-mcp edge function.
// Usage: node scripts/live-mcp-test.mjs
const BASE = 'https://bvddcqddfpinvervcdvs.supabase.co/functions/v1/portfolio-mcp';

let failures = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

async function post(body) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, headers: res.headers, json: await res.json().catch(() => null) };
}

function textOf(json) {
  return String(json?.result?.content?.[0]?.text ?? '');
}

// Browser preflight with the exact headers the in-page MCP transport sends.
// The browser blocks the POST unless every request header is allow-listed.
const SITE_ORIGIN = 'https://hasan-software-studio.bolt.host';
const preflight = await fetch(BASE, {
  method: 'OPTIONS',
  headers: {
    'Origin': SITE_ORIGIN,
    'Access-Control-Request-Method': 'POST',
    'Access-Control-Request-Headers': 'content-type, mcp-protocol-version, mcp-session-id, mcp-wire-codec',
  },
});
const allowHeaders = (preflight.headers.get('access-control-allow-headers') ?? '').toLowerCase();
const allowOrigin = preflight.headers.get('access-control-allow-origin') ?? '';
const missingHeaders = ['mcp-protocol-version', 'mcp-session-id', 'mcp-wire-codec', 'content-type'].filter(
  (h) => !allowHeaders.includes(h),
);
check(
  'LIVE browser preflight allows MCP headers',
  preflight.status === 200 && missingHeaders.length === 0 && (allowOrigin === '*' || allowOrigin === SITE_ORIGIN),
  missingHeaders.length ? `missing: ${missingHeaders.join(',')}` : `origin=${allowOrigin}`,
);

// initialize
const init = await post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'live-test', version: '1.0.0' } } });
check('LIVE initialize', init.status === 200 && init.json?.result?.serverInfo?.name === 'hasan-portfolio', init.json?.result?.serverInfo?.name ?? `status=${init.status}`);

// tools/list
const list = await post({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} });
const names = (list.json?.result?.tools ?? []).map((t) => t.name).sort();
const expected = ['compare_projects', 'get_portfolio_overview', 'get_portfolio_profile', 'get_project_details', 'search_by_technology', 'search_projects'];
check('LIVE tools/list returns 6 tools', list.status === 200 && JSON.stringify(names) === JSON.stringify(expected), names.join(','));
check('LIVE tools carry readOnlyHint', (list.json?.result?.tools ?? []).every((t) => t.annotations?.readOnlyHint === true));

async function call(id, name, args) {
  const r = await post({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });
  return { status: r.status, isError: r.json?.result?.isError === true, text: textOf(r.json) };
}

const overview = await call(3, 'get_portfolio_overview', {});
let ov = {};
try { ov = JSON.parse(overview.text); } catch {}
check('LIVE get_portfolio_overview', overview.status === 200 && ov.totalProjects === 9, `projects=${ov.totalProjects}`);
check('LIVE overview has 7 categories', Array.isArray(ov.categories) && ov.categories.length === 7, `categories=${ov.categories?.length}`);

const searchPay = await call(4, 'search_projects', { query: 'payments' });
check('LIVE search "payments" finds RIZQ AI PAYMENTS', searchPay.status === 200 && searchPay.text.includes('RIZQ AI PAYMENTS'));

const searchHack = await call(5, 'search_projects', { query: 'hackathon' });
check('LIVE search "hackathon" finds HACKMIND AI', searchHack.status === 200 && searchHack.text.includes('HACKMIND AI'));

const searchEmpty = await call(6, 'search_projects', { query: 'zzz-none' });
let emptyOk = false;
try { emptyOk = JSON.parse(searchEmpty.text).length === 0; } catch {}
check('LIVE search no-match returns empty list', searchEmpty.status === 200 && emptyOk);

const details = await call(7, 'get_project_details', { slug: 'rizq-ai-payments' });
check('LIVE details rizq-ai-payments with links', details.status === 200 && details.text.includes('rizq-ai-payments-cmp4.bolt.host') && details.text.includes('github.com/hasan735392814-pixel/rizq-ai-payments'));

const missing = await call(8, 'get_project_details', { slug: 'no-such-slug' });
check('LIVE missing project isError', missing.status === 200 && missing.isError && missing.text.includes('No such project'));

const techSupabase = await call(9, 'search_by_technology', { technology: 'supabase' });
check('LIVE technology "supabase" matches', techSupabase.status === 200 && techSupabase.text.includes('RIZQ AI PAYMENTS'));

const techFirebase = await call(10, 'search_by_technology', { technology: 'firebase' });
check('LIVE technology "firebase" matches HACKMIND AI', techFirebase.status === 200 && techFirebase.text.includes('HACKMIND AI'));

const compare = await call(11, 'compare_projects', { slugs: ['rizq-ai-payments', 'hackmind-ai'] });
check('LIVE compare both projects', compare.status === 200 && compare.text.includes('RIZQ AI PAYMENTS') && compare.text.includes('HACKMIND AI'));

const profile = await call(12, 'get_portfolio_profile', {});
let pf = {};
try { pf = JSON.parse(profile.text); } catch {}
check('LIVE get_portfolio_profile', profile.status === 200 && pf.name === 'HASAN ALHAKIMI' && Array.isArray(pf.technologies) && pf.technologies.length > 0, `tech=${pf.technologies?.length}`);

const invalid = await call(13, 'search_projects', { query: 12345 });
check('LIVE invalid args isError', invalid.status === 200 && invalid.isError);

const unknown = await call(14, 'not_a_tool', {});
check('LIVE unknown tool isError', unknown.status === 200 && unknown.isError);

const badJson = await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{not json' });
check('LIVE malformed JSON handled', badJson.status >= 400, `status=${badJson.status}`);

const unknownMethod = await post({ jsonrpc: '2.0', id: 15, method: 'bogus/method', params: {} });
check('LIVE unknown method JSON-RPC error', unknownMethod.json?.error?.code === -32601);

console.log(failures === 0 ? '\nLIVE MCP TESTS: ALL PASSED' : `\nLIVE MCP TESTS: ${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
