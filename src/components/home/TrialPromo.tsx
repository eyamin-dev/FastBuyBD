import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { SUBSCRIPTION_PRICE } from '@/lib/constants';
import { formatPrice } from '@/lib/format';

const BENEFITS = [
  'Free delivery on every order',
  'Member only prices on 200+ items',
  'Priority 30 minute delivery slots',
  'Cancel anytime, no lock-in',
];

export function TrialPromo() {
  return (
    <section className="container-page mt-10">
      <div className="overflow-hidden rounded-card border border-brand-100 bg-brand-50">
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr,1fr] lg:items-center lg:gap-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Fast Buy Membership
            </span>

            <h2 className="mt-4 text-2xl font-bold leading-tight text-ink-900 sm:text-3xl">
              Get 1 day free trial
            </h2>
            <p className="mt-2 max-w-lg text-sm text-ink-600 sm:text-base">
              Try every membership benefit free for 24 hours. When the trial ends, continue
              for only{' '}
              <strong className="font-semibold text-brand-700">
                {formatPrice(SUBSCRIPTION_PRICE)}/month
              </strong>{' '}
              — cancel whenever you like.
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-ink-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/register" className={buttonStyles('primary', 'lg')}>
                Start free trial
              </Link>
              <Link href="/subscription" className={buttonStyles('outline', 'lg')}>
                See membership details
              </Link>
            </div>
          </div>

          <div className="rounded-card border border-brand-100 bg-white p-6 shadow-card">
            <p className="text-sm font-medium text-ink-500">Your trial</p>
            <p className="mt-1 text-3xl font-bold text-ink-900">1 Day Free</p>
            <div className="my-5 h-px bg-ink-100" />
            <p className="text-sm font-medium text-ink-500">After the trial ends</p>
            <p className="mt-1 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-brand-700">
                {formatPrice(SUBSCRIPTION_PRICE)}
              </span>
              <span className="text-sm font-medium text-ink-500">/ month</span>
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ink-400">
              Demo subscription — no payment is collected and nothing is charged to any card.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
