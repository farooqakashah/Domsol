'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface SpwContainerProps {
  /** e.g. "rs_property_grid", "rs-listing-template-01" */
  spwClassName: string;
  className?: string;
  /** Passed through as data-rs-* attributes, e.g. { columns: '3', featured: 'true' } */
  dataAttrs?: Record<string, string>;
  id?: string;
  children?: React.ReactNode;
}

/**
 * Generic, empty container that SPW's script scans for and populates.
 * React renders this div ONCE and never re-renders its subtree — SPW
 * owns everything inside after the loader script runs. `children` is
 * only used where nested rs_* components are declared explicitly
 * (e.g. inside a `#rs_search` container).
 */
export function SpwContainer({
  spwClassName,
  className,
  dataAttrs,
  id,
  children,
}: SpwContainerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const dataProps = Object.fromEntries(
    Object.entries(dataAttrs ?? {}).map(([key, value]) => [
      `data-rs-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`,
      value,
    ]),
  );

  return (
    <div
      ref={ref}
      id={id}
      className={cn(spwClassName, className)}
      suppressHydrationWarning
      {...dataProps}
    >
      {children}
    </div>
  );
}
