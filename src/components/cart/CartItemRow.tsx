'use client';

import Link from 'next/link';
import { Store as StoreIcon, Trash2 } from 'lucide-react';
import type { CartItem } from '@/types';
import { SmartImage } from '@/components/ui/SmartImage';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { PriceDisplay } from '@/components/ui/PriceDisplay';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/context/toast-context';
import { formatPrice } from '@/lib/format';

export function CartItemRow({ item }: { item: CartItem }) {
  const { setQuantity, removeItem } = useCart();
  const { showToast } = useToast();

  const handleRemove = () => {
    removeItem(item.productId);
    showToast({
      title: 'Removed from cart',
      description: item.name,
      variant: 'info',
    });
  };

  return (
    <li className="flex gap-3 p-4 sm:gap-4">
      <Link
        href={`/product/${item.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-ink-100 focus-ring sm:h-24 sm:w-24"
      >
        <SmartImage src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/product/${item.slug}`}
              className="line-clamp-2-safe rounded-sm text-sm font-medium text-ink-900 transition-colors hover:text-brand-700 focus-ring sm:text-[15px]"
            >
              {item.name}
            </Link>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
              <StoreIcon className="h-3.5 w-3.5 text-brand-600" aria-hidden />
              {item.store} · {item.unit}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="shrink-0 rounded-md p-1.5 text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-ring"
            aria-label={`Remove ${item.name} from cart`}
          >
            <Trash2 className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <QuantitySelector
            value={item.quantity}
            size="sm"
            removable
            onChange={(next) => setQuantity(item.productId, next)}
            label={`Quantity for ${item.name}`}
          />

          <div className="text-right">
            <p className="text-sm font-bold text-ink-900">
              {formatPrice(item.price * item.quantity)}
            </p>
            {item.originalPrice > item.price ? (
              <p className="flex items-baseline justify-end gap-1 text-xs text-ink-400">
                <PriceDisplay
                  price={item.price}
                  originalPrice={item.originalPrice}
                  size="sm"
                />
                each
              </p>
            ) : (
              <p className="text-xs text-ink-400">{formatPrice(item.price)} each</p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
