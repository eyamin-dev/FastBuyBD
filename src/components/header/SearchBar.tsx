'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { searchProducts } from '@/data/products';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatPrice } from '@/lib/format';

export function SearchBar({
  initialQuery = '',
  autoFocus = false,
  onSubmitted,
}: {
  initialQuery?: string;
  autoFocus?: boolean;
  onSubmitted?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return searchProducts(query).slice(0, 5);
  }, [query]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const submit = (value: string) => {
    const term = value.trim();
    if (!term) return;
    setOpen(false);
    onSubmitted?.();
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submit(query);
        }}
      >
        <label htmlFor="site-search" className="sr-only">
          Search products, categories or stores
        </label>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
          aria-hidden
        />
        <input
          id="site-search"
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search for rice, milk, chicken…"
          className="h-11 w-full rounded-lg border border-ink-200 bg-white pl-10 pr-10 text-sm text-ink-900 placeholder:text-ink-400 transition-colors hover:border-ink-300 focus-ring"
          autoComplete="off"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700 focus-ring"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        ) : null}
      </form>

      {open && query.trim().length >= 2 ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 animate-fade-in overflow-hidden rounded-xl border border-ink-200 bg-white shadow-pop">
          {suggestions.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto py-1">
              {suggestions.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onSubmitted?.();
                      router.push(`/product/${product.slug}`);
                    }}
                    className="flex w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-ink-50 focus-ring"
                  >
                    <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-ink-100">
                      <SmartImage
                        src={product.image}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink-900">
                        {product.name}
                      </span>
                      <span className="block truncate text-xs text-ink-400">
                        {product.store} · {product.unit}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-ink-900">
                      {formatPrice(product.price)}
                    </span>
                  </button>
                </li>
              ))}
              <li className="border-t border-ink-100">
                <button
                  type="button"
                  onClick={() => submit(query)}
                  className="w-full px-3 py-2.5 text-left text-sm font-medium text-brand-600 transition-colors hover:bg-brand-50 focus-ring"
                >
                  See all results for “{query.trim()}”
                </button>
              </li>
            </ul>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-ink-500">
              No products found for “{query.trim()}”
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
