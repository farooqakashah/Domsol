import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StepList } from '@/components/sections/StepList';
import { TeamMemberCard } from '@/components/sections/TeamMemberCard';
import { CTABand } from '@/components/sections/CTABand';
import { content } from '@/lib/content';
import { getTranslations } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'About Domsol — Polish-Spanish Real Estate Team in Torremolinos',
  description:
    'Meet the Domsol Real Estate team — a Polish-Spanish agency based in Torremolinos helping international buyers and renters across the Costa del Sol since 2015.',
};

export default async function AboutPage({ params }: { params: { locale: string } }) {
  const team = await content.getTeamMembers(params.locale);
  const t = getTranslations(params.locale).about;

  return (
    <>
      <Hero
        height="md"
        image="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=80"
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
      />

      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.introEyebrow} title={t.introTitle} />
            <p className="mt-4 text-ink-700">{t.introP1}</p>
            <p className="mt-4 text-ink-700">{t.introP2}</p>
          </div>
          <div className="relative h-80 overflow-hidden rounded-card lg:h-96">
            <Image src="/team/The domsol team.JPG" alt="The Domsol team" fill className="object-cover" />
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container>
          <SectionHeading eyebrow={t.promiseEyebrow} title={t.promiseTitle} />
          <p className="mt-4 max-w-2xl text-ink-700">{t.promiseBody}</p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow={t.processEyebrow} title={t.processTitle} />
          <div className="mt-10">
            <StepList
              steps={[
                {
                  number: '01',
                  title: 'Exceptional service',
                  body: 'Deep knowledge of the Costa del Sol market and years of experience. We manage the entire process so you decide with confidence.',
                },
                {
                  number: '02',
                  title: 'Client-focused approach',
                  body: 'High service standards and personalized attention — every step is built around your specific situation and goals.',
                },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container>
          <SectionHeading eyebrow={t.teamEyebrow} title={t.teamTitle} align="center" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <TeamMemberCard key={member.slug} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <CTABand
            eyebrow={t.ctaEyebrow}
            title={t.ctaTitle}
            ctaLabel={t.ctaLabel}
            ctaHref="/contact"
          />
        </Container>
      </section>
    </>
  );
}
