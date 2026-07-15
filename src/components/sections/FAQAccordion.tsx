'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/types/content';

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-sand-200 border-y border-sand-200">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="font-medium text-ink-950">{item.question}</span>
              <ChevronDown
                className={`shrink-0 text-ink-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                size={18}
              />
            </button>
            {isOpen && <p className="pb-5 text-ink-700">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
