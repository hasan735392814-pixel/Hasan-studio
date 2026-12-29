import type { AccentTone } from '@/types/content';
import type { LucideIcon } from 'lucide-react';

const ACCENT_STYLES: Record<AccentTone, string> = {
  teal: 'from-teal-400/35 via-teal-500/10 to-transparent text-teal-200 ring-teal-300/25',
  cyan: 'from-cyan-400/35 via-cyan-500/10 to-transparent text-cyan-200 ring-cyan-300/25',
  emerald: 'from-emerald-400/35 via-emerald-500/10 to-transparent text-emerald-200 ring-emerald-300/25',
  violet: 'from-soft-violet-400/35 via-soft-violet-500/10 to-transparent text-soft-violet-200 ring-soft-violet-300/25',
};

interface ProductLogoProps {
  name: string;
  icon: LucideIcon;
  accent: AccentTone;
  size?: 'sm' | 'lg';
}

export function ProductLogo({ name, icon: Icon, accent, size = 'sm' }: ProductLogoProps) {
  const box = size === 'lg' ? 'h-20 w-20 rounded-3xl' : 'h-12 w-12 rounded-2xl';
  const iconSize = size === 'lg' ? 'h-9 w-9' : 'h-5 w-5';

  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br ring-1 ${box} ${ACCENT_STYLES[accent]}`}
      role="img"
      aria-label={`${name} logo`}
    >
      <Icon className={iconSize} strokeWidth={1.75} aria-hidden="true" />
    </div>
  );
}
