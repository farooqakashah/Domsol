import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-2xl py-16">
      <h1 className="font-display text-3xl text-ink-950">Privacy policy</h1>
      <div className="prose prose-neutral mt-8 max-w-none">
        <p>
          {/* TODO: replace with the client's real legal copy — this is a
              structural placeholder only, not legal advice. */}
          This placeholder outlines how Domsol Real Estate collects, uses, and protects personal
          data submitted through this website, including enquiry forms and the Smart Property
          Widget&apos;s inquiry and wishlist features. Replace this section with reviewed legal
          copy before launch.
        </p>
      </div>
    </Container>
  );
}
