import { SpwContainer } from './SpwContainer';
import type { SpwFilterAttrs } from '@/types/spw';

interface SpwPropertyGridProps {
  /** 1–13, card template (see SPW "Listing Templates") */
  template?: number;
  columns?: 1 | 2 | 3 | 4;
  standalone?: boolean;
  featured?: boolean;
  ownFirst?: boolean;
  limit?: number;
  sort?: string;
  filters?: SpwFilterAttrs;
  className?: string;
}

/**
 * The results grid on /properties (bound to the page's search filters),
 * OR a standalone independent grid (e.g. "Latest Properties" on Home)
 * when `standalone` is set.
 */
export function SpwPropertyGrid({
  template,
  columns = 3,
  standalone,
  featured,
  ownFirst,
  limit,
  sort,
  filters,
  className,
}: SpwPropertyGridProps) {
  const dataAttrs: Record<string, string> = {
    ...(columns ? { columns: '3' } : {}),
    ...(template ? { template: String(template) } : {}),
    ...(standalone ? { standalone: 'true' } : {}),
    ...(featured ? { featured: 'true' } : {}),
    ...(ownFirst ? { ownFirst: 'true' } : {}),
    ...(limit ? { limit: String(limit) } : {}),
    ...(sort ? { sort } : {}),
    ...(filters as Record<string, string> | undefined),
  };

  return <SpwContainer spwClassName="rs_property_grid" className={className} dataAttrs={dataAttrs} />;
}
