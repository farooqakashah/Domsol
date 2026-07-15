import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Buyer\u2019s Guide to the Costa del Sol',
  description:
    'Everything international buyers need to know before purchasing property in Spain: documents, costs, timelines, and buying remotely.',
};

interface GuideCard {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const guideCards: GuideCard[] = [
  {
    id: 'buying-property-spain-non-residents',
    number: '01',
    title: 'Buying a property in Spain for non-residents',
    description:
      'Buying a property on the Costa del Sol is the dream of many — whether as an investment, second residence, or a place to retire. At Domsol, we understand that the buying process abroad can be complex. This guide offers you all the necessary information to make a decision with full legal certainty.',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Buying a property in Spain for non-residents',
  },
  {
    id: 'mortgage-guide-polish-clients',
    number: '02',
    title: 'Mortgage guide for Polish clients',
    description:
      'Did you know that you can finance the purchase of a property in Marbella or Estepona with a Spanish bank if you are a Polish resident? Here we explain the current market conditions for non-residents.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Mortgage guide for Polish clients',
  },
  {
    id: 'buying-process-step-by-step',
    number: '03',
    title: 'The buying process on the Costa del Sol, step by step',
    description:
      'Transparency is the foundation of trust. Here you will find clear information about what will happen from the moment you choose your property until you receive the keys and move into your new home.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'The buying process on the Costa del Sol, step by step',
  },
  {
    id: 'costs-taxes-requirements',
    number: '04',
    title: 'Costs, taxes and requirements',
    description:
      'Buying a property in Andalusia involves additional costs that should be taken into account in advance. Read the full breakdown for complete transparency throughout the entire process.',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Costs, taxes and requirements',
  },
];

export default function GuidePage({ params }: { params: { locale: string } }) {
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
          <p className="mb-5 text-sm uppercase tracking-wider text-gold-400">Guide</p>
          <h1 className="font-display text-4xl tracking-tight md:text-5xl">Fewer doubts, better decisions.</h1>
          <div className="mx-auto my-7 h-px w-[88px] bg-gold-400" />
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/85">
            Buying a property on the Costa del Sol is an important decision. So that you can make it with full confidence,
            we have prepared practical guides on taxes, legal procedures, and financing, specifically designed for
            non-residents.
          </p>
        </Container>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 md:auto-rows-fr">
            {guideCards.map((card) => (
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
                      Read More
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="py-20 text-white lg:py-24"
        style={{ backgroundColor: '#2b3a4a' }}
      >
        <Container className="text-center">
          <h2 className="font-display text-3xl md:text-4xl">Talk to an advisor before you decide</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            Every purchase is different. A 15-minute call with our team can save you weeks of uncertainty — and put
            your specific case in context.
          </p>
          <Link href={`/${params.locale}/contact`}>
            <Button className="mt-8 bg-gold-400 text-ink-950 hover:bg-gold-500">
              Book a Free Consultation
            </Button>
          </Link>
        </Container>
      </section>
    </>
  );
}
