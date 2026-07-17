import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { FOOTER_NAV } from '@/lib/constants/nav';
import { SITE } from '@/lib/constants/site';
import { getTranslations } from '@/lib/i18n/translations';

export function Footer({ locale }: { locale: string }) {
  const t = getTranslations(locale).nav;
  const footerLinks = FOOTER_NAV.map((link) => {
    const label =
      link.href === '/properties'
        ? t.properties
        : link.href === '/guide'
          ? t.guide
          : link.href === '/blog'
            ? t.blog
            : link.href === '/about'
              ? t.about
              : link.href === '/contact'
                ? t.contact
                : link.href === '/privacy'
                  ? t.privacy
                  : t.home;

    return { ...link, label };
  });

  return (
    <footer className="relative pt-16 text-white" style={{ backgroundColor: '#121C2C' }}>
      <Container className="relative z-10 grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:gap-14">
        <div className="space-y-6">
          <div className="flex items-center justify-start">
            <Image
              src="/Gemini_Generated_Image_mbm8bembm8bembm8-12f84b82-6fa8-4ef8-8ebb-5bc55fac3578-removebg-preview-removebg-preview.png"
              alt="Domsol"
              width={120}
              height={140}
              className="h-[130px] w-[300px] object-contain lg:h-[120px]"
            />
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white">{SITE.tagline}</p>
          <div>
            <h4 className="mb-3 font-['Arial_Black','Arial',sans-serif] text-[10px] uppercase tracking-[0.28em] text-gold">{t.followUs}</h4>
            <ul className="flex gap-3">
              <li>
                <a
                  href={SITE.social.instagram}
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/15 bg-white/5 text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gradient-to-br hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 3.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5Zm0 2A2.5 2.5 0 1 0 14.5 13 2.5 2.5 0 0 0 12 10.5Zm5.25-3.75a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-['Arial_Black','Arial',sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#c9a14a]">{t.contactTitle}</h3>
          <ul className="space-y-3 text-sm text-white">
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
                <span className="text-[#c9a14a]">✉</span>
                <span>{SITE.email}</span>
              </a>
            </li>
            {SITE.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-2 transition-colors hover:text-white">
                  <span className="text-[#c9a14a]">☎</span>
                  <span>{phone}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 transition-colors hover:text-white">
                <span className="text-[#c9a14a]">💬</span>
                <span>{t.whatsapp}</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-['Arial_Black','Arial',sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#c9a14a]">{t.menu}</h3>
          <ul className="space-y-3 text-sm text-white">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${locale}${link.href === '/' ? '' : link.href}`}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-['Arial_Black','Arial',sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#c9a14a]">{t.visitUs}</h3>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-white">
            <span className="mt-0.5 text-[#c9a14a]">📍</span>
            <span>{SITE.address.line1}, {SITE.address.postalCode}, {SITE.address.city}</span>
          </p>
          <div className="mt-6">
            <h4 className="mb-3 font-['Arial_Black','Arial',sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#c9a14a]">{t.officeHours}</h4>
            {SITE.officeHours.map((entry) => (
              <p key={entry.days} className="flex items-center gap-2 text-sm text-white">
                <span className="text-[#c9a14a]">🕒</span>
                <span>{entry.days} {entry.hours}</span>
              </p>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="relative z-10 flex flex-col items-center justify-between gap-2 text-xs text-white/70 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.fullName} — {t.allRightsReserved}</p>
          <p>{t.poweredBy}</p>
        </Container>
      </div>
    </footer>
  );
}
