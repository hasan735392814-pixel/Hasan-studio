import type { ProductStatus } from '@/types/content';
import { useLanguage } from '@/i18n/useLanguage';

const STATUS_STYLES: Record<ProductStatus, string> = {
  available: 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200',
  concept: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
  'in-development': 'border-amber-300/30 bg-amber-300/10 text-amber-200',
  beta: 'border-cyan-300/30 bg-cyan-300/10 text-cyan-200',
  live: 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200',
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  const { dict } = useLanguage();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {dict.status[status]}
    </span>
  );
}
