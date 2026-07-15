import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils/cn';

export function Hero({
  image,
  eyebrow,
  title,
  subtitle,
  height = 'lg',
  children,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  height?: 'lg' | 'md';
  children?: React.ReactNode;
}) {
  return (
    <section className={cn('relative flex items-end', height === 'lg' ? 'min-h-[900px]' : 'h-[360px]')}>
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 14px)',
          maskImage: 'linear-gradient(transparent 0%, black 35%, black 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
      <Container className="relative z-10 pb-14 text-white">
        {eyebrow && <p className="mb-3 text-sm font-medium uppercase tracking-wider text-gold-400">{eyebrow}</p>}
        <h1 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-white/80">{subtitle}</p>}
        {children}
      </Container>
    </section>
  );
}
