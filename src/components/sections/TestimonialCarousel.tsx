'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Testimonial } from '@/types/content';

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return null;

  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="mb-4 flex justify-center gap-1 text-gold-400">
        {Array.from({ length: current.rating }).map((_, i) => (
          <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <blockquote className="font-display text-xl text-ink-950 sm:text-2xl">
        &ldquo;{current.quote}&rdquo;
      </blockquote>
      <p className="mt-6 text-sm text-ink-500">
        {current.authorName} · {current.authorLocation}
      </p>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          aria-label="Previous testimonial"
          onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
          className="rounded-full border border-ink-950/15 p-2 hover:border-ink-950/40"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 w-6 rounded-full transition-colors ${i === index ? 'bg-clay-500' : 'bg-sand-200'}`}
            />
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          onClick={() => setIndex((i) => (i + 1) % items.length)}
          className="rounded-full border border-ink-950/15 p-2 hover:border-ink-950/40"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
