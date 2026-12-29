import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, Brain, Layers, Smartphone, Sparkles, Trophy } from 'lucide-react';
import { products } from '@/data/products';
import { achievements } from '@/data/achievements';
import { useLanguage } from '@/i18n/useLanguage';
import { useInView } from '@/lib/useInView';
import { ActionLink } from '@/components/ui/ActionLink';
import { PlaceholderBox } from '@/components/ui/PlaceholderBox';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductLogo } from '@/components/ui/ProductLogo';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';

export function HeroSection() {
  const { dict } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const stats = [
    { value: `${products.length}`, label: dict.home.studioTitle },
    { value: `${products.filter((p) => p.links.github).length}`, label: dict.common.github },
    { value: `${products.filter((p) => p.links.liveDemo).length}`, label: dict.common.liveDemo },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 start-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-mint-500/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 end-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/8 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-20 end-1/4 h-[22rem] w-[22rem] rounded-full bg-soft-violet-500/[0.06] blur-3xl" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-28">
        <div className="space-y-7">
          <p className="eyebrow animate-fade-up">{dict.home.heroEyebrow}</p>
          <h1 className="animate-fade-up text-balance text-4xl font-bold leading-[1.15] text-white [animation-delay:120ms] sm:text-5xl lg:text-6xl">
            <span className="gradient-text">{dict.home.heroTitle}</span>
          </h1>
          <p className="animate-fade-up max-w-xl text-base leading-[1.5] text-slate-400 [animation-delay:240ms] sm:text-lg">
            {dict.home.heroText}
          </p>
          <div className="animate-fade-up flex flex-wrap gap-3 [animation-delay:360ms]">
            <ActionLink to="/applications" variant="primary" showArrow>
              {dict.common.exploreProjects}
            </ActionLink>
            <ActionLink to="/contact" variant="secondary">
              {dict.common.contactUs}
            </ActionLink>
          </div>
          <dl className="animate-fade-up grid grid-cols-3 gap-4 pt-6 [animation-delay:480ms]">
            {stats.map((stat) => (
              <div key={stat.label} className="border-s border-white/10 ps-4">
                <dd className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</dd>
                <dt className="mt-1 text-xs text-slate-400">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div ref={ref} className={`reveal ${inView ? 'is-visible' : ''}`}>
          <div className="animate-float">
            <div className="glass-panel relative p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm font-medium text-white">{dict.home.studioTitle}</p>
                <Sparkles className="h-5 w-5 text-mint-300" aria-hidden="true" />
              </div>
              <ul className="divide-y divide-white/10">
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link
                      to={`/applications/${product.slug}`}
                      className="flex items-center gap-4 py-4 transition hover:translate-x-1 rtl:hover:-translate-x-1"
                    >
                      <ProductLogo name={product.name} icon={product.icon} accent={product.accent} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium text-white">{product.name}</span>
                        <span className="block truncate text-xs text-slate-400">{dict.categories[product.category]}</span>
                      </span>
                      <StatusBadge status={product.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DeveloperIntro() {
  const { dict } = useLanguage();
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] lg:px-8">
      <Reveal>
        <SectionHeading eyebrow={dict.brand.subtitle} title={dict.home.introTitle} />
      </Reveal>
      <Reveal delay={120}>
        <div className="glass-panel flex flex-col gap-6 p-8">
          <p className="text-base leading-[1.5] text-slate-300">{dict.home.introText}</p>
          <div>
            <ActionLink to="/about" size="sm" showArrow>
              {dict.home.introLink}
            </ActionLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function FeaturedProducts() {
  const { dict } = useLanguage();
  const allProducts = products;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="featured-title">
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <SectionHeading id="featured-title" eyebrow={dict.brand.subtitle} title={dict.home.featuredTitle} text={dict.home.featuredText} />
        </Reveal>
        <Reveal delay={120}>
          <ActionLink to="/applications" showArrow>
            {dict.common.exploreProjects}
          </ActionLink>
        </Reveal>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {allProducts.map((product, index) => (
          <Reveal key={product.slug} delay={(index % 3) * 100}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const EXPERTISE_ITEMS = [
  { key: 'ai', icon: Brain },
  { key: 'saas', icon: Layers },
  { key: 'android', icon: Smartphone },
  { key: 'digital', icon: Boxes },
] as const;

export function ExpertiseSection() {
  const { dict } = useLanguage();
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="expertise-title">
      <Reveal>
        <SectionHeading id="expertise-title" eyebrow={dict.brand.subtitle} title={dict.home.expertiseTitle} text={dict.home.expertiseText} />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {EXPERTISE_ITEMS.map(({ key, icon: Icon }, index) => (
          <Reveal key={key} delay={index * 80}>
            <div className="glass-panel group h-full p-6 transition duration-500 hover:-translate-y-1 hover:border-cyan-300/40">
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200 ring-1 ring-cyan-300/20 transition group-hover:bg-cyan-400/20">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-white">{dict.home.expertise[key].title}</h3>
              <p className="mt-2 text-sm leading-[1.5] text-slate-400">{dict.home.expertise[key].text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function AchievementsPreview() {
  const { dict } = useLanguage();
  const items = achievements.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="achievements-preview-title">
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <SectionHeading id="achievements-preview-title" eyebrow={dict.nav.achievements} title={dict.home.achievementsTitle} text={dict.home.achievementsText} />
        </Reveal>
        <Reveal delay={120}>
          <ActionLink to="/achievements" showArrow>
            {dict.nav.achievements}
          </ActionLink>
        </Reveal>
      </div>
      <Reveal>
        {items.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-3">
            {items.map((item) => (
              <li key={item.id} className="glass-panel p-6">
                <Trophy className="mb-4 h-5 w-5 text-amber-200" aria-hidden="true" />
                <p className="font-bold text-white">{item.title.en}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {item.organization} · {item.year}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <PlaceholderBox label={dict.home.achievementsEmpty} className="py-12">
            <ArrowRight className="h-4 w-4 text-slate-500 rtl:rotate-180" aria-hidden="true" />
          </PlaceholderBox>
        )}
      </Reveal>
    </section>
  );
}

export function HomeContactSection() {
  const { dict } = useLanguage();
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="home-contact-title">
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="space-y-6 lg:col-span-2">
          <SectionHeading id="home-contact-title" eyebrow={dict.nav.contact} title={dict.home.contactTitle} text={dict.home.contactText} />
          <ContactInfo />
        </Reveal>
        <Reveal delay={120} className="lg:col-span-3">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
