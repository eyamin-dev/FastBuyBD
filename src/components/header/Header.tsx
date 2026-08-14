'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ChevronDown,
  LayoutGrid,
  Menu,
  ShoppingCart,
  Sparkles,
  Truck,
  User as UserIcon,
} from 'lucide-react';
import { categories } from '@/data/categories';
import { countProductsByCategory } from '@/data/products';
import { useCart } from '@/context/cart-context';
import { useUser } from '@/context/user-context';
import { Logo } from '@/components/ui/Logo';
import { SearchBar } from '@/components/header/SearchBar';
import { MobileMenu } from '@/components/header/MobileMenu';
import { buttonStyles } from '@/components/ui/Button';
import { classNames } from '@/lib/format';

const TOP_CATEGORIES = categories.slice(0, 6);

export function Header() {
  const pathname = usePathname();
  const { itemCount, hydrated } = useCart();
  const { user, status } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setCategoriesOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white">
      {/* Utility strip */}
      <div className="hidden border-b border-ink-100 bg-ink-50 lg:block">
        <div className="container-page flex h-9 items-center justify-between text-xs text-ink-500">
          <p className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-brand-600" aria-hidden />
            Free delivery on orders over ৳1,000 inside Dhaka
          </p>
          <nav className="flex items-center gap-5">
            <Link href="/subscription" className="transition-colors hover:text-brand-600">
              Subscription
            </Link>
            <Link href="/account" className="transition-colors hover:text-brand-600">
              My account
            </Link>
            <span className="text-ink-300">|</span>
            <span>Support: 16247</span>
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div className="container-page flex h-16 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="-ml-1 rounded-lg p-2 text-ink-700 transition-colors hover:bg-ink-100 focus-ring lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>

        <Logo size="md" showTagline />

        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/account"
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-ink-100 focus-ring"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="hidden max-w-[8rem] flex-col leading-tight lg:flex">
                  <span className="truncate text-xs text-ink-400">Account</span>
                  <span className="truncate text-sm font-medium text-ink-900">
                    {user.name.split(' ')[0]}
                  </span>
                </span>
              </Link>
            </div>
          ) : (
            <Link
              href="/login"
              className={classNames(buttonStyles('outline', 'sm'), 'hidden sm:inline-flex')}
            >
              <UserIcon className="h-4 w-4" aria-hidden />
              Login
            </Link>
          )}

          <Link
            href="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-lg bg-brand-600 px-3 text-sm font-medium text-white transition-colors hover:bg-brand-700 focus-ring"
          >
            <ShoppingCart className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">Cart</span>
            {hydrated && itemCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent-500 px-1 text-[11px] font-bold text-white ring-2 ring-white">
                {itemCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <div className="container-page pb-3 md:hidden">
        <SearchBar />
      </div>

      {/* Category nav */}
      <div className="hidden border-t border-ink-100 lg:block">
        <div className="container-page flex h-12 items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((open) => !open)}
              aria-expanded={categoriesOpen}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-50 px-3 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-100 focus-ring"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden />
              All categories
              <ChevronDown
                className={classNames(
                  'h-4 w-4 transition-transform',
                  categoriesOpen && 'rotate-180',
                )}
                aria-hidden
              />
            </button>

            {categoriesOpen ? (
              <div className="absolute left-0 top-full z-50 w-72 animate-fade-in overflow-hidden rounded-xl border border-ink-200 bg-white py-1 shadow-pop">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/category/${category.slug}`}
                    className="flex items-center justify-between px-4 py-2 text-sm text-ink-700 transition-colors hover:bg-ink-50 hover:text-brand-700 focus-ring"
                  >
                    {category.name}
                    <span className="text-xs text-ink-400">
                      {countProductsByCategory(category.slug)}
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <nav className="flex items-center gap-1 overflow-hidden">
            {TOP_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className={classNames(
                  'whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors hover:bg-ink-100 focus-ring',
                  pathname === `/category/${category.slug}`
                    ? 'font-semibold text-brand-700'
                    : 'text-ink-600',
                )}
              >
                {category.name}
              </Link>
            ))}
          </nav>

          <Link
            href="/subscription"
            className="ml-auto inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-accent-200 bg-accent-50 px-3 text-sm font-medium text-accent-700 transition-colors hover:bg-accent-100 focus-ring"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            {status === 'trial'
              ? 'Trial active'
              : status === 'active'
                ? 'Member'
                : '1 day free trial'}
          </Link>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
