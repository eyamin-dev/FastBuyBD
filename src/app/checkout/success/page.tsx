'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, MapPin, Package, Receipt } from 'lucide-react';
import type { Order } from '@/types';
import { STORAGE_KEYS, readStorage } from '@/lib/storage';
import { SmartImage } from '@/components/ui/SmartImage';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonStyles } from '@/components/ui/Button';
import { formatDateTime, formatPrice } from '@/lib/format';

const PAYMENT_LABELS: Record<Order['paymentMethod'], string> = {
  cod: 'Cash on delivery',
  card: 'Card payment (demo)',
  mobile: 'Mobile payment (demo)',
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setOrder(readStorage<Order | null>(STORAGE_KEYS.lastOrder, null));
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="container-page py-16">
        <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-card bg-white" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container-page py-10">
        <EmptyState
          icon={<Receipt className="h-6 w-6" aria-hidden />}
          title="No recent order found"
          description="Once you place a demo order, the confirmation will appear here."
          actionLabel="Start shopping"
          actionHref="/"
        />
      </div>
    );
  }

  const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="container-page py-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col items-center rounded-card border border-brand-100 bg-brand-50 px-6 py-10 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white">
            <CheckCircle2 className="h-8 w-8" aria-hidden />
          </span>
          <h1 className="mt-5 text-2xl font-bold text-ink-900 sm:text-3xl">
            Order placed successfully
          </h1>
          <p className="mt-2 max-w-md text-sm text-ink-600">
            Thank you, {order.delivery.fullName.split(' ')[0]}. We have sent a confirmation to{' '}
            {order.delivery.email}. Your rider will call before arriving.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-lg bg-white px-4 py-2 text-sm shadow-sm">
              Order ID <strong className="font-semibold text-ink-900">{order.id}</strong>
            </span>
            <span className="rounded-lg bg-white px-4 py-2 text-sm shadow-sm">
              Total <strong className="font-semibold text-ink-900">{formatPrice(order.total)}</strong>
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <InfoCard
            icon={<Clock className="h-4 w-4 text-brand-600" aria-hidden />}
            label="Placed on"
            value={formatDateTime(order.placedAt)}
          />
          <InfoCard
            icon={<Package className="h-4 w-4 text-brand-600" aria-hidden />}
            label="Estimated delivery"
            value="Within 45–70 minutes"
          />
          <InfoCard
            icon={<Receipt className="h-4 w-4 text-brand-600" aria-hidden />}
            label="Payment"
            value={PAYMENT_LABELS[order.paymentMethod]}
          />
        </div>

        <section className="mt-6 surface-card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-semibold text-ink-900">
            <MapPin className="h-4 w-4 text-brand-600" aria-hidden />
            Delivery information
          </h2>
          <div className="mt-3 grid gap-2 text-sm text-ink-600 sm:grid-cols-2">
            <p>
              <span className="text-ink-400">Name: </span>
              {order.delivery.fullName}
            </p>
            <p>
              <span className="text-ink-400">Phone: </span>
              {order.delivery.phone}
            </p>
            <p className="sm:col-span-2">
              <span className="text-ink-400">Address: </span>
              {order.delivery.address}, {order.delivery.area}, {order.delivery.city}
            </p>
            {order.delivery.note ? (
              <p className="sm:col-span-2">
                <span className="text-ink-400">Note: </span>
                {order.delivery.note}
              </p>
            ) : null}
          </div>
        </section>

        <section className="mt-4 surface-card overflow-hidden">
          <h2 className="border-b border-ink-100 px-5 py-4 text-base font-semibold text-ink-900">
            Order summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h2>

          <ul className="divide-y divide-ink-100">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center gap-3 px-5 py-3">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-ink-100">
                  <SmartImage src={item.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink-900">
                    {item.name}
                  </span>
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

          <dl className="space-y-2 border-t border-ink-100 px-5 py-4 text-sm">
            <SummaryRow label="Subtotal" value={formatPrice(order.subtotal)} />
            <SummaryRow label="Discount" value={`− ${formatPrice(order.discount)}`} />
            <SummaryRow
              label="Delivery fee"
              value={order.deliveryFee === 0 ? 'Free' : formatPrice(order.deliveryFee)}
            />
            <div className="flex items-baseline justify-between border-t border-ink-100 pt-3">
              <dt className="font-semibold text-ink-900">Total paid</dt>
              <dd className="text-lg font-bold text-ink-900">{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </section>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className={buttonStyles('primary', 'lg')}>
            Continue shopping
          </Link>
          <Link href="/account" className={buttonStyles('outline', 'lg')}>
            View my account
          </Link>
        </div>

        <p className="mt-5 text-center text-xs text-ink-400">
          Demo order — nothing was charged and no delivery will be dispatched.
        </p>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="surface-card p-4">
      <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-400">
        {icon}
        {label}
      </p>
      <p className="mt-1.5 text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-ink-500">{label}</dt>
      <dd className="font-medium text-ink-900">{value}</dd>
    </div>
  );
}
