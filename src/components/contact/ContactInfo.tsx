import { Github, Linkedin, Mail, MessageCircle, type LucideIcon } from 'lucide-react';
import { site, whatsappUrl } from '@/data/site';
import { useLanguage } from '@/i18n/useLanguage';
import { WhatsAppButton } from '@/components/contact/WhatsAppButton';

interface InfoRow {
  key: string;
  label: string;
  icon: LucideIcon;
  href: string;
  display: string;
  hint?: string;
}

export function ContactInfo() {
  const { dict } = useLanguage();

  const rows: InfoRow[] = [
    {
      key: 'email',
      label: dict.contact.email,
      icon: Mail,
      href: site.email ? `mailto:${site.email}` : '',
      display: site.email,
    },
    {
      key: 'github',
      label: dict.contact.github,
      icon: Github,
      href: site.github,
      display: site.github,
    },
    {
      key: 'linkedin',
      label: dict.contact.linkedin,
      icon: Linkedin,
      href: site.linkedin,
      display: site.linkedin,
    },
    {
      key: 'whatsapp',
      label: dict.contact.whatsapp,
      icon: MessageCircle,
      href: whatsappUrl,
      display: site.whatsappNumber ? `+${site.whatsappNumber}` : '',
      hint: dict.contact.whatsappHint,
    },
  ];

  return (
    <div className="glass-panel p-6 sm:p-8">
      <h2 className="mb-4 text-lg font-bold text-white">{dict.contact.infoTitle}</h2>
      <ul className="divide-y divide-white/10">
        {rows.map((row) => (
          <li key={row.key} className="flex items-center gap-4 py-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-200 ring-1 ring-teal-300/20">
              <row.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white">{row.label}</p>
              {row.href ? (
                <a
                  href={row.href}
                  target={row.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="block truncate text-sm text-teal-300 transition hover:text-teal-200"
                >
                  {row.display}
                </a>
              ) : (
                <p className="text-sm text-slate-500">{dict.common.notConfigured}</p>
              )}
              {row.hint && row.href && <p className="text-xs text-slate-500">{row.hint}</p>}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <WhatsAppButton />
      </div>
    </div>
  );
}
