import { Github, Trophy } from 'lucide-react';
import { achievements } from '@/data/achievements';
import { site } from '@/data/site';
import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import type { Achievement, AchievementKind } from '@/types/content';
import { ActionLink } from '@/components/ui/ActionLink';
import { PlaceholderBox } from '@/components/ui/PlaceholderBox';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const SECTIONS: { kind: AchievementKind; titleKey: 'hackathons' | 'projects' | 'awards' }[] = [
  { kind: 'hackathon', titleKey: 'hackathons' },
  { kind: 'project', titleKey: 'projects' },
  { kind: 'award', titleKey: 'awards' },
];

export default function AchievementsPage() {
  const { dict, lang } = useLanguage();
  useDocumentMeta(dict.seo.achievements.title, dict.seo.achievements.description);

  const kindLabel = (kind: AchievementKind) =>
    kind === 'hackathon' ? dict.achievements.hackathonKind : kind === 'project' ? dict.achievements.projectKind : dict.achievements.awardKind;

  const renderItems = (items: Achievement[]) => (
    <ul className="grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="glass-panel flex h-full flex-col gap-3 p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-teal-300">{kindLabel(item.kind)}</span>
            <span className="text-xs text-slate-500">{item.year}</span>
          </div>
          <h3 className="text-lg font-bold text-white">{item.title[lang]}</h3>
          <p className="text-sm text-slate-400">{item.organization}</p>
          {item.description && <p className="text-sm leading-[1.5] text-slate-300">{item.description[lang]}</p>}
          {item.url && (
            <div className="mt-auto pt-2">
              <ActionLink href={item.url} size="sm">
                {dict.common.viewDevpost}
              </ActionLink>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-16 max-w-2xl space-y-4">
        <p className="eyebrow">{dict.brand.subtitle}</p>
        <h1 className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl">{dict.achievements.title}</h1>
        <p className="text-base leading-[1.5] text-slate-400">{dict.achievements.subtitle}</p>
      </header>

      <div className="space-y-20">
        {SECTIONS.map(({ kind, titleKey }) => {
          const items = achievements.filter((item) => item.kind === kind);
          return (
            <section key={kind} aria-labelledby={`achievements-${kind}`}>
              <Reveal>
                <div className="mb-8 flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-amber-200" aria-hidden="true" />
                  <h2 id={`achievements-${kind}`} className="text-2xl font-bold text-white">
                    {dict.achievements[titleKey]}
                  </h2>
                </div>
                {items.length > 0 ? renderItems(items) : <PlaceholderBox label={dict.achievements.empty} className="py-12" />}
              </Reveal>
            </section>
          );
        })}

        <section aria-labelledby="achievements-links">
          <Reveal>
            <SectionHeading id="achievements-links" title={dict.achievements.linksTitle} />
            <div className="mt-8 flex flex-wrap gap-3">
              {site.devpost ? (
                <ActionLink href={site.devpost} variant="primary">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  {dict.common.viewDevpost}
                </ActionLink>
              ) : (
                <span className="btn btn-secondary cursor-not-allowed opacity-50" aria-disabled="true">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  {dict.common.viewDevpost}: {dict.achievements.linkMissing}
                </span>
              )}
              {site.github ? (
                <ActionLink href={site.github}>
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {dict.common.viewGithub}
                </ActionLink>
              ) : (
                <span className="btn btn-secondary cursor-not-allowed opacity-50" aria-disabled="true">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {dict.common.viewGithub}: {dict.achievements.linkMissing}
                </span>
              )}
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
