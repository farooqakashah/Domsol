import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { GoogleMapEmbed } from '@/components/sections/GoogleMapEmbed';
import { TeamMemberCard } from '@/components/sections/TeamMemberCard';
import { content } from '@/lib/content';
import { SITE } from '@/lib/constants/site';
import { getTranslations } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'Contact Domsol Real Estate — Torremolinos Office, Costa del Sol',
  description:
    'Talk to a Polish or Spanish-speaking real estate advisor at Domsol. Visit our Torremolinos office or send a message — we reply within one working day.',
};

export default async function ContactPage({ params }: { params: { locale: string } }) {
  const team = await content.getTeamMembers(params.locale);
  const t = getTranslations(params.locale).contact;
  const c = getTranslations(params.locale).common;
  const addressQuery = `${SITE.address.line1}, ${SITE.address.postalCode} ${SITE.address.city}, ${SITE.address.province}`;

  return (
    <>
      <Hero
        height="md"
        image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80"
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
      />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.sectionEyebrow} title={t.sectionTitle} />
            <dl className="mt-6 space-y-4 text-sm text-ink-700">
              <div>
                <dt className="font-medium text-ink-950">{c.address}</dt>
                <dd>{addressQuery}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink-950">{c.phone}</dt>
                {SITE.phones.map((phone) => (
                  <dd key={phone}>
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-clay-600">
                      {phone}
                    </a>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="font-medium text-ink-950">{c.email}</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} className="hover:text-clay-600">
                    {SITE.email}
                  </a>
                </dd>
              </div>
            </dl>
            <GoogleMapEmbed query={addressQuery} className="mt-6 h-72 w-full rounded-card border-0" />
          </div>

          <div className="rounded-card border border-sand-200 p-6">
            <h2 className="font-display text-xl text-ink-950">{t.contactIntroTitle}</h2>
            <div className="mt-4">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-16">
        <Container>
          <SectionHeading eyebrow={t.teamEyebrow} title={t.teamTitle} align="center" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <TeamMemberCard key={member.slug} member={member} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
