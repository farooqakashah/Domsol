import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StepList } from '@/components/sections/StepList';
import { TeamMemberCard } from '@/components/sections/TeamMemberCard';
import { CTABand } from '@/components/sections/CTABand';
import { content } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Domsol — Polish-Spanish Real Estate Team in Torremolinos',
  description:
    'Meet the Domsol Real Estate team — a Polish-Spanish agency based in Torremolinos helping international buyers and renters across the Costa del Sol since 2015.',
};

export default async function AboutPage() {
  const team = await content.getTeamMembers();

  return (
    <>
      <Hero
        height="md"
        image="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=80"
        eyebrow="About us"
        title="A team of experts to guide you every step of the way."
      />

      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="About us" title="A team of experts to guide you every step of the way." />
            <p className="mt-4 text-ink-700">
              At Domsol, we understand that the process of buying a property can be complex —
              which is why our team of experts provides comprehensive support at every stage.
            </p>
            <p className="mt-4 text-ink-700">
              We are a team of specialists with extensive experience, from lawyers and accountants
              to financial advisors, who take care of all procedures.
            </p>
          </div>
          <div className="relative h-80 overflow-hidden rounded-card lg:h-96">
            <Image src="/team/The domsol team.JPG" alt="The Domsol team" fill className="object-cover" />
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-20">
        <Container>
          <SectionHeading eyebrow="Our promise" title="Buying, selling or building — we have your back" />
          <p className="mt-4 max-w-2xl text-ink-700">
            Whether you are buying, selling, or building, at Domsol we provide professional
            support as you begin this new stage. We offer a comprehensive service that combines
            experience, reliability, a modern approach, and above all, a total commitment to
            achieving your goals.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="How we work" title="What you can expect from Domsol" />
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
          <SectionHeading eyebrow="Meet the team" title="The people behind Domsol" align="center" />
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
            eyebrow="Talk to us"
            title="Ready to start your Costa del Sol journey?"
            ctaLabel="Get in touch"
            ctaHref="/contact"
          />
        </Container>
      </section>
    </>
  );
}
