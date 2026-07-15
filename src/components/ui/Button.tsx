import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

interface ButtonProps {
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  children: React.ReactNode;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}

const variants = {
  primary: 'bg-clay-500 text-white hover:bg-clay-600',
  secondary: 'bg-ink-950 text-white hover:bg-ink-900',
  ghost: 'bg-transparent text-ink-950 border border-ink-950/20 hover:border-ink-950/50',
};

export function Button({
  href,
  variant = 'primary',
  className,
  children,
  type = 'button',
  disabled,
  onClick,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-card px-6 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-500 disabled:opacity-50',
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
