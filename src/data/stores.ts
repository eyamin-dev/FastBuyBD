import type { Store } from '@/types';
import { banner, img } from '@/lib/images';

export const stores: Store[] = [
  {
    id: 'store-01',
    name: 'Fast Mart Superstore',
    slug: 'fast-mart-superstore',
    logo: img('1542838132-92c53300491e', 200, 200),
    cover: banner('1578916171728-46686eac8d58'),
    location: 'Dhanmondi, Dhaka',
    rating: 4.8,
    deliveryTime: '30–45 min',
    description:
      'A neighbourhood superstore stocking packaged staples, imported brands and daily essentials at fair prices.',
  },
  {
    id: 'store-02',
    name: 'Daily Basket',
    slug: 'daily-basket',
    logo: img('1601050690597-df0568f70950', 200, 200),
    cover: banner('1601050690597-df0568f70950'),
    location: 'Uttara, Dhaka',
    rating: 4.6,
    deliveryTime: '25–40 min',
    description:
      'Your everyday basket store — snacks, beverages and household items delivered within the hour.',
  },
  {
    id: 'store-03',
    name: 'Pack & Save Wholesale',
    slug: 'pack-and-save-wholesale',
    logo: img('1553413077-190dd305871c', 200, 200),
    cover: banner('1684695749267-233af13276d0'),
    location: 'Bashundhara R/A, Dhaka',
    rating: 4.9,
    deliveryTime: '35–50 min',
    description:
      'Bulk and multipack sizes of the brands you already buy, priced for families who shop once a month.',
  },
  {
    id: 'store-04',
    name: 'City Essentials',
    slug: 'city-essentials',
    logo: img('1534723452862-4c874018d66d', 200, 200),
    cover: banner('1606824722920-4c652a70f348'),
    location: 'Mirpur DOHS, Dhaka',
    rating: 4.5,
    deliveryTime: '40–60 min',
    description:
      'Large format store with the widest range of cleaning supplies, laundry care and paper goods.',
  },
  {
    id: 'store-05',
    name: 'Home & Living Depot',
    slug: 'home-and-living-depot',
    logo: img('1549382534-2876659bf203', 200, 200),
    cover: banner('1735204615600-9e959e90a019'),
    location: 'Chattogram',
    rating: 4.7,
    deliveryTime: '30–45 min',
    description:
      'Cookware, storage and small appliances for the kitchen, with a two year warranty on electricals.',
  },
  {
    id: 'store-06',
    name: 'CareLine Daily Needs',
    slug: 'careline-daily-needs',
    logo: img('1765031092161-a9ebe556117e', 200, 200),
    cover: banner('1775217164479-60f937a4b0a4'),
    location: 'Gulshan, Dhaka',
    rating: 4.4,
    deliveryTime: '45–70 min',
    description:
      'Personal care, baby care and everyday electronics — all sealed, dated and checked before dispatch.',
  },
];

export function getStoreBySlug(slug: string): Store | undefined {
  return stores.find((store) => store.slug === slug);
}

export function getStoreById(id: string): Store | undefined {
  return stores.find((store) => store.id === id);
}
