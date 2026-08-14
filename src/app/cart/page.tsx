'use client';

import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonStyles } from '@/components/ui/Button';

export default function CartPage() {
  const { items, itemCount, totals, hydrated, clearCart } = useCart();

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Shopping cart' }]} />

      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Shopping cart</h1>
          <p className="mt-1.5 text-sm text-ink-500">
            {hydrated
              ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your basket`
              : 'Loading your basket…'}
          </p>
        </div>

        {items.length > 0 ? (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-ring"
          >
            <Trash2 className="h-4 w-4" aria-hidden />
            Clear cart
          </button>
        ) : null}
      </header>

      {!hydrated ? (
        <CartSkeleton />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" aria-hidden />}
          title="Your cart is empty"
          description="Browse today's deals and add a few essentials — free delivery starts at ৳1,000."
          actionLabel="Start shopping"
          actionHref="/"
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.6fr,1fr] lg:items-start">
          <div className="overflow-hidden rounded-card border border-ink-200 bg-white shadow-card">
            <ul className="divide-y divide-ink-100">
              {items.map((item) => (
                <CartItemRow key={item.productId} item={item} />
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:sticky lg:top-32">
            <OrderSummary totals={totals} itemCount={itemCount}>
              <div className="space-y-2.5">
                <Link href="/checkout" className={`${buttonStyles('primary', 'lg')} w-full`}>
                  Proceed to checkout
                </Link>
                <Link href="/" className={`${buttonStyles('outline', 'md')} w-full`}>
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  Continue shopping
                </Link>
              </div>
            </OrderSummary>

            <p className="px-1 text-xs leading-relaxed text-ink-400">
              This is a demo store. No payment is processed and no order is actually
              dispatched.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
      <div className="space-y-3">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex gap-4 rounded-card border border-ink-200 bg-white p-4">
            <div className="h-20 w-20 animate-pulse rounded-lg bg-ink-100" />
            <div className="flex-1 space-y-2 py-1">
              <div className="h-4 w-2/3 animate-pulse rounded bg-ink-100" />
              <div className="h-3 w-1/3 animate-pulse rounded bg-ink-100" />
              <div className="h-8 w-24 animate-pulse rounded bg-ink-100" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-card bg-white" />
    </div>
  );
}
