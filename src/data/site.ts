import type { Locale } from '@/types/content';

const digitsOnly = (value: string | undefined) => (value ?? '').replace(/\D/g, '');

const WHATSAPP_MESSAGES: Record<Locale, string> = {
  en: "Hello Hasan, I'm interested in your software products and services.",
  ar: 'مرحباً حسن، أنا مهتم بمنتجاتك وخدماتك البرمجية.',
};

export const site = {
  name: 'HASAN ALHAKIMI',
  url: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, ''),
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '',
  github: import.meta.env.VITE_GITHUB_URL?.trim() ?? '',
  linkedin: import.meta.env.VITE_LINKEDIN_URL?.trim() ?? '',
  devpost: import.meta.env.VITE_DEVPOST_URL?.trim() ?? '',
  whatsappNumber: digitsOnly(import.meta.env.VITE_WHATSAPP_NUMBER),
};

export const whatsappUrl = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}` : '';

export function whatsappUrlWithMessage(locale: Locale): string {
  if (!site.whatsappNumber) return '';
  const message = encodeURIComponent(WHATSAPP_MESSAGES[locale]);
  return `https://wa.me/${site.whatsappNumber}?text=${message}`;
}
