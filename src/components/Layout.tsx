import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Logo } from './Logo';
import { CookieOrb } from './CookieOrb';
import { BRAND, COOKIES, NAV_LINKS } from '../data/cyruneData';

interface LayoutProps {
  children: React.ReactNode;
  onLogoClick?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onLogoClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101B36]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#101B36] focus:text-white focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Sticky Header (White) */}
      <header className="sticky top-0 z-40 border-b border-[#101B36]/10 bg-white/95 backdrop-blur-md">
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="cookie-spectrum-bar absolute top-0 left-0 right-0 h-[2px] origin-left"
            style={{ scaleX }}
          />
        )}
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-18 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => onLogoClick?.()}
            aria-label="Cyrune home"
            className="py-1.5 transition-transform hover:scale-[1.03]"
          >
            <Logo variant="light" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? 'text-[#101B36] font-semibold' : 'text-[#4A556D] hover:text-[#101B36]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center">
            <Link
              to="/book-demo"
              className="inline-flex items-center gap-2 rounded-full bg-[#101B36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A2A52] transition-colors shadow-sm"
            >
              Book a demo
              <ArrowRight className="w-4 h-4 text-[#E9CF9F]" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2.5">
            <Link
              to="/book-demo"
              className="inline-flex items-center rounded-full bg-[#101B36] px-3.5 py-2 text-xs font-semibold text-white"
            >
              Book a demo
            </Link>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg border border-[#101B36]/15 text-[#101B36] hover:bg-[#101B36]/5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#101B36]/10 bg-white px-5 py-5 space-y-2"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#101B36]/8 text-[#101B36] font-semibold'
                      : 'text-[#4A556D] hover:bg-[#101B36]/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Link
                to="/book-demo"
                className="flex items-center justify-center gap-2 w-full rounded-full bg-[#101B36] px-5 py-3 text-sm font-semibold text-white"
              >
                Book a demo
                <ArrowRight className="w-4 h-4 text-[#E9CF9F]" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content with smooth page transition */}
      <main id="main-content" className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Sticky rolling Cookie bar: sticks to bottom while scrolling and docks right onto the footer */}
      <div className="sticky bottom-0 z-30 overflow-hidden border-t border-b border-[#101B36]/12 bg-white/95 backdrop-blur-md py-2.5 select-none shadow-[0_-8px_24px_-16px_rgba(16,27,54,0.16)]">
        <div className="animate-marquee items-center gap-8 text-xs font-medium text-[#101B36]">
          {[...COOKIES, ...COOKIES, ...COOKIES, ...COOKIES].map((c, idx) => (
            <Link
              key={`${c.id}-${idx}`}
              to={`/cookies#${c.id}`}
              className="inline-flex items-center gap-2 whitespace-nowrap px-3 hover:opacity-80 transition-opacity"
            >
              <CookieOrb color={c.color} size="xs" pulse={false} />
              <strong className="text-[#101B36]">{c.name}</strong>
              <span className="text-[#4A556D]">· {c.job}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Consistent Footer across all pages (White) */}
      <footer className="bg-white text-[#101B36]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            <div className="md:col-span-5 space-y-3">
              <Link to="/" aria-label="Cyrune home">
                <Logo variant="light" size="sm" />
              </Link>
              <p className="text-sm text-[#4A556D] leading-relaxed max-w-sm">
                Five AI assistants that reply in a minute, book appointments, and keep you in control from your phone.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#101B36]">
                Navigation
              </p>
              <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#4A556D]">
                <Link to="/" className="hover:text-[#101B36] transition-colors">
                  Home
                </Link>
                {NAV_LINKS.map((link) => (
                  <Link key={link.to} to={link.to} className="hover:text-[#101B36] transition-colors">
                    {link.label}
                  </Link>
                ))}
                <Link to="/book-demo" className="hover:text-[#101B36] text-[#101B36] font-semibold transition-colors">
                  Book a demo
                </Link>
              </nav>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#101B36]">
                Contact
              </p>
              <div className="space-y-2">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="block text-[#4A556D] hover:text-[#101B36] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="block text-[#101B36] hover:underline transition-colors font-semibold"
                >
                  {BRAND.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#101B36]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A556D]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>
                © {Math.max(2026, new Date().getFullYear())} {BRAND.legalName}. All rights reserved.
              </span>
              <span aria-hidden="true">·</span>
              <Link to="/privacy" className="hover:text-[#101B36] transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/terms" className="hover:text-[#101B36] transition-colors">
                Terms of Service
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/book-demo" className="hover:text-[#101B36] transition-colors">
                Contact
              </Link>
            </div>
            <p className="text-[#4A556D]/80">Replies in about a minute. Owner always in control.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
