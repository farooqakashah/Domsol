import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { FOOTER_NAV } from '@/lib/constants/nav';
import { SITE } from '@/lib/constants/site';

export function Footer({ locale }: { locale: string }) {
  return (
    <footer className="relative pt-16 text-white/80" style={{ backgroundColor: '#2b3a4a' }}>
      <div
        aria-hidden="true"
        className="absolute inset-0 top-0 opacity-50"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 14px)',
          maskImage: 'linear-gradient(transparent 0%, black 35%, black 100%)',
        }}
      />
      <Container className="relative z-10 grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg text-white">{SITE.name}</p>
          <p className="mt-2 text-sm">{SITE.tagline}</p>
          <p className="mt-4 text-xs uppercase tracking-wide text-white/50">Follow us</p>
          <a href={SITE.social.instagram} className="text-sm hover:text-white">
            Instagram
          </a>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            {SITE.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={`https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, '')}`} className="hover:text-white">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">Menu</p>
          <ul className="mt-3 space-y-2 text-sm">
            {FOOTER_NAV.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${locale}${link.href === '/' ? '' : link.href}`}
                  className="hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">Visit us</p>
          <p className="mt-3 text-sm">
            {SITE.address.line1}, {SITE.address.postalCode}, {SITE.address.city}
          </p>
          <p className="mt-4 text-xs uppercase tracking-wide text-white/50">Office hours</p>
          {SITE.officeHours.map((entry) => (
            <p key={entry.days} className="text-sm">
              {entry.days} {entry.hours}
            </p>
          ))}
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="relative z-10 flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.fullName} — All rights reserved</p>
          <p>Powered by SPW-Ai</p>
        </Container>
      </div>
    </footer>
  );
}
