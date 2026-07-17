import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { getTranslations } from '@/lib/i18n/translations';
import { ArrowRight } from "lucide-react";
export const metadata: Metadata = {
  title: 'Buyer\u2019s Guide to the Costa del Sol',
  description:
    'Everything international buyers need to know before purchasing property in Spain: documents, costs, timelines, and buying remotely.',
};

interface GuideCard {
  id: string;
  number: string;
  image: string;
}

const guideCards: GuideCard[] = [
  {
    id: 'buying-property-spain-non-residents',
    number: '01',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'mortgage-guide-polish-clients',
    number: '02',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'buying-process-step-by-step',
    number: '03',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'costs-taxes-requirements',
    number: '04',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1400&q=80',
  },
];

export default function GuidePage({ params }: { params: { locale: string } }) {
  const translations = getTranslations(params.locale);
  const t = translations.guide;
  const c = translations.common;

  const translatedCards = guideCards.map((card, index) => {
    const translatedCard = t.cards[index];

    return {
      ...card,
      title: translatedCard?.title ?? '',
      description: translatedCard?.description ?? '',
      imageAlt: translatedCard?.imageAlt ?? '',
    };
  });

  return (
    <>
      <section
        className="relative isolate flex items-center overflow-hidden pt-44 pb-20 text-white lg:pt-52 lg:pb-28"
        style={{
          minHeight: 'min(72svh, 640px)',
          backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 14px)',
            maskImage: 'linear-gradient(transparent 0%, black 35%, black 100%)',
          }}
        />
        <Container className="relative z-10 w-full text-center">
          <p className="mb-5 text-sm uppercase tracking-wider text-gold-400">{t.heroEyebrow}</p>
          <h1 className="font-display text-4xl tracking-tight md:text-5xl">{t.heroTitle}</h1>
          <div className="mx-auto my-7 h-px w-[88px] bg-gold-400" />
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/85">{t.heroBody}</p>
        </Container>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 md:auto-rows-fr">
            {translatedCards.map((card) => (
              <article
                key={card.id}
                id={card.id}
                className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-all hover:shadow-xl"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-4 p-6">
                  <p className="text-sm font-semibold text-gold-400">{card.number}</p>
                  <h2 className="font-display text-xl leading-tight text-ink-950">{card.title}</h2>
                  <p className="flex-grow text-sm leading-relaxed text-ink-700">{card.description}</p>
                  <Link href={`/${params.locale}/contact`}>
                    <Button variant="ghost" className="w-full">
                      {c.readMore}
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="relative py-10 lg:py-12"
        style={{ backgroundColor: '#2b3a4a' }}
      >
      <Container className="relative overflow-hidden rounded-2xl px-8 py-6 text-center">
  {/* Background Pattern */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0"
    style={{
      backgroundImage:
        "repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 14px)",
    }}
  />

  {/* Content */}
  <div className="relative z-10">
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
  Still have questions?
</p>

   <h2 className="mb-5 font-display text-[clamp(1.875rem,3.4vw,2.75rem)] leading-tight text-[#F5F1E8]">
  Talk to an advisor before you decide
</h2>

   <p className="mx-auto mt-3 max-w-none text-base leading-7 text-white/80 md:whitespace-nowrap md:text-lg">
  Every purchase is different. A 15-minute call with our team can save you weeks of uncertainty — and put your specific case in context.
</p>

   

<Link href={`/${params.locale}/contact`}>
  <Button className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#C9A14A] px-7 py-3 font-medium text-white shadow-md transition-all duration-300 hover:bg-[#D4AF37] hover:shadow-lg">
    <span>BOOK A FREE CONSULTATION</span>
    <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
  </Button>
</Link>
  </div>
</Container>
      </section>
      <div className="h-px w-full bg-gradient-to-r from-[#2b3a4a] via-[#d4af37] to-[#2b3a4a]" />
    </>
    
  );
}
