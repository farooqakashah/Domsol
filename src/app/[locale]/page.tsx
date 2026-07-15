import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';
import { BlogGrid } from '@/components/sections/BlogGrid';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Button } from '@/components/ui/Button';
import { SmartPropertyWidget } from '@/components/SmartPropertyWidget';
import { PropertySearchWidget } from '@/components/widget/PropertySearchWidget';
import { FeaturedPropertiesWidget } from '@/components/widget/FeaturedPropertiesWidget';
import { PropertyListingsShowcase } from '@/components/sections/PropertyListingsShowcase';
import { content } from '@/lib/content';
import { SITE } from '@/lib/constants/site';
import { faqJsonLd } from '@/lib/seo/json-ld';

export const metadata: Metadata = {
  title: 'Costa del Sol Real Estate Agency — Villas & Apartments',
  description: SITE.description,
};

export default async function HomePage({ params }: { params: { locale: string } }) {
  const [faqs, testimonials, posts] = await Promise.all([
    content.getFaqs(),
    content.getTestimonials(),
    content.getBlogPosts(),
  ]);

  return (
    <SmartPropertyWidget>
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
        />

      <Hero
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80"
        eyebrow="Costa del Sol"
        title="Find your place on the Costa del Sol"
        subtitle="We connect international clients with the most distinctive properties on the Spanish coast — with the guidance you deserve."
      >
        <div className="mt-8 max-w-3xl rounded-card bg-white p-2 shadow-xl">
          <PropertySearchWidget template={1} />
        </div>
      </Hero>

      <section className="py-20">
        <Container className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="What kind of property are you looking for?" title="We make dreams come true on the Costa del Sol" />
          <div className="mt-6 space-y-4 text-ink-700">
            <p>
              At Domsol, we understand that buying a property in Spain is much more than an
              investment; it is the beginning of a new lifestyle. We specialize in connecting
              Polish clients with the most exclusive properties and the unique charm of the Costa
              del Sol.
            </p>
            <p>
              With a personalized approach, we eliminate the barriers inherent in buying a
              property abroad. Let our team of experts guide you and discover the peace of mind
              that comes with having a professional partner who speaks your language and shares
              your values.
            </p>
          </div>
        </Container>

        <Container className="mt-12">
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {[
              { title: 'Luxury villa with sea views', location: 'Marbella', price: '€1,850,000', image: '/property 1.JPG', beds: '4', baths: '3' },
              { title: 'Modern penthouse by the marina', location: 'Puerto Banús', price: '€1,240,000', image: '/property 2.JPG', beds: '3', baths: '2' },
              { title: 'Contemporary townhouse in the hills', location: 'Estepona', price: '€980,000', image: '/property 3.JPG', beds: '4', baths: '3' },
              { title: 'Bright apartment near the beach', location: 'Torremolinos', price: '€720,000', image: '/property 4.JPG', beds: '2', baths: '2' },
              { title: 'Family home with garden and garage', location: 'Mijas', price: '€860,000', image: '/property 5.JPG', beds: '4', baths: '3' },
            ].map((property, index) => (
              <article
                key={property.title}
                className={`group relative w-[320px] flex-none snap-start overflow-hidden rounded-[28px] border border-white/40 bg-white shadow-[0_30px_60px_-30px_rgba(16,24,40,0.45)] ${index === 0 ? 'scale-100' : 'scale-[0.96] opacity-90'}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={property.image} alt={property.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-navy">
                    New listing
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-400">{property.location}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight">{property.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm text-white/80">
                    <span className="rounded-full bg-white/10 px-3 py-1">{property.beds} beds</span>
                    <span className="rounded-full bg-white/10 px-3 py-1">{property.baths} baths</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-lg font-semibold">{property.price}</p>
                    <span className="text-sm font-medium text-gold-400">View Details →</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Your trusted advisor" title="Your first safe step on the Costa del Sol" />
            <p className="mt-4 text-ink-700">
              Buying or renting a property abroad is an important decision. Take advantage of a
              free 15-minute call with our experts or browse the guides available online.
            </p>
            <ul className="mt-6 space-y-2 text-ink-950">
              <li>• Free 15-minute expert consultation</li>
              <li>• Guidance in your language</li>
              <li>• Curated, off-market listings</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Contact us</Button>
              <Button href="/guide" variant="ghost">Read the guide</Button>
            </div>
          </div>
          <div className="relative h-80 overflow-hidden rounded-card lg:h-96">
            <Image
              src="https://images.unsplash.com/photo-1571508601891-ca5e7a713859?auto=format&fit=crop&w=2400&q=80"
              alt="Pool terrace at sunset on the Costa del Sol"
              fill
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Latest Properties" title="Newest listings on the coast" align="center" />
          <div className="mt-10">
            <PropertyListingsShowcase
              variant="swipe"
              title="Newest listings on the coast"
              subtitle="Swipe through the latest villas, apartments and townhouses available right now."
            />
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container>
          <SectionHeading eyebrow="Insights & guides" title="Stories from the Costa del Sol" align="center" />
          <div className="mt-10">
            <BlogGrid posts={posts.slice(0, 3)} locale={params.locale} />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Frequently asked" title="What buyers ask before they buy" align="center" />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <section className="py-20 text-white" style={{ backgroundColor: '#2b3a4a' }}>
        <Container>
          <p className="text-center text-sm uppercase tracking-wider text-gold-400">What clients say</p>
          <h2 className="mt-2 text-center font-display text-3xl">Trusted by buyers across Europe</h2>
          <p className="mt-2 text-center text-white/60">5.0 · 3 verified reviews</p>
          <div className="mt-10 text-white [&_blockquote]:text-white [&_p]:text-white/60">
            <TestimonialCarousel items={testimonials} />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="General enquiry" title="Have a question? We're here to help" />
            <p className="mt-4 text-ink-700">
              Whether you&apos;re exploring the Costa del Sol or have specific properties in mind,
              send us a message and one of our advisors will reply within one business day.
            </p>
          </div>
          <div className="rounded-card border border-sand-200 p-6">
            <EnquiryForm />
          </div>
        </Container>
      </section>
      </>
    </SmartPropertyWidget>
  );
}
