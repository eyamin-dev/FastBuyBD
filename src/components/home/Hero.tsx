import Link from 'next/link';
import { ArrowRight, BadgePercent, Clock, ShieldCheck } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { buttonStyles } from '@/components/ui/Button';
import { banner } from '@/lib/images';

const SIDE_CARDS = [
  {
    href: '/category/household',
    image: banner('1583947215259-38e31be8751f', 800, 500),
    eyebrow: 'Monthly refill',
    title: 'Household & cleaning',
    caption: 'Up to 25% off on multipacks',
  },
  {
    href: '/category/home-kitchen',
    image: banner('1549382534-2876659bf203', 800, 500),
    eyebrow: 'Built to last',
    title: 'Home & kitchen',
    caption: 'Cookware and storage with warranty',
  },
];

export function Hero() {
  return (
    <section className="container-page pt-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-card bg-ink-900 lg:col-span-2">
          <SmartImage
            src={banner('1542838132-92c53300491e', 1400, 800)}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/70 to-ink-900/25" />

          <div className="relative flex flex-col justify-center gap-5 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              <BadgePercent className="h-3.5 w-3.5" aria-hidden />
              Weekend campaign · up to 30% off
            </span>

            <h1 className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-4xl">
              Your daily needs in discounted price, delivered in 45 minutes
            </h1>

            <p className="max-w-lg text-sm text-white/80 sm:text-base">
              Shop from six trusted stores in one basket. Daily deals on packaged food,
              household, personal care and electronics — free delivery over ৳1,000.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/category/grocery" className={buttonStyles('primary', 'lg')}>
                Start shopping
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/subscription"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 text-base font-medium text-white backdrop-blur transition-colors hover:bg-white/20 focus-ring"
              >
                Get 1 day free trial
              </Link>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-white/75 sm:text-sm">
              <li className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden />
                45 minute delivery
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                Quality checked
              </li>
              <li className="flex items-center gap-1.5">
                <BadgePercent className="h-4 w-4" aria-hidden />
                Everyday low price
              </li>
            </ul>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {SIDE_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative flex min-h-[140px] flex-1 overflow-hidden rounded-card bg-ink-800 focus-ring"
            >
              <SmartImage
                src={card.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-r from-ink-900/85 to-ink-900/20" />
              <span className="relative flex flex-col justify-center gap-1 p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-300">
                  {card.eyebrow}
                </span>
                <span className="text-lg font-semibold text-white">{card.title}</span>
                <span className="text-xs text-white/75">{card.caption}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-white">
                  Shop now
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
