import { products } from '@/data/products';
import { site } from '@/data/site';
import type { Product } from '@/types/content';

export interface ProjectSummary {
  slug: string;
  name: string;
  category: string;
  status: string;
  tagline: string;
  technologies: string[];
  hasLiveDemo: boolean;
  hasGitHub: boolean;
  hasDemoVideo: boolean;
  detailPath: string;
}

export interface ProjectDetail extends ProjectSummary {
  description: string;
  overview: string;
  problem: string;
  features: string[];
  technologies: string[];
  links: {
    liveDemo?: string;
    github?: string;
    demoVideo?: string;
    detailPath: string;
  };
}

export interface PortfolioOverview {
  totalProjects: number;
  categories: { name: string; count: number }[];
  statuses: { name: string; count: number }[];
  projects: ProjectSummary[];
}

export interface PortfolioProfile {
  name: string;
  role: string;
  tagline: string;
  projectCount: number;
  technologies: string[];
  contact: {
    emailConfigured: boolean;
    githubConfigured: boolean;
    linkedinConfigured: boolean;
    whatsappConfigured: boolean;
  };
}

function summaryOf(product: Product): ProjectSummary {
  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    status: product.status,
    tagline: product.tagline.en,
    technologies: [...product.technologies],
    hasLiveDemo: Boolean(product.links.liveDemo),
    hasGitHub: Boolean(product.links.github),
    hasDemoVideo: Boolean(product.links.demoVideo),
    detailPath: `/applications/${product.slug}`,
  };
}

export function listProjects(): ProjectSummary[] {
  return products.map(summaryOf);
}

export function searchProjects(query: string): ProjectSummary[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return listProjects();
  const words = needle.split(/\s+/);
  return products
    .filter((product) => {
      const haystack = [
        product.name,
        product.tagline.en,
        product.description.en,
        product.overview.en,
        product.category,
        product.status,
        ...product.technologies,
        ...product.features.map((f) => f.en),
      ]
        .join(' ')
        .toLowerCase();
      return words.every((word) => haystack.includes(word));
    })
    .map(summaryOf);
}

export function getProjectDetails(slug: string): ProjectDetail | null {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;
  return {
    ...summaryOf(product),
    description: product.description.en,
    overview: product.overview.en,
    problem: product.problem.en,
    features: product.features.map((f) => f.en),
    technologies: [...product.technologies],
    links: {
      liveDemo: product.links.liveDemo,
      github: product.links.github,
      demoVideo: product.links.demoVideo,
      detailPath: `/applications/${product.slug}`,
    },
  };
}

export function searchByTechnology(tech: string): ProjectSummary[] {
  const needle = tech.trim().toLowerCase();
  if (!needle) return [];
  return products
    .filter((product) =>
      product.technologies.some((t) => t.toLowerCase().includes(needle)) ||
      product.name.toLowerCase().includes(needle) ||
      product.description.en.toLowerCase().includes(needle)
    )
    .map(summaryOf);
}

export function compareProjects(slugs: string[]): ProjectDetail[] {
  return slugs
    .map((slug) => getProjectDetails(slug))
    .filter((detail): detail is ProjectDetail => detail !== null);
}

export function getPortfolioOverview(): PortfolioOverview {
  const categories = new Map<string, number>();
  const statuses = new Map<string, number>();
  for (const product of products) {
    categories.set(product.category, (categories.get(product.category) ?? 0) + 1);
    statuses.set(product.status, (statuses.get(product.status) ?? 0) + 1);
  }
  return {
    totalProjects: products.length,
    categories: [...categories].map(([name, count]) => ({ name, count })),
    statuses: [...statuses].map(([name, count]) => ({ name, count })),
    projects: listProjects(),
  };
}

export function getPortfolioProfile(): PortfolioProfile {
  const tech = new Set<string>();
  for (const product of products) {
    for (const t of product.technologies) tech.add(t);
  }
  return {
    name: site.name,
    role: 'Independent software developer — AI & Software Studio',
    tagline: 'Building intelligent digital products.',
    projectCount: products.length,
    technologies: [...tech].sort(),
    contact: {
      emailConfigured: Boolean(site.email),
      githubConfigured: Boolean(site.github),
      linkedinConfigured: Boolean(site.linkedin),
      whatsappConfigured: Boolean(site.whatsappNumber),
    },
  };
}
