import { cn } from '@/lib/utils/cn';

export function SectionHeading({
  eyebrow,
  title,
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-clay-600">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl text-ink-950 sm:text-4xl">{title}</h2>
    </div>
  );
}
