import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Globe, Sparkles, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [announceOpen, setAnnounceOpen] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('8arch_ipn_closed') !== '1';
    } catch {
      return true;
    }
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [academyModalOpen, setAcademyModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const items = document.querySelectorAll('.reveal');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      items.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, 60);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleCloseAnnounce = () => {
    setAnnounceOpen(false);
    try {
      sessionStorage.setItem('8arch_ipn_closed', '1');
    } catch {
      // ignore
    }
  };

  const handleAcademyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileNavOpen(false);
    setAcademyModalOpen(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#EFEFC9] text-[#2F1B1A]">
      {/* ── Architectural Status Ribbon ── */}
      {announceOpen && (
        <div className="sticky top-0 z-40 bg-[#1E1110] text-[#EFEFC9] border-b border-[#EFEFC9]/12 px-4 md:px-10 py-2.5 flex items-center justify-between text-xs tracking-wider">
          <div className="hidden md:flex items-center gap-4 text-[#EFEFC9]/60 uppercase font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#5A5E27] animate-pulse" />
              LAGOS · LONDON · PARIS
            </span>
            <span>/</span>
            <span>ATELIER N° 08</span>
          </div>

          <a
            href="#ipn"
            onClick={(e) => {
              e.preventDefault();
              setAcademyModalOpen(true);
            }}
            className="flex items-center gap-2 mx-auto md:mx-0 text-[#EFEFC9] hover:text-[#5A5E27] transition font-medium"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5A5E27]" />
            <span>8ARCH Cultural &amp; Creator Syndicate — 2026 Applications Open</span>
            <span className="underline underline-offset-4 font-bold text-[#EFEFC9] ml-1">
              Request Dossier &rarr;
            </span>
          </a>

          <button
            type="button"
            onClick={handleCloseAnnounce}
            aria-label="Dismiss announcement"
            className="p-1 rounded-full text-[#EFEFC9]/60 hover:text-[#EFEFC9] hover:bg-[#EFEFC9]/10 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── Floating Architectural Header (Everything restored except Index) ── */}
      <header
        aria-label="Main navigation"
        className={`sticky z-30 px-[clamp(16px,3.5vw,48px)] pt-3.5 pb-2 transition-all ${
          announceOpen ? 'top-[37px]' : 'top-0'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-6 px-5 py-3 rounded-2xl bg-[#2F1B1A]/95 text-[#EFEFC9] border border-[#EFEFC9]/15 backdrop-blur-xl shadow-[0_16px_40px_rgba(30,17,16,0.28)]">
          <Link to="/" aria-label="8ARCH Home">
            <BrandLogo variant="footer" />
          </Link>

          {/* Center Pill Navigation (without Index) */}
          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#1E1110]/80 border border-[#EFEFC9]/10 text-[13px] font-semibold tracking-wide uppercase">
            {[
              { path: '/services', label: 'Disciplines & Work' },
              { path: '/about', label: 'The House' },
              { path: '/blog', label: 'Journal' },
              { path: '/contact', label: 'Inquire' },
            ].map((item) => {
              const active = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-full transition-all ${
                    active
                      ? 'bg-[#640017] text-[#EFEFC9] shadow-sm font-bold'
                      : 'text-[#EFEFC9]/75 hover:text-[#EFEFC9] hover:bg-[#EFEFC9]/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="#academy"
              onClick={handleAcademyClick}
              className="px-4 py-2 rounded-full text-[#EFEFC9]/75 hover:text-[#EFEFC9] hover:bg-[#EFEFC9]/5 transition-all inline-flex items-center gap-1"
            >
              Academy <ArrowUpRight className="w-3.5 h-3.5 text-[#5A5E27]" />
            </a>
          </nav>

          {/* Right CTA & Color Swatch Indicator */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center -space-x-1.5" title="8ARCH Chromatic System">
              <span className="w-4 h-4 rounded-full bg-[#5A5E27] ring-2 ring-[#2F1B1A]" />
              <span className="w-4 h-4 rounded-full bg-[#640017] ring-2 ring-[#2F1B1A]" />
              <span className="w-4 h-4 rounded-full bg-[#EFEFC9] ring-2 ring-[#2F1B1A]" />
            </div>
            <Link to="/contact" className="arch-btn olive !min-h-[42px] !px-5">
              Commission 8ARCH
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={mobileNavOpen}
            className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 rounded-full border border-[#EFEFC9]/20 items-center bg-[#1E1110] cursor-pointer"
          >
            <span
              className={`block w-4 h-[2px] rounded bg-[#EFEFC9] transition-transform duration-200 ${
                mobileNavOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-4 h-[2px] rounded bg-[#EFEFC9] transition-opacity duration-200 ${
                mobileNavOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-4 h-[2px] rounded bg-[#EFEFC9] transition-transform duration-200 ${
                mobileNavOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Dropdown Drawer (without Index) */}
        {mobileNavOpen && (
          <nav className="lg:hidden mt-2 rounded-2xl bg-[#2F1B1A] text-[#EFEFC9] border border-[#EFEFC9]/15 p-6 shadow-2xl flex flex-col gap-3">
            <Link
              to="/services"
              className={`py-2.5 border-b border-[#EFEFC9]/10 font-bold uppercase tracking-wider text-sm ${
                isActive('/services') ? 'text-[#5A5E27]' : ''
              }`}
            >
              01 · Disciplines &amp; Archive
            </Link>
            <Link
              to="/about"
              className={`py-2.5 border-b border-[#EFEFC9]/10 font-bold uppercase tracking-wider text-sm ${
                isActive('/about') ? 'text-[#5A5E27]' : ''
              }`}
            >
              02 · The House of 8ARCH
            </Link>
            <Link
              to="/blog"
              className={`py-2.5 border-b border-[#EFEFC9]/10 font-bold uppercase tracking-wider text-sm ${
                isActive('/blog') ? 'text-[#5A5E27]' : ''
              }`}
            >
              03 · Editorial Journal
            </Link>
            <a
              href="#academy"
              onClick={handleAcademyClick}
              className="py-2.5 border-b border-[#EFEFC9]/10 font-bold uppercase tracking-wider text-sm flex items-center justify-between"
            >
              <span>04 · 8ARCH Academy</span>
              <ArrowUpRight className="w-4 h-4 text-[#5A5E27]" />
            </a>
            <Link to="/contact" className="arch-btn olive mt-2 w-full">
              Commission 8ARCH
            </Link>
          </nav>
        )}
      </header>

      {/* ── Main Content ── */}
      <main id="top" className="flex-1">
        {children}
      </main>

      {/* ── Monumental Architectural Footer ── */}
      <footer className="bg-[#1E1110] text-[#EFEFC9] pt-20 pb-10 px-[clamp(18px,4vw,54px)] border-t border-[#EFEFC9]/12 relative overflow-hidden">
        {/* Top Dual Bento Cards */}
        <div className="max-w-[1440px] mx-auto mb-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-8 md:p-10 rounded-2xl border border-[#EFEFC9]/15 bg-[#2F1B1A]/70 flex flex-col justify-between">
            <div>
              <span className="arch-tag light">The 8ARCH Dispatch</span>
              <h4 className="font-display text-2xl md:text-3xl font-extrabold text-[#EFEFC9] mt-4 mb-2">
                Cultural intelligence, spatial narratives, and brand dossiers.
              </h4>
              <p className="text-[#EFEFC9]/65 text-sm max-w-[520px] mb-6">
                Bi-weekly monographs on luxury positioning, reputation architecture, and creative direction—delivered directly from our Lagos &amp; European desks.
              </p>
            </div>

            {newsletterSubscribed ? (
              <div className="py-3 px-5 rounded-xl bg-[#5A5E27]/30 border border-[#5A5E27] text-[#EFEFC9] text-sm font-semibold">
                ✓ Welcome to The 8ARCH Dispatch. Your first monograph arrives shortly.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 w-full max-w-[560px]"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  type="email"
                  id="newsletter-email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your executive email..."
                  required
                  className="flex-1 min-h-[48px] px-5 rounded-full border border-[#EFEFC9]/20 bg-[#1E1110]/80 text-[#EFEFC9] placeholder:text-[#EFEFC9]/45 text-sm focus:outline-2 focus:outline-[#5A5E27]"
                />
                <button type="submit" className="arch-btn olive">
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div
            className="lg:col-span-5 p-8 md:p-10 rounded-2xl border border-[#640017] flex flex-col justify-between relative overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, rgba(100, 0, 23, 0.85) 0%, rgba(47, 27, 26, 0.95) 100%)',
            }}
          >
            <div className="relative z-10">
              <span className="arch-tag light">Creator &amp; Talent Syndicate</span>
              <h4 className="font-display text-2xl md:text-3xl font-extrabold text-[#EFEFC9] mt-4 mb-3">
                Join the 8ARCH Global Roster.
              </h4>
              <p className="text-[#EFEFC9]/80 text-sm mb-6">
                We represent multidisciplinary directors, cultural icons, and tastemakers shaping global brand expression.
              </p>
            </div>
            <div className="relative z-10">
              <button
                type="button"
                onClick={() => setAcademyModalOpen(true)}
                className="arch-btn cream"
              >
                Submit Portfolio <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer 4-Column Directory */}
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#EFEFC9]/12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="8ARCH Home">
              <BrandLogo variant="footer" />
            </Link>
            <p className="max-w-[360px] mt-5 text-[#EFEFC9]/65 text-sm leading-relaxed">
              8ARCH is an independent cultural architecture, public relations, and talent representation house engineering worldwide brand expression for icons and institutions.
            </p>
            {/* Signature Palette Swatch Bar */}
            <div className="mt-6 inline-flex items-center gap-2.5 p-2 pr-4 rounded-full bg-[#2F1B1A] border border-[#EFEFC9]/12">
              <span className="w-5 h-5 rounded-full bg-[#5A5E27]" title="#5A5E27 Olive" />
              <span className="w-5 h-5 rounded-full bg-[#640017]" title="#640017 Burgundy" />
              <span className="w-5 h-5 rounded-full bg-[#2F1B1A] border border-[#EFEFC9]/30" title="#2F1B1A Espresso" />
              <span className="w-5 h-5 rounded-full bg-[#EFEFC9]" title="#EFEFC9 Cream" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#EFEFC9]/65 font-bold ml-1">
                5A5E27 · 640017 · 2F1B1A · EFEFC9
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="m-0 mb-4 text-[#5A5E27] text-xs uppercase tracking-[0.18em] font-extrabold">
              01 / Disciplines
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#EFEFC9]/70">
              <Link to="/services" className="hover:text-[#EFEFC9] transition">
                Cultural Curation &amp; Creators
              </Link>
              <Link to="/services" className="hover:text-[#EFEFC9] transition">
                Global Public Relations
              </Link>
              <Link to="/services" className="hover:text-[#EFEFC9] transition">
                Brand &amp; Visual Architecture
              </Link>
              <Link to="/services" className="hover:text-[#EFEFC9] transition">
                Talent &amp; Executive Representation
              </Link>
              <Link to="/services" className="hover:text-[#EFEFC9] transition">
                Experiential Galas &amp; Pavilions
              </Link>
              <Link to="/services" className="hover:text-[#EFEFC9] transition">
                Omnichannel Growth Systems
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="m-0 mb-4 text-[#5A5E27] text-xs uppercase tracking-[0.18em] font-extrabold">
              02 / Navigation
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#EFEFC9]/70">
              <Link to="/about" className="hover:text-[#EFEFC9] transition">
                The House of 8ARCH
              </Link>
              <Link to="/services#work" className="hover:text-[#EFEFC9] transition">
                Selected Archive
              </Link>
              <Link to="/blog" className="hover:text-[#EFEFC9] transition">
                Editorial Journal
              </Link>
              <a
                href="#academy"
                onClick={handleAcademyClick}
                className="hover:text-[#EFEFC9] transition"
              >
                8ARCH Academy
              </a>
              <Link to="/contact" className="hover:text-[#EFEFC9] transition">
                Commission a Brief
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="m-0 mb-4 text-[#5A5E27] text-xs uppercase tracking-[0.18em] font-extrabold">
              03 / Global Desks
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#EFEFC9]/70">
              <a
                href="mailto:concierge@8arch.studio"
                className="text-[#EFEFC9] font-semibold hover:text-[#5A5E27] transition"
              >
                concierge@8arch.studio
              </a>
              <a href="tel:+2348051652305" className="hover:text-[#EFEFC9] transition">
                +234 805 165 2305
              </a>
              <p className="m-0 mt-1 text-[#EFEFC9]/55 text-xs leading-relaxed">
                <strong>Lagos Flagship:</strong> Plot 20a Hunponu-Wusu Road, Lekki Phase 1, Lagos
                <br />
                <strong>European Desk:</strong> Milan · London · Paris
              </p>
            </div>
          </div>
        </div>

        {/* Monumental Watermark Wordmark */}
        <div className="max-w-[1440px] mx-auto pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-display text-[clamp(36px,7vw,96px)] font-extrabold leading-none tracking-tighter text-[#EFEFC9]/[0.07] select-none">
            8ARCH WORLDWIDE
          </div>
          <div className="flex flex-col md:items-end text-xs text-[#EFEFC9]/45 gap-1">
            <span>&copy; 2026 8ARCH — Worldwide Brand Expression. All Rights Reserved.</span>
            <span>Designed with Chromatic Architecture (#5A5E27 · #640017 · #2F1B1A · #EFEFC9)</span>
          </div>
        </div>
      </footer>

      {/* ── 8ARCH Academy & Syndicate Modal ── */}
      {academyModalOpen && (
        <div
          className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAcademyModalOpen(false);
          }}
        >
          <div className="bg-[#2F1B1A] text-[#EFEFC9] border border-[#EFEFC9]/20 rounded-2xl p-8 md:p-10 max-w-[460px] w-full text-center shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-[#640017] text-[#EFEFC9] flex items-center justify-center mx-auto mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <span className="arch-tag light">External Portal</span>
            <h3 className="font-display mt-4 mb-2.5 text-2xl font-extrabold text-[#EFEFC9]">
              8ARCH Academy &amp; Talent Syndicate
            </h3>
            <p className="m-0 mb-7 text-[#EFEFC9]/75 text-sm leading-relaxed">
              Our fellowship and creator accreditation portal trains the next 10,000 cultural architects and talent managers across Africa and the diaspora.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                onClick={() => setAcademyModalOpen(false)}
                className="arch-btn outline-light"
              >
                Return to 8ARCH
              </button>
              <Link
                to="/blog-tgm-academy-first-cohort"
                onClick={() => setAcademyModalOpen(false)}
                className="arch-btn olive"
              >
                Read Cohort Dossier
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
