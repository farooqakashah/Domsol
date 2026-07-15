import { SpwContainer } from './SpwContainer';
import type { SpwFilterAttrs } from '@/types/spw';

interface SpwSearchTemplateProps {
  /** 1–6, see SPW docs "Search Templates" */
  template?: 1 | 2 | 3 | 4 | 5 | 6;
  locked?: SpwFilterAttrs;
  className?: string;
}

/** Pre-built search bar. Used on Home (compact) and Properties (full). */
export function SpwSearchTemplate({ template = 1, locked, className }: SpwSearchTemplateProps) {
  return (
    <SpwContainer
      spwClassName="rs_search"
      className={className}
      dataAttrs={locked as Record<string, string> | undefined}
    />
  );
}
