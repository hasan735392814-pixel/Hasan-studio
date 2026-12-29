import type { LucideIcon } from 'lucide-react';

export type Locale = 'en' | 'ar';

export interface Bilingual {
  en: string;
  ar: string;
}

export const PRODUCT_CATEGORIES = [
  'artificial-intelligence',
  'fintech',
  'business-saas',
  'productivity',
  'social',
  'health-beauty',
  'ai-automation',
  'android',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

// Filter groups: a filter chip may cover several underlying categories.
export const FILTER_CATEGORY_GROUPS: Record<string, readonly ProductCategory[]> = {
  all: PRODUCT_CATEGORIES,
  'artificial-intelligence': ['artificial-intelligence', 'ai-automation'],
  fintech: ['fintech'],
  saas: ['business-saas'],
  productivity: ['productivity'],
  social: ['social'],
  'health-beauty': ['health-beauty'],
  'ai-automation': ['ai-automation'],
  android: ['android'],
} as const;

export type ProductFilter = keyof typeof FILTER_CATEGORY_GROUPS;

export const PRODUCT_FILTERS = Object.keys(FILTER_CATEGORY_GROUPS) as ProductFilter[];

export const PRODUCT_STATUSES = ['available', 'concept', 'in-development', 'beta', 'live'] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export type AccentTone = 'teal' | 'cyan' | 'emerald' | 'violet';

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  status: ProductStatus;
  featured: boolean;
  icon: LucideIcon;
  accent: AccentTone;
  tagline: Bilingual;
  description: Bilingual;
  overview: Bilingual;
  problem: Bilingual;
  features: Bilingual[];
  technologies: string[];
  links: {
    liveDemo?: string;
    github?: string;
    demoVideo?: string;
    licensingInquiry: boolean;
  };
  media: {
    screenshots: string[];
    video?: string;
  };
}

export const INQUIRY_TYPES = [
  'general',
  'purchase',
  'licensing',
  'custom',
  'customization',
  'collaboration',
  'other',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export type AchievementKind = 'hackathon' | 'project' | 'award';

export interface Achievement {
  id: string;
  kind: AchievementKind;
  title: Bilingual;
  organization: string;
  year: string;
  description?: Bilingual;
  url?: string;
}
