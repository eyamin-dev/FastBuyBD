import { classNames } from '@/lib/format';

type Tone = 'brand' | 'accent' | 'neutral' | 'muted' | 'danger';

const TONES: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700 border-brand-100',
  accent: 'bg-accent-500 text-white border-accent-500',
  neutral: 'bg-white text-ink-700 border-ink-200',
  muted: 'bg-ink-100 text-ink-600 border-transparent',
  danger: 'bg-red-50 text-red-600 border-red-100',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={classNames(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold leading-5',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
