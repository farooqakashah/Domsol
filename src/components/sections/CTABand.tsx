import { Button } from '@/components/ui/Button';

export function CTABand({
  eyebrow,
  title,
  ctaLabel,
  ctaHref,
}: {
  eyebrow?: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <div className="rounded-card bg-ink-950 px-8 py-14 text-center text-white">
      {eyebrow && <p className="mb-2 text-sm uppercase tracking-wider text-gold-400">{eyebrow}</p>}
      <h2 className="font-display text-3xl">{title}</h2>
      <Button href={ctaHref} className="mt-6">
        {ctaLabel}
      </Button>
    </div>
  );
}
