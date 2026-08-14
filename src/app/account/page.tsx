'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LogOut, Mail, Package, ShoppingBag, UserCircle2 } from 'lucide-react';
import type { Order } from '@/types';
import { useUser } from '@/context/user-context';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/context/toast-context';
import { SubscriptionPanel } from '@/components/subscription/SubscriptionPanel';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button, buttonStyles } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { STORAGE_KEYS, readStorage } from '@/lib/storage';
import { formatDate, formatDateTime, formatPrice } from '@/lib/format';

export default function AccountPage() {
  const { user, logout, hydrated } = useUser();
  const { itemCount } = useCart();
  const { showToast } = useToast();
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    setLastOrder(readStorage<Order | null>(STORAGE_KEYS.lastOrder, null));
  }, []);

  if (!hydrated) {
    return (
      <div className="container-page py-10">
        <div className="mx-auto h-64 max-w-3xl animate-pulse rounded-card bg-white" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container-page py-10">
        <Breadcrumbs items={[{ label: 'My account' }]} />
        <EmptyState
          icon={<UserCircle2 className="h-6 w-6" aria-hidden />}
          title="You are not signed in"
          description="Sign in to your demo account to see your membership status and recent order."
          actionLabel="Go to login"
          actionHref="/login"
        />
      </div>
    );
  }

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'My account' }]} />

      <h1 className="mb-6 text-2xl font-bold text-ink-900 sm:text-3xl">My account</h1>

      <div className="grid gap-6 lg:grid-cols-[1fr,1.3fr] lg:items-start">
        <div className="space-y-4">
          <section className="surface-card p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-xl font-semibold text-brand-700">
                {user.name.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-ink-900">{user.name}</h2>
                <p className="flex items-center gap-1.5 truncate text-sm text-ink-500">
                  <Mail className="h-3.5 w-3.5" aria-hidden />
                  {user.email}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-ink-100 pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Member since</dt>
                <dd className="font-medium text-ink-900">{formatDate(user.createdAt)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Items in cart</dt>
                <dd className="font-medium text-ink-900">{itemCount}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Account type</dt>
                <dd className="font-medium text-ink-900">Demo account</dd>
              </div>
            </dl>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Link href="/cart" className={buttonStyles('outline', 'md')}>
                <ShoppingBag className="h-4 w-4" aria-hidden />
                View cart
              </Link>
              <Button
                variant="ghost"
                onClick={() => {
                  logout();
                  showToast({
                    title: 'Signed out',
                    description: 'Your cart is still saved on this device.',
                    variant: 'info',
                  });
                }}
                className="text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                Log out
              </Button>
            </div>
          </section>

          <SubscriptionPanel />
        </div>

        <section className="surface-card overflow-hidden">
          <h2 className="flex items-center gap-2 border-b border-ink-100 px-5 py-4 text-base font-semibold text-ink-900">
            <Package className="h-4 w-4 text-brand-600" aria-hidden />
            Recent order
          </h2>

          {lastOrder ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{lastOrder.id}</p>
                  <p className="text-xs text-ink-500">{formatDateTime(lastOrder.placedAt)}</p>
                </div>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  Delivered (demo)
                </span>
              </div>

              <ul className="divide-y divide-ink-100">
                {lastOrder.items.map((item) => (
                  <li key={item.productId} className="flex items-center gap-3 px-5 py-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-ink-100">
                      <SmartImage src={item.image} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <Link
                        href={`/product/${item.slug}`}
                        className="block truncate text-sm font-medium text-ink-900 hover:text-brand-700"
                      >
                        {item.name}
                      </Link>
                      <span className="block text-xs text-ink-400">
                        {item.store} · {item.quantity} × {formatPrice(item.price)}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-ink-900">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-ink-100 px-5 py-4">
                <span className="text-sm font-semibold text-ink-900">Total paid</span>
                <span className="text-lg font-bold text-ink-900">
                  {formatPrice(lastOrder.total)}
                </span>
              </div>
            </div>
          ) : (
            <div className="p-5">
              <EmptyState
                icon={<Package className="h-6 w-6" aria-hidden />}
                title="No orders yet"
                description="Place a demo order and it will show up here with the full summary."
                actionLabel="Browse products"
                actionHref="/"
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
