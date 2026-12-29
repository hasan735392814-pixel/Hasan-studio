import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, ExternalLink, Github, Lightbulb, Play, Scale, ShoppingBag, Wrench, Youtube } from 'lucide-react';
import { findProductBySlug, products } from '@/data/products';
import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { ActionLink } from '@/components/ui/ActionLink';
import { PlaceholderBox } from '@/components/ui/PlaceholderBox';
import { ProductLogo } from '@/components/ui/ProductLogo';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProductCard } from '@/components/products/ProductCard';
import { Reveal } from '@/components/ui/Reveal';
import { formatText } from '@/lib/format';

export default function ApplicationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { dict, lang } = useLanguage();
  const product = findProductBySlug(slug);

  useDocumentMeta(
    product ? `${product.name} | HASAN ALHAKIMI` : dict.seo.applications.title,
    product ? product.description[lang] : dict.seo.applications.description
  );

  if (!product) {
    return (
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-32 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-white">{dict.detail.notFoundTitle}</h1>
        <p className="text-slate-400">{dict.detail.notFoundText}</p>
        <ActionLink to="/applications" variant="primary" showArrow>
          {dict.common.backToApps}
        </ActionLink>
      </section>
    );
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const licensingHref = `/contact?product=${product.slug}&topic=licensing`;
  const purchaseHref = `/contact?product=${product.slug}&topic=purchase`;
  const customHref = `/contact?product=${product.slug}&topic=custom`;
  const customizationHref = `/contact?product=${product.slug}&topic=customization`;

  return (
    <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label={dict.detail.breadcrumb} className="mb-10 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="transition hover:text-mint-300">{dict.nav.home}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/applications" className="transition hover:text-mint-300">{dict.nav.applications}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-300" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <ProductLogo name={product.name} icon={product.icon} accent={product.accent} size="lg" />
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-mint-300">{dict.categories[product.category]}</p>
            <StatusBadge status={product.status} />
          </div>
        </div>
        <h1 className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl">{product.name}</h1>
        <p className="max-w-2xl text-lg leading-[1.5] text-slate-300">{product.tagline[lang]}</p>
        <div className="flex flex-wrap gap-3">
          {product.links.liveDemo ? (
            <ActionLink href={product.links.liveDemo} variant="primary">
              <Play className="h-4 w-4" aria-hidden="true" />
              {dict.common.liveDemo}
            </ActionLink>
          ) : (
            <span
              title={dict.common.notAvailable}
              aria-disabled="true"
              className="btn btn-secondary cursor-not-allowed opacity-50"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {dict.common.liveDemo}
            </span>
          )}
          {product.links.github && (
            <ActionLink href={product.links.github}>
              <Github className="h-4 w-4" aria-hidden="true" />
              {dict.common.github}
            </ActionLink>
          )}
          {product.links.demoVideo && (
            <ActionLink href={product.links.demoVideo}>
              <Youtube className="h-4 w-4" aria-hidden="true" />
              {dict.common.watchDemo}
            </ActionLink>
          )}
          {product.links.licensingInquiry && (
            <ActionLink to={licensingHref}>
              <Scale className="h-4 w-4" aria-hidden="true" />
              {dict.common.licensing}
            </ActionLink>
          )}
        </div>
      </header>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        <section className="glass-panel p-8 lg:col-span-2" aria-labelledby="overview-title">
          <h2 id="overview-title" className="mb-4 text-xl font-bold text-white">
            {dict.detail.overview}
          </h2>
          <p className="text-base leading-[1.5] text-slate-300">{product.overview[lang]}</p>
        </section>

        <aside className="glass-panel p-8" aria-labelledby="availability-title">
          <h2 id="availability-title" className="mb-4 text-xl font-bold text-white">
            {dict.detail.availability}
          </h2>
          <div className="space-y-4">
            <StatusBadge status={product.status} />
            <p className="text-sm leading-[1.5] text-slate-400">{dict.detail.statusNote[product.status]}</p>
          </div>
        </aside>

        <section className="glass-panel p-8 lg:col-span-3" aria-labelledby="problem-title">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-200 ring-1 ring-amber-300/20">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="problem-title" className="text-xl font-bold text-white">
              {dict.detail.problem}
            </h2>
          </div>
          <p className="text-base leading-[1.5] text-slate-300">{product.problem[lang]}</p>
        </section>

        <section className="glass-panel p-8 lg:col-span-3" aria-labelledby="media-title">
          <h2 id="media-title" className="mb-6 text-xl font-bold text-white">
            {dict.detail.media}
          </h2>
          {product.media.screenshots.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {product.media.screenshots.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={formatText(dict.detail.screenshotAlt, { name: product.name, index: index + 1 })}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-2xl border border-white/10 object-cover"
                />
              ))}
            </div>
          ) : (
            <PlaceholderBox label={dict.detail.screenshotsPlaceholder} className="py-14" />
          )}
          {product.media.video ? (
            <video
              src={product.media.video}
              controls
              preload="metadata"
              className="mt-6 w-full rounded-2xl border border-white/10"
            />
          ) : product.links.demoVideo ? (
            <a
              href={product.links.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-navy-900 to-navy-950 py-10 text-sm font-medium text-slate-200 transition hover:border-mint-300/40 hover:text-white"
            >
              <Youtube className="h-5 w-5 text-soft-violet-300" aria-hidden="true" />
              {dict.common.watchDemo}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <PlaceholderBox label={dict.detail.videoPlaceholder} className="mt-6 py-10" />
          )}
        </section>

        <section className="glass-panel p-8 lg:col-span-2" aria-labelledby="features-title">
          <h2 id="features-title" className="mb-6 text-xl font-bold text-white">
            {dict.detail.capabilities}
          </h2>
          {product.features.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature.en} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  {feature[lang]}
                </li>
              ))}
            </ul>
          ) : (
            <PlaceholderBox label={dict.detail.featuresPlaceholder} />
          )}
        </section>

        <section className="glass-panel p-8" aria-labelledby="tech-title">
          <h2 id="tech-title" className="mb-6 text-xl font-bold text-white">
            {dict.detail.techStack}
          </h2>
          {product.technologies.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {product.technologies.map((tech) => (
                <li key={tech} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                  <Check className="h-3 w-3 text-mint-300" aria-hidden="true" />
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <PlaceholderBox label={dict.detail.techPlaceholder} />
          )}
        </section>

        <Reveal className="lg:col-span-3">
          <section className="glass-panel p-8" aria-labelledby="inquiry-title">
            <h2 id="inquiry-title" className="mb-6 text-xl font-bold text-white">
              {dict.detail.inquiryTitle}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-5 w-5 text-mint-300" aria-hidden="true" />
                  <p className="font-medium text-white">{dict.contact.topics.purchase}</p>
                </div>
                <p className="text-sm leading-[1.5] text-slate-400">{dict.detail.purchaseText}</p>
                <ActionLink to={purchaseHref} variant="primary" size="sm" showArrow className="mt-auto self-start">
                  {dict.contact.topics.purchase}
                </ActionLink>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3">
                  <Scale className="h-5 w-5 text-mint-300" aria-hidden="true" />
                  <p className="font-medium text-white">{dict.contact.topics.licensing}</p>
                </div>
                <p className="text-sm leading-[1.5] text-slate-400">{dict.detail.licensingText}</p>
                <ActionLink to={licensingHref} variant="primary" size="sm" showArrow className="mt-auto self-start">
                  {dict.contact.topics.licensing}
                </ActionLink>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3">
                  <Wrench className="h-5 w-5 text-mint-300" aria-hidden="true" />
                  <p className="font-medium text-white">{dict.contact.topics.customization}</p>
                </div>
                <p className="text-sm leading-[1.5] text-slate-400">{dict.detail.customizationText}</p>
                <ActionLink to={customizationHref} variant="primary" size="sm" showArrow className="mt-auto self-start">
                  {dict.contact.topics.customization}
                </ActionLink>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-mint-300" aria-hidden="true" />
                  <p className="font-medium text-white">{dict.contact.topics.custom}</p>
                </div>
                <p className="text-sm leading-[1.5] text-slate-400">{dict.detail.customText}</p>
                <ActionLink to={customHref} variant="primary" size="sm" showArrow className="mt-auto self-start">
                  {dict.contact.topics.custom}
                </ActionLink>
              </div>
            </div>
          </section>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-8 text-2xl font-bold text-white">
            {dict.detail.relatedTitle}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12">
        <ActionLink to="/applications">
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {dict.common.backToApps}
        </ActionLink>
      </div>
    </article>
  );
}
