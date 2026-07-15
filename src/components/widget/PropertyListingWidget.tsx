import type { SpwFilterAttrs } from '@/types/spw';
import { SpwPropertyGrid } from './SpwPropertyGrid';
import {
  SpwResultsCount,
  SpwSort,
  SpwViewToggle,
  SpwActiveFilters,
  SpwPagination,
} from './SpwListingUtilities';

interface PropertyListingWidgetProps {
  columns?: 1 | 2 | 3 | 4;
  template?: number;
  standalone?: boolean;
  featured?: boolean;
  ownFirst?: boolean;
  limit?: number;
  sort?: string;
  filters?: SpwFilterAttrs;
  className?: string;
}

/**
 * Reusable wrapper component for the Smart Property Widget (SPW) Listing and Search Results.
 * Integrates results count, sorting options, view toggle, active filters, the property grid,
 * and pagination components.
 */
export function PropertyListingWidget({
  columns = 3,
  template,
  standalone,
  featured,
  ownFirst,
  limit,
  sort,
  filters,
  className,
}: PropertyListingWidgetProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SpwResultsCount />
        <div className="flex items-center gap-4">
          <SpwSort />
          <SpwViewToggle />
        </div>
      </div>
      <div className="mt-3">
        <SpwActiveFilters />
      </div>

      <div className="mt-6">
        <SpwPropertyGrid
          columns={3}
          template={template}
          standalone={standalone}
          featured={featured}
          ownFirst={ownFirst}
          limit={limit}
          sort={sort}
          filters={filters}
        />
      </div>

      <div className="mt-10">
        <SpwPagination />
      </div>
    </div>
  );
}
