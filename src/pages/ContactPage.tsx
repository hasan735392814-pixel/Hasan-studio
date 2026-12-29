import { useSearchParams } from 'react-router-dom';
import { findProductBySlug } from '@/data/products';
import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';

export default function ContactPage() {
  const { dict } = useLanguage();
  const [params] = useSearchParams();
  useDocumentMeta(dict.seo.contact.title, dict.seo.contact.description);

  const productSlug = params.get('product') ?? '';
  const product = findProductBySlug(productSlug);
  const topic = params.get('topic') ?? 'general';

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-14 max-w-2xl space-y-4">
        <p className="eyebrow">{dict.nav.contact}</p>
        <h1 className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl">{dict.contact.title}</h1>
        <p className="text-base leading-[1.5] text-slate-400">{dict.contact.subtitle}</p>
        {product && (
          <p className="inline-flex rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-1.5 text-sm text-teal-200">
            {product.name}
          </p>
        )}
      </header>

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm defaultProductSlug={product?.slug ?? ''} defaultTopic={topic} />
        </div>
        <div className="lg:col-span-2">
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
