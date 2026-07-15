import { SpwContainer } from './SpwContainer';

interface SpwDetailProps {
  /** SPW resolves the property from the URL automatically; pass an explicit
   * id only when you already have it server-side (keeps first paint correct
   * even before the loader script runs). */
  propertyId?: string;
  similarLimit?: number;
  similarMinResults?: number;
}

/**
 * The full property detail block, following SPW's documented
 * "Complete Detail Page Example" structure exactly.
 * All rs_detail_* elements are plain tags with the documented class names —
 * SPW populates their text/content in place, it does not need a data
 * container wrapper the way grids/carousels do.
 */
export function SpwDetail({ propertyId, similarLimit = 6, similarMinResults = 3 }: SpwDetailProps) {
  return (
    <div className="rs_detail" data-rs-slug={propertyId} data-property-id={propertyId}>
      <div className="rs_detail_gallery" />

      <div className="rs_detail_layout grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="rs_detail_main space-y-6">
          <div className="flex items-start justify-between gap-4">
            <h1 className="rs_detail_title font-display text-3xl text-ink-950" />
            <div className="rs_detail_wishlist" />
          </div>
          <div className="rs_detail_price font-display text-2xl text-clay-600" />
          <div className="rs_detail_location text-ink-500" />
          <div className="rs_detail_specs grid grid-cols-2 gap-4 rounded-card border border-sand-200 p-4 sm:grid-cols-4" />
          <div className="rs_detail_description prose max-w-none" />
          <div className="rs_detail_features" />
          <div className="rs_detail_resources flex flex-wrap gap-3" />
          <div className="rs_mortgage_calculator" />
          <div className="rs_detail_map" data-variation="1" />
        </div>

        <aside className="rs_detail_sidebar space-y-6">
          <div className="rs_detail_agent rounded-card border border-sand-200 p-4">
            <div className="rs_detail_agent_photo" />
            <div className="rs_detail_agent_name font-display" />
            <a className="rs_detail_agent_phone block" />
            <a className="rs_detail_agent_email block" />
          </div>
          <div className="rs_detail_inquiry_form rounded-card border border-sand-200 p-4" />
          <div className="rs_detail_share" />
        </aside>
      </div>

      <SpwContainer
        spwClassName="rs_detail_related"
        className="mt-12"
        dataAttrs={{ limit: String(similarLimit), minResults: String(similarMinResults) }}
      />
    </div>
  );
}
