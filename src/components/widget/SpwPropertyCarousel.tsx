import { SpwContainer } from './SpwContainer';

interface SpwPropertyCarouselProps {
  template?: 1 | 2 | 3 | 4 | 5 | 6;
  limit?: number;
  autoplay?: boolean;
  interval?: number;
  own?: boolean;
  className?: string;
}

/** Used for the Home "Latest Properties" section. */
export function SpwPropertyCarousel({
  template = 4,
  limit = 8,
  autoplay = true,
  interval = 6000,
  own,
  className,
}: SpwPropertyCarouselProps) {
  return (
    <SpwContainer
      spwClassName="rs_property_carousel"
      className={className}
      dataAttrs={{
        template: String(template),
        limit: String(limit),
        autoplay: String(autoplay),
        interval: String(interval),
        ...(own ? { own: 'true' } : {}),
      }}
    />
  );
}
