import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Menu,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MorphingNav, type MorphNavSection } from './uilab/MorphingNav';
import { Sheet } from './uilab/Sheet';

const NAV_SECTIONS: MorphNavSection[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Who We Are',
    to: '/about',
    columns: 1,
    links: [
      {
        title: 'About Akinori',
        description: 'Our story, mission, and leadership approach',
        to: '/about',
        icon: <Users className="size-4" aria-hidden="true" />,
      },
      {
        title: 'Vision & Mission',
        description: 'Connecting people, strategy, and technology',
        to: '/about',
        icon: <Target className="size-4" aria-hidden="true" />,
      },
      {
        title: 'Core Values',
        description: 'Integrity, innovation, excellence, and agility',
        to: '/about',
        icon: <ShieldCheck className="size-4" aria-hidden="true" />,
      },
    ],
  },
  {
    label: 'What We Do',
    to: '/services',
    columns: 2,
    links: [
      {
        title: 'IT Consulting & Advisory',
        description: 'Strategy, architecture, and planning',
        to: '/services#it-consulting-advisory',
        icon: <Compass className="size-4" aria-hidden="true" />,
      },
      {
        title: 'Digital Transformation',
        description: 'Modernize processes and operations',
        to: '/services#digital-transformation',
        icon: <Sparkles className="size-4" aria-hidden="true" />,
      },
      {
        title: 'Enterprise Applications',
        description: 'Implementation and optimization',
        to: '/services#enterprise-applications',
        icon: <Layers className="size-4" aria-hidden="true" />,
      },
      {
        title: 'PLM Consulting',
        description: 'Product lifecycle optimization',
        to: '/services#plm',
        icon: <Cpu className="size-4" aria-hidden="true" />,
      },
      {
        title: 'Systems Integration',
        description: 'Connect platforms and data exchange',
        to: '/services#systems-integration',
        icon: <GitBranch className="size-4" aria-hidden="true" />,
      },
      {
        title: 'AI & Robotics',
        description: 'Intelligent automation at scale',
        to: '/services#ai-robotics',
        icon: <RefreshCw className="size-4" aria-hidden="true" />,
      },
    ],
  },
  { label: 'Careers', to: '/careers' },
];

const MOBILE_LINKS = [
  { label: 'Home', to: '/', idx: '01' },
  { label: 'Who We Are', to: '/about', idx: '02' },
  { label: 'What We Do', to: '/services', idx: '03' },
  { label: 'Careers', to: '/careers', idx: '04' },
];

export function Navbar({ darkHero = false }: { darkHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const useLightText = darkHero && !scrolled;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-border py-3'
            : darkHero
              ? 'bg-transparent border-b border-white/10 py-4'
              : 'bg-white/95 border-b border-border py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 gap-4">
          <Link
            to="/"
            aria-label="Akinori Technologies Home"
            className="shrink-0 rounded-md transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-cobalt"
          >
            <BrandMark variant={useLightText ? 'light' : 'dark'} showSubtitle />
          </Link>

          {/* Desktop: xevrion/ui-lab morphing-nav */}
          <MorphingNav
            sections={NAV_SECTIONS}
            activePath={location.pathname}
            tone={useLightText ? 'dark' : 'light'}
            className="hidden lg:flex"
          />

          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className={`group inline-flex h-11 touch-manipulation items-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-colors duration-200 ${
                useLightText
                  ? 'bg-white text-[#061224] hover:bg-[#e8f2fc]'
                  : 'bg-foreground text-background hover:bg-accent-cobalt'
              }`}
            >
              <span>Let’s Connect</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile & Tablet trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border transition-colors cursor-pointer ${
              useLightText
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-border text-foreground hover:bg-muted'
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile: xevrion/ui-lab flick-to-dismiss Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen} label="Navigation menu">
        <div className="flex items-center justify-between mb-4">
          <BrandMark variant="dark" showSubtitle />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-border text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="divide-y divide-border border-y border-border">
          {MOBILE_LINKS.map((link) => {
            const active =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[56px] items-center justify-between py-3 px-1 group"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-muted-foreground tabular-nums">
                    {link.idx}
                  </span>
                  <span
                    className={`font-display text-xl font-semibold tracking-tight ${
                      active ? 'text-accent-cobalt' : 'text-foreground'
                    }`}
                  >
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 space-y-3">
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="flex h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:bg-accent-cobalt transition-colors"
          >
            Let’s Connect
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="text-center font-mono-tech text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Sanford, FL · hr@akinoritech.com
          </p>
        </div>
      </Sheet>
    </>
  );
}
