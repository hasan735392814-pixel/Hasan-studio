import { corsHeaders } from '../_shared/cors.ts';

const READ_ONLY: ToolSpec['annotations'] = { readOnlyHint: true, openWorldHint: false };

interface ToolSpec {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
}

const TOOLS: ToolSpec[] = [
  {
    name: 'search_projects',
    description:
      'Search portfolio projects by project name, description, category, technology, features or services. Returns matching projects with their slug, name, category, status, tagline, technologies and page path. Returns an empty list when nothing matches.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Words to search for, e.g. "payments", "hackathon" or "supabase"' },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_project_details',
    description:
      'Everything published about one portfolio project: description, overview, problem, features, technologies, status and links (live demo, GitHub, demo video, detail page). Use the slug returned by search_projects.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Project slug from search_projects' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'compare_projects',
    description:
      'Compare two or more portfolio projects using their actual published data. Returns each project\u2019s full details side by side. Use the slugs returned by search_projects.',
    inputSchema: {
      type: 'object',
      properties: {
        slugs: {
          type: 'array',
          items: { type: 'string' },
          minItems: 2,
          maxItems: 4,
          description: 'Two to four project slugs from search_projects',
        },
      },
      required: ['slugs'],
    },
  },
  {
    name: 'search_by_technology',
    description:
      'Find all portfolio projects using a specific technology, framework, language or platform, e.g. "React", "Firebase", "Supabase", "TypeScript".',
    inputSchema: {
      type: 'object',
      properties: {
        technology: { type: 'string', description: 'Technology, framework, language or platform name' },
      },
      required: ['technology'],
    },
  },
  {
    name: 'get_portfolio_overview',
    description:
      'Accurate overview of the whole portfolio: total project count, category counts, status counts and the full project list with slugs.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'get_portfolio_profile',
    description:
      'Developer profile: name, role, tagline, project count, technologies used across the portfolio and which contact channels are configured. Contains no private credentials.',
    inputSchema: { type: 'object', properties: {} },
  },
];

// Portfolio data is embedded at build time from the project's own data module
// (src/data/products.ts is bundled by the Vite build of this function's import graph).
// To keep a single source of truth, this function reads a JSON snapshot generated
// from src/data/products.ts. See shared/portfolioData.ts.
import { PORTFOLIO_DATA } from '../_shared/portfolioData.ts';

interface IncomingProduct {
  slug: string;
  name: string;
  category: string;
  status: string;
  tagline: string;
  description: string;
  overview: string;
  problem: string;
  features: string[];
  technologies: string[];
  links: { liveDemo?: string; github?: string; demoVideo?: string; detailPath: string };
}

const products = PORTFOLIO_DATA as IncomingProduct[];

function summary(p: IncomingProduct) {
  return {
    slug: p.slug,
    name: p.name,
    category: p.category,
    status: p.status,
    tagline: p.tagline,
    technologies: p.technologies,
    hasLiveDemo: Boolean(p.links.liveDemo),
    hasGitHub: Boolean(p.links.github),
    hasDemoVideo: Boolean(p.links.demoVideo),
    detailPath: p.links.detailPath,
  };
}

function searchProjects(args: Record<string, unknown>) {
  const query = String(args.query ?? '').trim().toLowerCase();
  if (!query) return [];
  const words = query.split(/\s+/);
  return products
    .filter((p) => {
      const haystack = [p.name, p.tagline, p.description, p.overview, p.category, p.status, ...p.technologies, ...p.features]
        .join(' ')
        .toLowerCase();
      return words.every((w) => haystack.includes(w));
    })
    .map(summary);
}

function getProjectDetails(args: Record<string, unknown>) {
  const slug = String(args.slug ?? '').trim();
  return products.find((p) => p.slug === slug) ?? null;
}

function compareProjects(args: Record<string, unknown>) {
  const slugs = Array.isArray(args.slugs) ? args.slugs.map(String) : [];
  return slugs
    .map((slug) => products.find((p) => p.slug === slug) ?? null)
    .filter((p): p is IncomingProduct => p !== null);
}

function searchByTechnology(args: Record<string, unknown>) {
  const tech = String(args.technology ?? '').trim().toLowerCase();
  if (!tech) return [];
  return products
    .filter((p) =>
      p.technologies.some((t) => t.toLowerCase().includes(tech)) ||
      p.name.toLowerCase().includes(tech) ||
      p.description.toLowerCase().includes(tech)
    )
    .map(summary);
}

function getPortfolioOverview() {
  const categories = new Map<string, number>();
  const statuses = new Map<string, number>();
  for (const p of products) {
    categories.set(p.category, (categories.get(p.category) ?? 0) + 1);
    statuses.set(p.status, (statuses.get(p.status) ?? 0) + 1);
  }
  return {
    totalProjects: products.length,
    categories: [...categories].map(([name, count]) => ({ name, count })),
    statuses: [...statuses].map(([name, count]) => ({ name, count })),
    projects: products.map(summary),
  };
}

function getPortfolioProfile() {
  const tech = new Set<string>();
  for (const p of products) for (const t of p.technologies) tech.add(t);
  return {
    name: 'HASAN ALHAKIMI',
    role: 'Independent software developer — AI & Software Studio',
    tagline: 'Building intelligent digital products.',
    projectCount: products.length,
    technologies: [...tech].sort(),
  };
}

function callTool(name: string, args: Record<string, unknown>) {
  switch (name) {
    case 'search_projects': {
      if (typeof args.query !== 'string' || !args.query.trim()) {
        return { isError: true, text: 'Tool error: query is required' };
      }
      return searchProjects(args);
    }
    case 'get_project_details': {
      const detail = getProjectDetails(args);
      if (!detail) return { isError: true, text: 'Tool error: No such project' };
      return detail;
    }
    case 'compare_projects': {
      const slugs = Array.isArray(args.slugs) ? args.slugs : [];
      if (slugs.length < 2) return { isError: true, text: 'Tool error: provide at least two slugs' };
      const result = compareProjects(args);
      if (result.length === 0) return { isError: true, text: 'Tool error: No such projects' };
      return result;
    }
    case 'search_by_technology': {
      if (typeof args.technology !== 'string' || !args.technology.trim()) {
        return { isError: true, text: 'Tool error: technology is required' };
      }
      return searchByTechnology(args);
    }
    case 'get_portfolio_overview':
      return getPortfolioOverview();
    case 'get_portfolio_profile':
      return getPortfolioProfile();
    default:
      return { isError: true, text: `Tool error: Unknown tool ${name}` };
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json', Allow: 'POST' },
    });
  }

  try {
    const body = await req.json();
    const method = body.method;

    if (method === 'initialize') {
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: body.id,
          result: {
            protocolVersion: body.params?.protocolVersion ?? '2025-06-18',
            capabilities: { tools: {} },
            serverInfo: { name: 'hasan-portfolio', version: '1.0.0' },
          },
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    if (method === 'tools/list') {
      return new Response(
        JSON.stringify({ jsonrpc: '2.0', id: body.id, result: { tools: TOOLS.map((t) => ({ ...t, annotations: READ_ONLY })) } }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    if (method === 'tools/call') {
      const name = String(body.params?.name ?? '');
      const args = (body.params?.arguments ?? {}) as Record<string, unknown>;
      const outcome = callTool(name, args);
      if ('isError' in outcome && outcome.isError) {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id: body.id,
            result: { isError: true, content: [{ type: 'text', text: outcome.text }] },
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        );
      }
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: body.id,
          result: { content: [{ type: 'text', text: JSON.stringify(outcome) }] },
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    return new Response(JSON.stringify({ jsonrpc: '2.0', id: body.id ?? null, error: { code: -32601, message: `No such method: ${method}` } }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'MCP request failed' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
