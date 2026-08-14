'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import {
  LogOut,
  Package,
  Sparkles,
  Store as StoreIcon,
  User as UserIcon,
  X,
} from 'lucide-react';
import { categories } from '@/data/categories';
import { countProductsByCategory } from '@/data/products';
import { useUser } from '@/context/user-context';
import { buttonStyles } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';

const QUICK_LINKS = [
  { href: '/stores', label: 'All stores', icon: StoreIcon },
  { href: '/subscription', label: 'Trial & subscription', icon: Sparkles },
  { href: '/account', label: 'My account', icon: Package },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, logout } = useUser();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 animate-fade-in bg-ink-900/40" onClick={onClose} aria-hidden />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className="absolute left-0 top-0 flex h-full w-[85%] max-w-sm animate-slide-in-right flex-col bg-white shadow-pop"
      >
        <div className="flex items-center justify-between border-b border-ink-100 px-4 py-4">
          <div onClick={onClose}>
            <Logo size="sm" showTagline={false} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-ink-500 transition-colors hover:bg-ink-100 focus-ring"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="border-b border-ink-100 p-4">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-base font-semibold text-brand-700">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink-900">{user.name}</p>
                  <p className="truncate text-xs text-ink-500">{user.email}</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" className={buttonStyles('primary', 'sm')}>
                  <UserIcon className="h-4 w-4" aria-hidden />
                  Login
                </Link>
                <Link href="/register" className={buttonStyles('outline', 'sm')}>
                  Register
                </Link>
              </div>
            )}
          </div>

          <nav className="p-4">
            <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-ink-400">
              Categories
            </p>
            <ul className="space-y-0.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink-700 transition-colors hover:bg-ink-50 focus-ring"
                  >
                    {category.name}
                    <span className="text-xs text-ink-400">
                      {countProductsByCategory(category.slug)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mb-2 mt-5 px-1 text-xs font-semibold uppercase tracking-wide text-ink-400">
              More
            </p>
            <ul className="space-y-0.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-ink-700 transition-colors hover:bg-ink-50 focus-ring"
                  >
                    <link.icon className="h-4 w-4 text-ink-400" aria-hidden />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {user ? (
          <div className="border-t border-ink-100 p-4">
            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-ring"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              Log out
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
