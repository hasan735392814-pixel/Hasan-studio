import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

export default function NotFoundPage() {
  const { dict } = useLanguage();
  useDocumentMeta(dict.seo.notFound.title, dict.seo.notFound.description);

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-32 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="text-4xl font-bold text-white">{dict.notFound.title}</h1>
      <p className="text-slate-400">{dict.notFound.text}</p>
      <Link to="/" className="btn btn-primary">
        {dict.notFound.back}
      </Link>
    </section>
  );
}
