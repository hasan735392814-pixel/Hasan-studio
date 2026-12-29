import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PlaceholderBox } from '@/components/ui/PlaceholderBox';
import { ActionLink } from '@/components/ui/ActionLink';
import { Brain, Layers, Smartphone, Boxes } from 'lucide-react';

const APPROACH_ICONS = [Brain, Layers, Boxes] as const;

const EXPERTISE = [
  { key: 'ai', icon: Brain },
  { key: 'saas', icon: Layers },
  { key: 'android', icon: Smartphone },
  { key: 'digital', icon: Boxes },
] as const;

export default function AboutPage() {
  const { dict } = useLanguage();
  useDocumentMeta(dict.seo.about.title, dict.seo.about.description);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-16 max-w-2xl space-y-4">
        <p className="eyebrow">{dict.brand.subtitle}</p>
        <h1 className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl">{dict.about.title}</h1>
        <p className="text-base leading-[1.5] text-slate-400">{dict.about.subtitle}</p>
      </header>

      <Reveal>
        <section className="glass-panel grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-center sm:p-10" aria-labelledby="profile-title">
          <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-400/40 via-cyan-500/15 to-transparent text-3xl font-bold text-teal-100 ring-1 ring-teal-300/25" aria-hidden="true">
            HA
          </div>
          <div className="space-y-3">
            <h2 id="profile-title" className="text-2xl font-bold text-white">
              {dict.brand.name}
            </h2>
            <p className="text-sm font-medium text-teal-300">{dict.about.profileRole}</p>
            <p className="max-w-2xl text-base leading-[1.5] text-slate-300">{dict.about.profileText}</p>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-16">
        <section aria-labelledby="background-title" className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="background-title" className="text-2xl font-bold text-white">
              {dict.about.backgroundTitle}
            </h2>
          </div>
          <PlaceholderBox label={dict.about.backgroundPlaceholder} className="py-12" />
        </section>
      </Reveal>

      <section className="mt-20" aria-labelledby="approach-title">
        <Reveal>
          <SectionHeading id="approach-title" eyebrow={dict.brand.subtitle} title={dict.about.approachTitle} />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {dict.about.approach.map((item, index) => {
            const Icon = APPROACH_ICONS[index];
            return (
              <Reveal key={item.title} delay={index * 100}>
                <div className="glass-panel h-full p-7">
                  <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-200 ring-1 ring-teal-300/20">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-[1.5] text-slate-400">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="about-expertise-title">
        <Reveal>
          <SectionHeading id="about-expertise-title" eyebrow={dict.brand.subtitle} title={dict.about.expertiseTitle} text={dict.about.expertiseText} />
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {EXPERTISE.map(({ key, icon: Icon }, index) => (
            <Reveal key={key} delay={index * 80}>
              <li className="glass-panel flex items-start gap-4 p-6">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-white">{dict.home.expertise[key].title}</h3>
                  <p className="mt-1 text-sm leading-[1.5] text-slate-400">{dict.home.expertise[key].text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10">
          <ActionLink to="/applications" showArrow>
            {dict.common.exploreProjects}
          </ActionLink>
        </div>
      </section>
    </div>
  );
}
