import type { Metadata } from 'next';
import { BadgePercent } from 'lucide-react';
import { products } from '@/data/products';
import { ProductBrowser } from '@/components/product/ProductBrowser';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Deals & offers',
  description: 'Every discounted product on Fast Buy BD, updated every morning.',
};

export default function DealsPage() {
  const discounted = products.filter((product) => product.discount > 0);
  const biggestDiscount = Math.max(...discounted.map((product) => product.discount));

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Deals & offers' }]} />

      <header className="mb-6 flex flex-col gap-3 rounded-card border border-accent-100 bg-accent-50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-ink-900 sm:text-3xl">
            <BadgePercent className="h-6 w-6 text-accent-500" aria-hidden />
            Deals & offers
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-600">
            {discounted.length} products are on offer right now, with savings of up to{' '}
            {biggestDiscount}%. Prices update every morning at 7am.
          </p>
        </div>
        <span className="w-fit rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white">
          Up to {biggestDiscount}% off
        </span>
      </header>

      <ProductBrowser
        products={discounted}
        emptyMessage="No offers match these filters — try widening the price range."
      />
    </div>
  );
}
