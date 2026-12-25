import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND } from '@/data/siteData';
import { BrandMark } from './BrandMark';
import { CopyEmail } from './uilab/CopyEmail';
import { DirectionalRouterLink } from './uilab/DirectionalUnderline';
import { BackToTop } from './uilab/BackToTop';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#061224] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top statement */}
        <div className="border-b border-white/10 py-16 md:py-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-10">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/55 mb-4">
              {BRAND.pillarsLine}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Let’s build a brighter tomorrow, together.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="group inline-flex h-12 touch-manipulation items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#061224] transition-colors hover:bg-[#dcebfb]"
            >
              Let’s Connect
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex h-12 touch-manipulation items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 py-14">
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <BrandMark variant="light" showSubtitle />
            </Link>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#a8bad1]">
              Akinori Technologies is a U.S.-based IT consulting and professional services
              company focused on helping organizations transform business challenges into
              opportunities through technology.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/55 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <DirectionalRouterLink
                    to={item.to}
                    className="py-1 text-[14.5px] text-[#d5e0ec] hover:text-white transition-colors"
                  >
                    {item.label}
                  </DirectionalRouterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/55 mb-5">
              Let’s Connect!
            </h3>
            <div className="space-y-3 text-[14.5px] text-[#d5e0ec]">
              <div className="flex items-start gap-2.5 pl-1">
                <MapPin className="h-4 w-4 text-white/55 shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors leading-relaxed"
                >
                  {BRAND.address}
                </a>
              </div>
              <div className="flex flex-col items-start gap-1">
                <CopyEmail
                  email={BRAND.phone}
                  href={BRAND.phoneHref}
                  copiedText="Phone copied"
                  tone="dark"
                />
                <CopyEmail
                  email={BRAND.email}
                  href={BRAND.emailHref}
                  copiedText="Copied"
                  tone="dark"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar with xevrion/ui-lab BackToTop progress ring */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/55">
          <p>{BRAND.copyright}</p>
          <div className="flex items-center gap-4">
            <span>Powered by {BRAND.shortName}</span>
            <BackToTop inline />
          </div>
        </div>
      </div>
    </footer>
  );
}
