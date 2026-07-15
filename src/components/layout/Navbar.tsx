'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, Heart, Phone, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { PRIMARY_NAV } from '@/lib/constants/nav';
import { SITE } from '@/lib/constants/site';

export function Navbar({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    <div className="h-16 lg:h-[185px]">
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: navbarBg }}
      >
      {/* ================= TOP CONTACT BAR ================= */}

      <div
        className="hidden border-b border-white/10 lg:block"
        style={{ backgroundColor: navbarBg }}
      >
        <Container className="flex h-9 items-center justify-end gap-6 text-xs text-white/70">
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
            <span>Wishlist</span>

            <span className="rs_wishlist_counter inline-flex min-w-[18px] items-center justify-center rounded-full bg-gold px-1.5 text-navy">
              <Heart size={14} />
            </span>
          </Link>

          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full border border-white/30 px-3 py-1.5 text-xs uppercase tracking-widest transition hover:border-white hover:text-white"
          >
            EN
            <span className="text-[10px]">▾</span>
          </button>
        </Container>
      </div>

      {/* ================= LOGO BAR ================= */}

      {/* Desktop logo bar (hidden on mobile when scrolled) */}
      <div
        className={`hidden lg:block overflow-hidden transition-all duration-500 ease-in-out ${
          scrolled
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100'
        }`}
        style={{
          backgroundColor: navbarBg,
        }}
      >
        <div className="container-domsol flex h-24 items-center justify-between border-b border-white/10">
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
              width={260}
              height={160}
              className="h-[72px] w-[80px] object-contain lg:h-[82px]"
              priority
            />
          </Link>

          {/* Spacer */}

          <div className="w-32" />
        </div>
      </div>

      {/* Mobile logo bar (always visible on mobile) */}
      <div
        className="lg:hidden border-b border-white/10"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* ================= DESKTOP NAV ================= */}
            {/* ================= DESKTOP NAVIGATION ================= */}

      <nav
        className="hidden border-b border-white/10 lg:flex transition-all duration-500"
        style={{
          backgroundColor: navbarBg,
          marginTop: scrolled ? "-96px" : "0px",
        }}
      >
        <Container className="flex items-center justify-center gap-8 py-4">
          {PRIMARY_NAV.map((link) => (
            <Link
              key={link.href}
              href={`/${locale}${link.href === '/' ? '' : link.href}`}
              className="text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </Container>
      </nav>

      {/* ================= MOBILE MENU ================= */}

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="border-t border-white/10"
          style={{ backgroundColor: navbarBg }}
        >
          <Container className="flex flex-col gap-1 py-4">
            {PRIMARY_NAV.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}${link.href === "/" ? "" : link.href}`}
                className="rounded-card px-2 py-3 text-base font-medium text-white transition-colors hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </Container>
        </nav>
      </div>
      </header>
    </div>
  );
}