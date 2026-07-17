import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { BlogGrid } from '@/components/sections/BlogGrid';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Button } from '@/components/ui/Button';
import { SmartPropertyWidget } from '@/components/SmartPropertyWidget';
import { PropertySearchWidget } from '@/components/widget/PropertySearchWidget';
import { PropertyListingsShowcase } from '@/components/sections/PropertyListingsShowcase';
import { content } from '@/lib/content';
import { SITE } from '@/lib/constants/site';
import { faqJsonLd } from '@/lib/seo/json-ld';
import { getTranslations } from '@/lib/i18n/translations';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';

export const metadata: Metadata = {
  title: 'Costa del Sol Real Estate Agency — Villas & Apartments',
  description: SITE.description,
};

export default async function HomePage({ params }: { params: { locale: string } }) {
  const translations = getTranslations(params.locale);
  const t = translations.home;
  const c = translations.common;
  const testimonials = t.testimonials;
  const [faqs, posts] = await Promise.all([
    content.getFaqs(params.locale),
    content.getBlogPosts(params.locale),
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
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
      >
        <div className="mt-8 max-w-3xl rounded-card bg-white p-2 shadow-xl">
          <PropertySearchWidget template={1} />
        </div>
      </Hero>

      <section className="py-20">
        <Container className="mx-auto max-w-5xl">
          <SectionHeading eyebrow={t.introEyebrow} title={t.introTitle} />
          <div className="mt-6 space-y-4 text-ink-700">
            <p>{t.introP1}</p>
            <p>{t.introP2}</p>
          </div>
        </Container>

        <Container className="mt-12">
          <PropertyListingsShowcase
            variant="swipe"
            title={t.latestTitle}
            subtitle={t.latestSubtitle}
            className="w-full"
            showHeader={false}
          />
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.advisorEyebrow} title={t.advisorTitle} />
            <p className="mt-4 text-ink-700">{t.advisorBody}</p>
            <ul className="mt-6 space-y-2 text-ink-950">
              <li>• {t.advisorList1}</li>
              <li>• {t.advisorList2}</li>
              <li>• {t.advisorList3}</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">{c.contactUs}</Button>
              <Button href="/guide" variant="ghost">{c.readGuide}</Button>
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
          <SectionHeading eyebrow={t.latestEyebrow} title={t.latestTitle} align="center" />
          <div className="mt-10">
            <PropertyListingsShowcase
              variant="grid"
              title={t.latestTitle}
              subtitle={t.latestSubtitle}
              showHeader={false}
            />
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container>
          <SectionHeading eyebrow={t.insightsEyebrow} title={t.insightsTitle} align="center" />
          <div className="mt-10">
            <BlogGrid posts={posts.slice(0, 3)} locale={params.locale} />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow={t.faqEyebrow} title={t.faqTitle} align="center" />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>

     <section
  className="relative overflow-hidden py-20 text-white"
  style={{ backgroundColor: '#2b3a4a' }}
>
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0"
    style={{
      backgroundImage:
        'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 14px)',
    }}
  />

  <Container className="relative z-10 !max-w-[1400px]">
    <p className="text-center text-sm uppercase tracking-wider text-gold-400">
      {t.testimonialsEyebrow}
    </p>

    <h2 className="mt-2 text-center font-display text-3xl">
      {t.testimonialsTitle}
    </h2>

    <p className="mt-2 text-center text-white/60">
      {t.testimonialsSubtitle}
    </p>

    <div className="mt-10">
      <TestimonialCarousel testimonials={testimonials} />
    </div>
  </Container>
</section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.enquiryEyebrow} title={t.enquiryTitle} />
            <p className="mt-4 text-ink-700">{t.enquiryBody}</p>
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
