import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, ShoppingBag, Youtube } from 'lucide-react';
import { useLanguage } from '@/i18n/useLanguage';
import type { Product } from '@/types/content';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ActionLink } from '@/components/ui/ActionLink';

const THUMBNAIL_TONES: Record<Product['accent'], string> = {
  teal: 'from-teal-500/25 via-navy-900 to-navy-950 text-teal-200',
  cyan: 'from-cyan-500/25 via-navy-900 to-navy-950 text-cyan-200',
  emerald: 'from-emerald-500/25 via-navy-900 to-navy-950 text-emerald-200',
  violet: 'from-soft-violet-500/25 via-navy-900 to-navy-950 text-soft-violet-200',
};
// Thumbnails intentionally keep their existing gradient system; card body and
// actions pick up the Midnight Luxury surfaces from the shared tokens.

export function ProductCard({ product }: { product: Product }) {
  const { dict, lang } = useLanguage();
  const detailPath = `/applications/${product.slug}`;
  const Icon = product.icon;

  return (
    <article className="glass-panel group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-mint/40 hover:shadow-[0_30px_70px_-32px_rgb(56_217_197/0.3)]">
      <Link
        to={detailPath}
        aria-label={product.name}
        className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${THUMBNAIL_TONES[product.accent]}`}
      >
        <Icon
          className="h-16 w-16 transition duration-500 group-hover:scale-110"
          strokeWidth={1.25}
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        {product.featured && (
          <span className="absolute start-4 top-4 rounded-full border border-mint-300/30 bg-navy-950/70 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-mint-200 backdrop-blur">
            {dict.home.featuredBadge}
          </span>
        )}
        <span className="absolute end-4 top-4">
          <StatusBadge status={product.status} />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-mint-300">
          {dict.categories[product.category]}
        </p>
        <h3 className="mt-2 text-xl font-bold text-white">
          <Link to={detailPath} className="transition hover:text-mint-200">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-[1.5] text-slate-400">{product.description[lang]}</p>

        {product.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {product.technologies.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-navy-600/70 bg-navy-900/60 px-2.5 py-0.5 text-[11px] text-slate-300"
              >
                {tech}
              </li>
            ))}
            {product.technologies.length > 4 && (
              <li className="rounded-full border border-navy-600/70 bg-navy-900/60 px-2.5 py-0.5 text-[11px] text-slate-400">
                +{product.technologies.length - 4}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <ActionLink to={detailPath} variant="primary" size="sm">
            {dict.common.details}
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          </ActionLink>
          {product.links.liveDemo && (
            <ActionLink href={product.links.liveDemo} size="sm" ariaLabel={`${product.name} live demo`}>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.common.liveDemo}
            </ActionLink>
          )}
          {product.links.github && (
            <a
              href={product.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${product.name} GitHub repository`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy-600 bg-navy-900/70 text-slate-300 transition hover:border-mint/60 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {product.links.demoVideo && (
            <a
              href={product.links.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${product.name} demo video`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy-600 bg-navy-900/70 text-slate-300 transition hover:border-mint/60 hover:text-white"
            >
              <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {product.links.licensingInquiry && (
            <a
              href={`/contact?product=${product.slug}&topic=purchase`}
              aria-label={`${product.name} purchase inquiry`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy-600 bg-navy-900/70 text-slate-300 transition hover:border-mint/60 hover:text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
