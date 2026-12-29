/*
 * HASAN AI MCP protocol tests — runs the ACTUAL deployed edge function source
 * (supabase/functions/portfolio-mcp/index.ts) over real HTTP requests.
 *
 * Deno.serve is shimmed so the same handler that runs in production is mounted
 * on a local Node HTTP server; every request below is a real fetch() round-trip.
 *
 * Run: npx vite-node scripts/mcp-protocol-test.ts
 */
import http from 'node:http';
import type { AddressInfo } from 'node:net';

// Shim Deno.serve BEFORE importing the function so it registers its handler here.
let handler: ((req: Request) => Promise<Response>) | null = null;
(globalThis as { Deno?: unknown }).Deno = {
  serve: (fn: (req: Request) => Promise<Response>) => {
    handler = fn;
    return { finished: Promise.resolve() };
  },
};

await import('../supabase/functions/portfolio-mcp/index');
if (!handler) throw new Error('edge function never registered a handler');

const server = http.createServer((req, res) => {
  void (async () => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = Buffer.concat(chunks).toString('utf8');
    const request = new Request(`http://127.0.0.1${req.url ?? '/'}`, {
      method: req.method,
      headers: req.headers as unknown as HeadersInit,
      body: req.method === 'GET' || req.method === 'OPTIONS' ? undefined : body,
    });
    const response = await (handler as (r: Request) => Promise<Response>)(request);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  })();
});

await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address() as AddressInfo;
const endpoint = `http://127.0.0.1:${port}/functions/v1/portfolio-mcp`;

let failures = 0;
function check(name: string, ok: boolean, detail = ''): void {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

async function post(body: unknown): Promise<Response> {
  return fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

// --- transport level ---
const preflight = await fetch(endpoint, { method: 'OPTIONS' });
check('CORS preflight returns 200 + allow headers', preflight.status === 200 && Boolean(preflight.headers.get('access-control-allow-origin')), `status=${preflight.status}`);

const blocked = await fetch(endpoint, { method: 'GET' });
check('non-POST rejected with 405', blocked.status === 405, `status=${blocked.status}`);

// --- initialize ---
const init = await (await post({
  jsonrpc: '2.0', id: 1, method: 'initialize',
  params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0.0' } },
})).json();
check('initialize returns server info', init?.result?.serverInfo?.name === 'hasan-portfolio', init?.result?.serverInfo?.name ?? 'none');

// --- tools/list ---
const list = await (await post({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} })).json();
const toolNames: string[] = (list?.result?.tools ?? []).map((t: { name: string }) => t.name).sort();
const expected = ['compare_projects', 'get_portfolio_overview', 'get_portfolio_profile', 'get_project_details', 'search_by_technology', 'search_projects'];
check('tools/list returns all six tools', JSON.stringify(toolNames) === JSON.stringify(expected), toolNames.join(','));
check('tools carry readOnlyHint annotations', (list?.result?.tools ?? []).every((t: { annotations?: { readOnlyHint?: boolean } }) => t.annotations?.readOnlyHint === true));

async function callTool(id: number, name: string, args: Record<string, unknown>) {
  const res = await post({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });
  const json = await res.json();
  const text = String(json?.result?.content?.[0]?.text ?? '');
  return { ok: res.ok, isError: json?.result?.isError === true, text };
}

// --- all six tools against real data ---
const overview = await callTool(3, 'get_portfolio_overview', {});
const overviewData = JSON.parse(overview.text);
check('get_portfolio_overview returns 9 projects', overview.ok && overviewData.totalProjects === 9, `count=${overviewData.totalProjects}`);
check('overview covers 7 categories', Array.isArray(overviewData.categories) && overviewData.categories.length === 7, `categories=${overviewData.categories?.length}`);

const search = await callTool(4, 'search_projects', { query: 'payments' });
check('search_projects "payments" finds RIZQ AI PAYMENTS', search.ok && search.text.includes('RIZQ AI PAYMENTS'));

const searchHack = await callTool(5, 'search_projects', { query: 'hackathon' });
check('search_projects "hackathon" finds HACKMIND AI', searchHack.ok && searchHack.text.includes('HACKMIND AI'));

const searchEmpty = await callTool(6, 'search_projects', { query: 'zzz-no-such-project' });
check('search_projects with no match returns empty list', searchEmpty.ok && JSON.parse(searchEmpty.text).length === 0);

const details = await callTool(7, 'get_project_details', { slug: 'rizq-ai-payments' });
check('get_project_details returns links incl. video', details.ok && details.text.includes('rizq-ai-payments-cmp4.bolt.host') && details.text.includes('github.com/hasan735392814-pixel/rizq-ai-payments'));

const missing = await callTool(8, 'get_project_details', { slug: 'no-such-slug' });
check('missing project returns isError result', missing.ok && missing.isError && missing.text.includes('No such project'));

const tech = await callTool(9, 'search_by_technology', { technology: 'supabase' });
check('search_by_technology "supabase" matches', tech.ok && tech.text.includes('RIZQ AI PAYMENTS'));

const techFirebase = await callTool(10, 'search_by_technology', { technology: 'firebase' });
check('search_by_technology "firebase" matches HACKMIND AI', techFirebase.ok && techFirebase.text.includes('HACKMIND AI'));

const compare = await callTool(11, 'compare_projects', { slugs: ['rizq-ai-payments', 'hackmind-ai'] });
check('compare_projects returns both projects', compare.ok && compare.text.includes('RIZQ AI PAYMENTS') && compare.text.includes('HACKMIND AI'));

const profile = await callTool(12, 'get_portfolio_profile', {});
const profileData = JSON.parse(profile.text);
check('get_portfolio_profile returns profile + technologies', profile.ok && profileData.name === 'HASAN ALHAKIMI' && Array.isArray(profileData.technologies) && profileData.technologies.length > 0, `tech=${profileData.technologies?.length}`);

// --- error handling ---
const invalid = await callTool(13, 'search_projects', { query: 12345 });
check('invalid arguments rejected as error result', invalid.ok && invalid.isError);

const unknownTool = await callTool(14, 'not_a_tool', {});
check('unknown tool rejected as error result', unknownTool.ok && unknownTool.isError);

const badJson = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{not json' });
check('malformed JSON handled without crash', (await badJson.text()).length >= 0 && badJson.status >= 400 ? badJson.status === 500 : badJson.ok, `status=${badJson.status}`);

const unknownMethod = await post({ jsonrpc: '2.0', id: 15, method: 'bogus/method', params: {} });
const unknownMethodJson = await unknownMethod.json();
check('unknown method returns JSON-RPC error', unknownMethodJson?.error?.code === -32601);

server.close();
console.log(failures === 0 ? '\nMCP PROTOCOL TESTS PASSED' : `\n${failures} MCP TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
