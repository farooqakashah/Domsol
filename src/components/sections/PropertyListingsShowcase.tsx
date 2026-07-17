'use client';

import { useParams } from 'next/navigation';
import { getTranslations } from '@/lib/i18n/translations';
import { PropertyCoverflowCarousel } from '@/components/sections/PropertyCoverflowCarousel';

interface PropertyItem {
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

interface PropertyListingsShowcaseProps {
  variant?: 'grid' | 'swipe';
  title?: string;
  subtitle?: string;
  className?: string;
  showHeader?: boolean;
}

const propertiesByLocale = {
  en: [
    { title: 'Luxury villa with sea views', location: 'Marbella, Costa del Sol', price: '€1,850,000', type: 'Villa', bedrooms: '4 beds', bathrooms: '3 baths', size: '320 m²', image: '/property%201.JPG', badge: 'New listing' },
    { title: 'Modern penthouse by the marina', location: 'Puerto Banús', price: '€1,240,000', type: 'Penthouse', bedrooms: '3 beds', bathrooms: '2 baths', size: '180 m²', image: '/property%202.JPG', badge: 'Ocean view' },
    { title: 'Contemporary townhouse in the hills', location: 'Estepona', price: '€980,000', type: 'Townhouse', bedrooms: '4 beds', bathrooms: '3 baths', size: '260 m²', image: '/property%203.JPG', badge: 'Private pool' },
    { title: 'Bright apartment near the beach', location: 'Torremolinos', price: '€720,000', type: 'Apartment', bedrooms: '2 beds', bathrooms: '2 baths', size: '95 m²', image: '/property%204.JPG', badge: 'Walk to sea' },
    { title: 'Family home with garden and garage', location: 'Mijas', price: '€860,000', type: 'House', bedrooms: '4 beds', bathrooms: '3 baths', size: '220 m²', image: '/property%205.JPG', badge: 'Great value' },
    { title: 'Stylish holiday retreat', location: 'Fuengirola', price: '€610,000', type: 'Villa', bedrooms: '3 beds', bathrooms: '2 baths', size: '150 m²', image: '/property%206.JPG', badge: 'Ready to move in' },
    { title: 'Elegant cliffside residence', location: 'Benahavís', price: '€2,320,000', type: 'Villa', bedrooms: '5 beds', bathrooms: '4 baths', size: '420 m²', image: '/property%208.JPG', badge: 'Panoramic views' },
    { title: 'Seaside apartment with terrace', location: 'La Herradura', price: '€690,000', type: 'Apartment', bedrooms: '2 beds', bathrooms: '2 baths', size: '110 m²', image: '/property%209.JPG', badge: 'Low maintenance' },
  ],
  es: [
    { title: 'Villa de lujo con vistas al mar', location: 'Marbella, Costa del Sol', price: '€1.850.000', type: 'Villa', bedrooms: '4 dormitorios', bathrooms: '3 baños', size: '320 m²', image: '/property%201.JPG', badge: 'Nuevo anuncio' },
    { title: 'Ático moderno junto al puerto', location: 'Puerto Banús', price: '€1.240.000', type: 'Ático', bedrooms: '3 dormitorios', bathrooms: '2 baños', size: '180 m²', image: '/property%202.JPG', badge: 'Vista al mar' },
    { title: 'Casa adosada contemporánea en las colinas', location: 'Estepona', price: '€980.000', type: 'Casa adosada', bedrooms: '4 dormitorios', bathrooms: '3 baños', size: '260 m²', image: '/property%203.JPG', badge: 'Piscina privada' },
    { title: 'Apartamento luminoso cerca de la playa', location: 'Torremolinos', price: '€720.000', type: 'Apartamento', bedrooms: '2 dormitorios', bathrooms: '2 baños', size: '95 m²', image: '/property%204.JPG', badge: 'A pasos del mar' },
    { title: 'Casa familiar con jardín y garaje', location: 'Mijas', price: '€860.000', type: 'Casa', bedrooms: '4 dormitorios', bathrooms: '3 baños', size: '220 m²', image: '/property%205.JPG', badge: 'Gran valor' },
    { title: 'Refugio vacacional elegante', location: 'Fuengirola', price: '€610.000', type: 'Villa', bedrooms: '3 dormitorios', bathrooms: '2 baños', size: '150 m²', image: '/property%206.JPG', badge: 'Listo para mudarse' },
    { title: 'Residencia elegante en el acantilado', location: 'Benahavís', price: '€2.320.000', type: 'Villa', bedrooms: '5 dormitorios', bathrooms: '4 baños', size: '420 m²', image: '/property%208.JPG', badge: 'Vistas panorámicas' },
    { title: 'Apartamento junto al mar con terraza', location: 'La Herradura', price: '€690.000', type: 'Apartamento', bedrooms: '2 dormitorios', bathrooms: '2 baños', size: '110 m²', image: '/property%209.JPG', badge: 'Poco mantenimiento' },
  ],
  pl: [
    { title: 'Luksusowa willa z widokiem na morze', location: 'Marbella, Costa del Sol', price: '€1 850 000', type: 'Willa', bedrooms: '4 sypialnie', bathrooms: '3 łazienki', size: '320 m²', image: '/property%201.JPG', badge: 'Nowa oferta' },
    { title: 'Nowoczesny penthouse przy marinie', location: 'Puerto Banús', price: '€1 240 000', type: 'Penthouse', bedrooms: '3 sypialnie', bathrooms: '2 łazienki', size: '180 m²', image: '/property%202.JPG', badge: 'Widok na morze' },
    { title: 'Współczesny townhouse w górach', location: 'Estepona', price: '€980 000', type: 'Townhouse', bedrooms: '4 sypialnie', bathrooms: '3 łazienki', size: '260 m²', image: '/property%203.JPG', badge: 'Prywatny basen' },
    { title: 'Jasny apartament blisko plaży', location: 'Torremolinos', price: '€720 000', type: 'Apartament', bedrooms: '2 sypialnie', bathrooms: '2 łazienki', size: '95 m²', image: '/property%204.JPG', badge: 'Blisko morza' },
    { title: 'Rodzinny dom z ogrodem i garażem', location: 'Mijas', price: '€860 000', type: 'Dom', bedrooms: '4 sypialnie', bathrooms: '3 łazienki', size: '220 m²', image: '/property%205.JPG', badge: 'Świetna wartość' },
    { title: 'Elegancki wakacyjny retreat', location: 'Fuengirola', price: '€610 000', type: 'Willa', bedrooms: '3 sypialnie', bathrooms: '2 łazienki', size: '150 m²', image: '/property%206.JPG', badge: 'Gotowe do zamieszkania' },
    { title: 'Elegancka rezydencja na klifie', location: 'Benahavís', price: '€2 320 000', type: 'Willa', bedrooms: '5 sypialni', bathrooms: '4 łazienki', size: '420 m²', image: '/property%208.JPG', badge: 'Panoramiczne widoki' },
    { title: 'Apartament nad morzem z tarasem', location: 'La Herradura', price: '€690 000', type: 'Apartament', bedrooms: '2 sypialnie', bathrooms: '2 łazienki', size: '110 m²', image: '/property%209.JPG', badge: 'Niskie koszty utrzymania' },
  ],
};

export function PropertyListingsShowcase({
  variant = 'grid',
  title = 'Featured properties',
  subtitle = 'A curated selection of homes across the Costa del Sol.',
  className,
  showHeader = true,
}: PropertyListingsShowcaseProps) {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale ?? 'en';
  const t = getTranslations(locale).common;
  const cards = (propertiesByLocale[locale as keyof typeof propertiesByLocale] ?? propertiesByLocale.en).slice(0, variant === 'swipe' ? 8 : 8);

  return (
    <div className={className}>
      {showHeader ? (
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay-600">{t.latestListings}</p>
            <h3 className="mt-2 font-display text-3xl text-ink-950">{title}</h3>
          </div>
          {subtitle ? <p className="max-w-2xl text-sm text-ink-700">{subtitle}</p> : null}
        </div>
      ) : null}

      {variant === 'swipe' ? (
        <PropertyCoverflowCarousel properties={cards} autoplay />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((property) => (
            <article
              key={property.title}
              className="group overflow-hidden rounded-card border border-sand-200 bg-white shadow-[0_20px_50px_-28px_rgba(16,24,40,0.35)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={property.image} alt={property.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-navy">
                  {property.badge}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay-600">
                    {property.type}
                  </p>
                  <p className="text-lg font-semibold text-ink-950">{property.price}</p>
                </div>

                <h4 className="mt-3 font-display text-2xl text-ink-950">{property.title}</h4>
                <p className="mt-2 text-sm text-ink-700">{property.location}</p>

                <div className="mt-5 flex flex-wrap gap-2 text-sm text-ink-700">
                  <span className="rounded-full bg-sand-100 px-3 py-1">{property.bedrooms}</span>
                  <span className="rounded-full bg-sand-100 px-3 py-1">{property.bathrooms}</span>
                  <span className="rounded-full bg-sand-100 px-3 py-1">{property.size}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
