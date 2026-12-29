import { Search, X } from 'lucide-react';
import { useLanguage } from '@/i18n/useLanguage';
import { PRODUCT_FILTERS, type ProductCategory, type ProductFilter } from '@/types/content';

function filterLabel(id: ProductFilter, categories: Record<ProductCategory, string>, allLabel: string): string {
  if (id === 'all') return allLabel;
  if (id === 'saas') return categories['business-saas'];
  return categories[id as ProductCategory];
}

interface ProductFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: ProductFilter | null;
  onCategoryChange: (value: string) => void;
}

export function ProductFilters({ query, onQueryChange, category, onCategoryChange }: ProductFiltersProps) {
  const { dict } = useLanguage();

  const chipClass = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition duration-300 ${
      active
        ? 'border-mint-300/60 bg-mint-300/15 text-mint-200'
        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
    }`;

  return (
    <div className="glass-panel space-y-5 p-5 sm:p-6">
      <div className="relative">
        <label htmlFor="product-search" className="sr-only">
          {dict.applications.searchLabel}
        </label>
        <Search
          className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={dict.applications.searchPlaceholder}
          className="w-full rounded-xl border border-white/10 bg-navy-900/70 py-3 pe-11 ps-12 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-teal-300/60 focus:outline-none focus:ring-2 focus:ring-teal-300/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label={dict.applications.clearFilters}
            className="absolute end-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label={dict.applications.categoryLabel}>
        {PRODUCT_FILTERS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => onCategoryChange(category === id ? '' : id)}
            className={chipClass(category === id)}
          >
            {filterLabel(id, dict.categories, dict.applications.all)}
          </button>
        ))}
      </div>
    </div>
  );
}
