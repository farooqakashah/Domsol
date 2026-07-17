'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

interface PropertyCard {
  title: string;
  location: string;
  price: string;
  type: string;
  bedrooms: string;
  bathrooms: string;
  size: string;
  image: string;
  badge: string;
}

interface PropertyCoverflowCarouselProps {
  properties: PropertyCard[];
  autoplay?: boolean;
  className?: string;
}

export function PropertyCoverflowCarousel({
  properties,
  autoplay = true,
  className,
}: PropertyCoverflowCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [cards, setCards] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1200) {
        setCards(5);
      } else if (window.innerWidth >= 900) {
        setCards(5);
      } else if (window.innerWidth >= 640) {
        setCards(3);
      } else {
        setCards(1);
      }
    };

    update();

    window.addEventListener('resize', update);

    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setCurrent((v) => (v + 1) % properties.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [autoplay, properties.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') previous();
      if (e.key === 'ArrowRight') next();
    };

    window.addEventListener('keydown', handler);

    return () => window.removeEventListener('keydown', handler);
  }, []);

  const next = () =>
    setCurrent((v) => (v + 1) % properties.length);

  const previous = () =>
    setCurrent((v) =>
      (v - 1 + properties.length) % properties.length
    );

  const visibleSlides = useMemo(() => {
    const result: {
      property: PropertyCard;
      offset: number;
      index: number;
    }[] = [];

    const radius = Math.floor(cards / 2);

    for (let i = -radius; i <= radius; i++) {
      let index = current + i;

      while (index < 0)
        index += properties.length;

      while (index >= properties.length)
        index -= properties.length;

      result.push({
        property: properties[index]!,
        offset: i,
        index,
      });
    }

    return result;
  }, [current, cards, properties]);
    return (
    <div className={`relative w-full overflow-hidden py-10 ${className ?? ''}`}>
      {/* Previous */}
      <button
        type="button"
        onClick={previous}
        className="absolute left-2 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#2b3a4a] shadow-lg transition hover:scale-105 hover:bg-white md:flex"
        aria-label="Previous property"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M15 18l-6-6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Next */}
      <button
        type="button"
        onClick={next}
        className="absolute right-2 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#2b3a4a] shadow-lg transition hover:scale-105 hover:bg-white md:flex"
        aria-label="Next property"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M9 6l6 6-6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="relative mx-auto flex h-[520px] items-center justify-center">

        {visibleSlides.map(({ property, offset, index }) => {
          const abs = Math.abs(offset);

          const translate =
            cards === 1
              ? 0
              : cards === 3
              ? offset * 220
              : offset * 210;

          const scale =
            abs === 0
              ? 1
              : abs === 1
              ? 0.88
              : 0.72;

          const rotate =
            offset === 0
              ? 0
              : offset < 0
              ? 18
              : -18;

          const opacity =
            abs > 2
              ? 0
              : abs === 2
              ? 0.35
              : abs === 1
              ? 0.75
              : 1;

          const z =
            100 - abs;

          return (
            <div
              key={index}
              className="absolute transition-all duration-500 ease-out"
              style={{
                transform: `
                  translateX(${translate}px)
                  scale(${scale})
                  rotateY(${rotate}deg)
                `,
                opacity,
                zIndex: z,
                transformStyle: 'preserve-3d',
              }}
            >
              <article className="group w-[320px] overflow-hidden rounded-[28px] border border-sand-200 bg-white shadow-[0_30px_60px_-30px_rgba(16,24,40,0.45)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="320px"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-navy">
                    {property.badge}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay-600">
                      {property.type}
                    </p>

                    <p className="text-lg font-semibold text-ink-950">
                      {property.price}
                    </p>
                  </div>

                  <h4 className="mt-3 font-display text-2xl text-ink-950">
                    {property.title}
                  </h4>

                  <p className="mt-2 text-sm text-ink-700">
                    {property.location}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 text-sm text-ink-700">
                    <span className="rounded-full bg-sand-100 px-3 py-1">
                      {property.bedrooms}
                    </span>

                    <span className="rounded-full bg-sand-100 px-3 py-1">
                      {property.bathrooms}
                    </span>

                    <span className="rounded-full bg-sand-100 px-3 py-1">
                      {property.size}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
            {/* Pagination */}
      <div className="mt-8 flex justify-center gap-2">
        {properties.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              current === index
                ? 'scale-110 bg-[#c9a14a]'
                : 'bg-[#2b3a4a]/25 hover:bg-[#2b3a4a]/50'
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 1200px) {
          article {
            width: 300px;
          }
        }

        @media (max-width: 900px) {
          article {
            width: 280px;
          }
        }

        @media (max-width: 640px) {
          article {
            width: 92vw;
            max-width: 340px;
          }
        }
      `}</style>
    </div>
  );
}