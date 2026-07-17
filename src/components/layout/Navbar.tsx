'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Heart, Phone, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { PRIMARY_NAV } from '@/lib/constants/nav';
import { SITE } from '@/lib/constants/site';
import { getTranslations } from '@/lib/i18n/translations';

export function Navbar({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLocaleMenuOpen, setIsLocaleMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const t = getTranslations(locale).nav;

  const localeOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'pl', label: 'Polski' },
  ];

  const handleLocaleChange = (nextLocale: string) => {
    if (!pathname) return;

    const segments = pathname.split('/').filter(Boolean);
    const supportedLocales = ['en', 'es', 'pl'];
    const hasLocalePrefix = supportedLocales.includes(segments[0] || '');

    const nextSegments = hasLocalePrefix
      ? [nextLocale, ...segments.slice(1)]
      : [nextLocale, ...segments];

    setIsLocaleMenuOpen(false);
    router.push(`/${nextSegments.join('/')}`);
  };

  const currentLocaleLabel = localeOptions.find((option) => option.value === locale)?.value.toUpperCase() || 'EN';

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const next = window.scrollY > 120;

          setScrolled((prev) => {
            if (prev === next) return prev;
            return next;
          });

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navbarBg = '#2b3a4a';

  return (
    <div className="h-16 lg:h-[192px] transition-all duration-500" style={{ height: scrolled ? '116px' : undefined }}>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: navbarBg, marginBottom: 0 }}
      >
      {/* ================= TOP CONTACT BAR ================= */}

      <div
        className="hidden lg:block"
        style={{ backgroundColor: navbarBg }}
      >
        <Container className="flex h-8 items-center justify-end gap-6 text-xs text-white/90 transition-all duration-300">
          {SITE.phones?.map((phone: string) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={11} />
              {phone}
            </a>
          ))}

          <a
            href={`mailto:${SITE.email || 'info@domsol.es'}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail size={11} />
            {SITE.email || 'info@domsol.es'}
          </a>

          <Link
            href={`/${locale}/wishlist`}
            className="group inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <span>{t.wishlist}</span>

            <span className="rs_wishlist_counter inline-flex min-w-[18px] items-center justify-center rounded-full bg-gold px-1.5 text-navy">
              <Heart size={14} />
            </span>
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isLocaleMenuOpen}
              onClick={() => setIsLocaleMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors text-white hover:text-gold"
            >
              {currentLocaleLabel}
              <span aria-hidden="true" className="text-[10px]">
                ▾
              </span>
            </button>

            {isLocaleMenuOpen ? (
              <div className="absolute right-0 top-full z-10 mt-2 min-w-[140px] rounded-xl bg-white p-1 shadow-lg" role="listbox">
                {localeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleLocaleChange(option.value)}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-[#2b3a4a] hover:text-gold ${
                      locale === option.value ? 'bg-white text-[#b58d3b]' : 'bg-white text-[#2b3a4a]'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="text-[10px] uppercase tracking-widest">
                      {option.value === 'en' ? 'EN' : option.value === 'es' ? 'ES' : 'PL'}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </Container>
      </div>

      {/* ================= LOGO BAR ================= */}

      {/* Desktop logo bar (hidden on mobile when scrolled) */}
      <div
        className={`hidden lg:block overflow-hidden transition-all duration-500 ease-in-out ${
          scrolled
            ? 'h-0 opacity-0 pointer-events-none'
            : 'h-28 opacity-100'
        }`}
        style={{
          backgroundColor: navbarBg,
        }}
      >
        <div className="container-domsol flex h-28 items-center justify-between transition-all duration-500">
          {/* Left Spacer */}

          <div className="w-32" />

          {/* Logo */}

          <Link
            href={`/${locale}`}
            aria-label="Domsol"
            className="mx-auto flex items-center justify-center"
          >
            <Image
              src="/Gemini_Generated_Image_mbm8bembm8bembm8-12f84b82-6fa8-4ef8-8ebb-5bc55fac3578-removebg-preview-removebg-preview.png"
              alt={SITE.name}
              width={300}
              height={160}
              className="h-[130px] w-[300px] object-contain lg:h-[120px]"
              priority
            />
          </Link>

          {/* Spacer */}

          <div className="w-32" />
        </div>
      </div>

      {/* Mobile logo bar (always visible on mobile) */}
      <div
        className="lg:hidden"
        style={{
          backgroundColor: navbarBg,
        }}
      >
        <div className="container-domsol flex h-16 items-center justify-between">
          {/* Left Spacer */}

          <div className="w-10" />

          {/* Logo */}

          <Link
            href={`/${locale}`}
            aria-label="Domsol"
            className="flex items-center justify-center"
          >
            <Image
              src="/Gemini_Generated_Image_mbm8bembm8bembm8-12f84b82-6fa8-4ef8-8ebb-5bc55fac3578-removebg-preview-removebg-preview.png"
              alt={SITE.name}
              width={260}
              height={160}
              className="h-[48px] w-[56px] object-contain"
              priority
            />
          </Link>

          {/* Mobile Menu Button */}

          <div className="flex w-10 justify-end">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* ================= DESKTOP NAV ================= */}
            {/* ================= DESKTOP NAVIGATION ================= */}

      <nav
        className="hidden lg:flex border-t border-white/10"
        aria-label="Primary"
        style={{ backgroundColor: navbarBg }}
      >
        <ul className="container-domsol mx-auto flex items-center justify-center gap-12 py-3">
          {PRIMARY_NAV.map((link) => {
            const href = `/${locale}${link.href === '/' ? '' : link.href}`;
            const normalizedPath = (path: string) => path.replace(/\/+$/, '') || '/';
            const isActive = normalizedPath(pathname || '/') === normalizedPath(href);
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
                        : t.home;

            return (
              <li key={link.href}>
                <Link
                  href={href}
                  className="relative text-[11px] font-medium uppercase tracking-[0.28em] text-white transition-colors hover:text-gold"
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ================= MOBILE MENU ================= */}

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          style={{ backgroundColor: 'transparent' }}
        >
          <Container className="flex flex-col gap-1 py-4">
            {PRIMARY_NAV.map((link) => {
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
                          : t.home;

              return (
                <Link
                  key={link.href}
                  href={`/${locale}${link.href === "/" ? "" : link.href}`}
                  className="rounded-card px-2 py-3 text-base font-medium text-white transition-colors hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
          </Container>
        </nav>
      </div>
      </header>
    </div>
  );
}