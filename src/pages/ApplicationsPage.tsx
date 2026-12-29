import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { ProductGallery } from '@/components/products/ProductGallery';

export default function ApplicationsPage() {
  const { dict } = useLanguage();
  useDocumentMeta(dict.seo.applications.title, dict.seo.applications.description);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl space-y-4">
        <p className="eyebrow">{dict.brand.subtitle}</p>
        <h1 className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl">{dict.applications.title}</h1>
        <p className="text-base leading-[1.5] text-slate-400">{dict.applications.subtitle}</p>
      </div>
      <ProductGallery />
    </section>
  );
}
