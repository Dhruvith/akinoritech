import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/siteData';
import { BrandMark } from './BrandMark';
import { DirectionalRouterLink } from './uilab/DirectionalUnderline';

interface NavbarProps {
  darkHero?: boolean;
}

export function Navbar({ darkHero = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useLightText = mobileOpen || (darkHero && !scrolled);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          mobileOpen
            ? 'bg-[#061224] border-b border-white/10 py-4'
            : scrolled
              ? 'bg-white/95 backdrop-blur-md border-b border-border py-3'
              : darkHero
                ? 'bg-transparent border-b border-white/10 py-4 sm:py-5'
                : 'bg-white/95 border-b border-border py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            to="/"
            aria-label="Akinori Technologies Home"
            className="rounded-md transition-opacity hover:opacity-85"
          >
            <BrandMark variant={useLightText ? 'light' : 'dark'} showSubtitle />
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <DirectionalRouterLink
                  key={link.to}
                  to={link.to}
                  className={`py-1 text-[14px] font-medium transition-colors duration-200 ${
                    useLightText
                      ? isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden
                        className={`h-1 w-1 rounded-full ${
                          useLightText ? 'bg-[#7dd3fc]' : 'bg-accent-cobalt'
                        }`}
                      />
                    )}
                  </span>
                </DirectionalRouterLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors duration-200 ${
                useLightText
                  ? 'bg-white text-[#061224] hover:bg-[#e8f2fc]'
                  : 'bg-foreground text-background hover:bg-accent-cobalt'
              }`}
            >
              <span>Let’s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border transition-colors ${
              useLightText
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-border text-foreground hover:bg-muted'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            style={{ backgroundColor: '#061224' }}
            className="fixed inset-0 z-[45] bg-[#061224] text-white pt-28 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between overflow-y-auto overscroll-contain md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {NAV_LINKS.map((link, idx) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center justify-between py-5 group"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-white/45">0{idx + 1}</span>
                    <span className="font-display text-2xl font-semibold tracking-tight group-hover:text-[#7dd3fc] transition-colors">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/35 group-hover:text-white transition-colors" />
                </Link>
              ))}
            </nav>

            <div className="space-y-4">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#061224] hover:bg-[#e8f2fc] transition-colors"
              >
                Let’s Connect
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45">
                Sanford, Florida · hr@akinoritech.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
