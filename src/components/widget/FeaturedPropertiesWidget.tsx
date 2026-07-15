import { SpwPropertyCarousel } from './SpwPropertyCarousel';

interface FeaturedPropertiesWidgetProps {
  /** 1–6, see SPW docs "Carousel/Slider Templates" */
  template?: 1 | 2 | 3 | 4 | 5 | 6;
  limit?: number;
  autoplay?: boolean;
  interval?: number;
  own?: boolean;
  className?: string;
}

/**
 * Reusable wrapper component for the Smart Property Widget (SPW) Featured/Latest Properties Carousel.
 */
export function FeaturedPropertiesWidget({
  template = 4,
  limit = 8,
  autoplay = true,
  interval = 6000,
  own,
  className,
}: FeaturedPropertiesWidgetProps) {
  return (
    <SpwPropertyCarousel
      template={template}
      limit={limit}
      autoplay={autoplay}
      interval={interval}
      own={own}
      className={className}
    />
  );
}
