import { Github, Linkedin, Mail, MessageCircle, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';
import { site, whatsappUrl } from '@/data/site';
import { ProductLogo } from '@/components/ui/ProductLogo';

export function SiteFooter() {
  const { dict } = useLanguage();
  const year = new Date().getFullYear();

  const socialLinks = [
    site.github && { href: site.github, label: dict.contact.github, icon: Github },
    site.linkedin && { href: site.linkedin, label: dict.contact.linkedin, icon: Linkedin },
    site.devpost && { href: site.devpost, label: 'Devpost', icon: Trophy },
    site.email && { href: `mailto:${site.email}`, label: dict.contact.email, icon: Mail },
    whatsappUrl && { href: whatsappUrl, label: dict.contact.whatsapp, icon: MessageCircle },
  ].filter((link): link is { href: string; label: string; icon: typeof Github } => Boolean(link));

  const exploreLinks = [
    { to: '/', label: dict.nav.home },
    { to: '/applications', label: dict.nav.applications },
    { to: '/about', label: dict.nav.about },
    { to: '/achievements', label: dict.nav.achievements },
    { to: '/contact', label: dict.nav.contact },
  ];

  return (
    <footer className="mt-24 border-t border-white/10 bg-navy-950/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <ProductLogo name={dict.brand.name} icon={Sparkles} accent="teal" />
            <span>
              <span className="block text-sm font-bold tracking-wide text-white">{dict.brand.name}</span>
              <span className="block text-xs text-slate-400">{dict.brand.subtitle}</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-[1.5] text-slate-400">{dict.brand.tagline}</p>
        </div>

        <nav aria-label={dict.footer.navTitle}>
          <h2 className="mb-4 text-sm font-bold text-white">{dict.footer.navTitle}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-slate-400 transition hover:text-mint-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">{dict.footer.connectTitle}</h2>
          {socialLinks.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <link.icon className="h-4 w-4" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">{dict.common.notConfigured}</p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          &copy; {year} {dict.brand.name}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
