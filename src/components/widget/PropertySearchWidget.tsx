import { SpwSearchTemplate } from './SpwSearchTemplate';
import type { SpwFilterAttrs } from '@/types/spw';

interface PropertySearchWidgetProps {
  /** 1–6, see SPW docs "Search Templates" */
  template?: 1 | 2 | 3 | 4 | 5 | 6;
  locked?: SpwFilterAttrs;
  className?: string;
}

/**
 * Reusable wrapper component for the Smart Property Widget (SPW) Search Template.
 */
export function PropertySearchWidget({
  template = 1,
  locked,
  className,
}: PropertySearchWidgetProps) {
  return <SpwSearchTemplate template={template} locked={locked} className={className} />;
}
