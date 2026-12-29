import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '@/data/products';
import { useLanguage } from '@/i18n/useLanguage';
import { formatText } from '@/lib/format';
import { FILTER_CATEGORY_GROUPS, type ProductFilter } from '@/types/content';
import { ProductFilters } from './ProductFilters';
import { ProductCard } from './ProductCard';
import { Reveal } from '@/components/ui/Reveal';

function isProductFilter(value: string): value is ProductFilter {
  return value in FILTER_CATEGORY_GROUPS;
}

export function ProductGallery() {
  const { dict, lang } = useLanguage();
  const [params, setParams] = useSearchParams();

  const query = params.get('q') ?? '';
  const categoryParam = params.get('category') ?? '';
  const category = isProductFilter(categoryParam) ? categoryParam : null;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      if (category && !FILTER_CATEGORY_GROUPS[category].includes(product.category)) return false;
      if (!needle) return true;
      const haystack = [
        product.name,
        product.tagline[lang],
        product.description[lang],
        dict.categories[product.category],
        dict.status[product.status],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, category, lang, dict]);

  const updateParam = (key: 'q' | 'category', value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const hasFilters = query.trim() !== '' || category !== null;

  return (
    <div className="space-y-10">
      <ProductFilters
        query={query}
        onQueryChange={(value) => updateParam('q', value)}
        category={category}
        onCategoryChange={(value) => updateParam('category', value)}
      />

      <p className="text-sm text-slate-400" aria-live="polite">
        {formatText(dict.applications.resultsCount, { count: filtered.length })}
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="glass-panel flex flex-col items-center gap-4 p-12 text-center">
          <p className="text-slate-300">{dict.applications.noResults}</p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => setParams(new URLSearchParams(), { replace: true })}
              className="btn btn-secondary btn-sm"
            >
              {dict.applications.clearFilters}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
