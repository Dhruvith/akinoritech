import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BRAND,
  CAPABILITY_ROWS,
  HOME_CONTENT,
  INDUSTRIES,
  OPEN_ROLES,
  TRANSFORMATION_SERVICES,
} from '@/data/siteData';
import { EASE_OUT, Reveal } from '@/components/MotionPrimitives';
import { PageMeta } from '@/components/PageMeta';
import { CapabilitiesDataTable, type CapabilityRow } from '@/components/uilab/DataTable';
import { SlidingTabs } from '@/components/uilab/SlidingTabs';
import { MagneticButton } from '@/components/uilab/MagneticButton';
import { DirectionalRouterLink } from '@/components/uilab/DirectionalUnderline';

import heroArchitecture from '@/assets/hero-architecture.jpg';
import aboutCollaboration from '@/assets/about-collaboration.jpg';
import serviceRestructuring from '@/assets/service-restructuring.jpg';
import serviceAi from '@/assets/service-ai-robotics.jpg';
import serviceModernization from '@/assets/service-modernization.jpg';
import industryAutomotive from '@/assets/industry-automotive.jpg';
import industryManufacturing from '@/assets/industry-manufacturing.jpg';
import industryMedical from '@/assets/industry-medical.jpg';
import industryHightech from '@/assets/industry-hightech.jpg';
import industryTelecom from '@/assets/industry-telecom.jpg';

const INDUSTRY_IMAGES = {
  automotive: industryAutomotive,
  manufacturing: industryManufacturing,
  medical: industryMedical,
  hightech: industryHightech,
  telecom: industryTelecom,
};

const PRACTICE_IMAGES = {
  restructuring: serviceRestructuring,
  ai: serviceAi,
  modernization: serviceModernization,
};

export function HomePage() {
  const navigate = useNavigate();
  const [trackFilter, setTrackFilter] = useState<'all' | 'core' | 'practice'>('all');
  const [activeIndustry, setActiveIndustry] = useState<string>(INDUSTRIES[0].id);
  const featuredRole = OPEN_ROLES[0];

  const filteredRows = CAPABILITY_ROWS.filter((row) => {
    if (trackFilter === 'core') return row.track === 'Core Solution';
    if (trackFilter === 'practice') return row.track === 'Transformation Practice';
    return true;
  });

  function handleInquireSelected(selected: CapabilityRow[]) {
    const names = selected.map((r) => r.name).join(', ');
    navigate(`/contact?services=${encodeURIComponent(names)}`);
  }

  function handleViewDetails(row: CapabilityRow) {
    navigate(`/services#${row.anchor}`);
  }

  const industryTabs = INDUSTRIES.map((ind) => ({
    id: ind.id,
    label: ind.name === 'Telecommunications & Networking' ? 'Telecom & Networking' : ind.name,
    content: (
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-muted">
          <img
            src={INDUSTRY_IMAGES[ind.imageKey]}
            alt={`${ind.name} engineering and modernization`}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Industry {ind.index} / 05
          </span>
          <h3 className="font-display text-3xl sm:text-[2.1rem] font-semibold tracking-[-0.025em] text-foreground leading-tight">
            {ind.name}
          </h3>
          <p className="text-[16px] leading-[1.7] text-muted-foreground">
            {ind.description}
          </p>
          <ul className="divide-y divide-border border-y border-border">
            {ind.focus.map((item, idx) => (
              <li
                key={item}
                className="flex items-center justify-between py-3.5 text-[14.5px] font-medium text-foreground"
              >
                <span>{item}</span>
                <span className="font-mono-tech text-[11px] text-muted-foreground">
                  0{idx + 1}
                </span>
              </li>
            ))}
          </ul>
          <DirectionalRouterLink
            to="/contact"
            rest
            className="text-[14px] font-semibold text-foreground py-0.5"
          >
            Discuss {ind.name} solutions
          </DirectionalRouterLink>
        </div>
      </div>
    ),
  }));

  return (
    <>
      <PageMeta
        title="AKINORITECH — Empowering Innovation. Accelerating Transformation."
        description={HOME_CONTENT.heroIntro}
      />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#061224] text-white overflow-hidden pt-24 pb-8">
        <motion.div
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <img
            src={heroArchitecture}
            alt="Minimalist architectural glass tower rising into a deep navy twilight sky"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061224]/92 via-[#061224]/72 to-[#061224]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061224] via-transparent to-[#061224]/40" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 my-auto py-8 lg:py-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#b9d9f6] mb-5"
          >
            {BRAND.pillarsLine}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.06, ease: EASE_OUT }}
            className="font-display text-4xl sm:text-5xl lg:text-[4.15rem] font-semibold leading-[1.04] tracking-[-0.036em] max-w-4xl text-white"
          >
            Empowering Innovation. Accelerating Transformation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: EASE_OUT }}
            className="mt-5 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.65] text-[#cddae9] font-normal"
          >
            {HOME_CONTENT.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              type="button"
              onClick={() => navigate('/services')}
              className="bg-white text-[#061224] hover:bg-[#dcebfb]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <Link
              to="/contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Let’s Connect</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Clean editorial bottom rail */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="border-t border-white/14 pt-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-[13px]">
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-white/45 mb-1">
                Location
              </p>
              <p className="text-white/90 font-medium">Sanford, Florida, USA</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-white/45 mb-1">
                Practice
              </p>
              <p className="text-white/90 font-medium">IT Consulting & Professional Services</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-white/45 mb-1">
                Capabilities
              </p>
              <p className="text-white/90 font-medium">Cloud, AI, Data, PLM & Automation</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-white/45 mb-1">
                Industries
              </p>
              <p className="text-white/90 font-medium">5 Core Enterprise Sectors</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── EDITORIAL STORY + PARTNER ───────────────────────── */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="border-b border-border pb-16 lg:pb-20 grid lg:grid-cols-12 gap-8 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-display text-[28px] sm:text-3xl font-semibold tracking-[-0.025em] leading-[1.15] text-foreground">
                We help businesses reimagine what’s possible.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-[17px] leading-[1.75] text-foreground/90">
                {HOME_CONTENT.heroSecondary}
              </p>
              <p className="font-medium text-foreground">
                {HOME_CONTENT.heroStatement}
              </p>
            </div>
          </Reveal>

          <div className="pt-16 lg:pt-24 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
                {HOME_CONTENT.partnerTitle}
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.75] text-muted-foreground">
                {HOME_CONTENT.partnerParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <DirectionalRouterLink
                  to="/about"
                  rest
                  className="text-[14.5px] font-semibold text-foreground py-0.5"
                >
                  Read our story
                </DirectionalRouterLink>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <figure className="space-y-3">
                <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                  <img
                    src={aboutCollaboration}
                    alt="Akinori Technologies consultants collaborating around a conference table"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between text-[12.5px] text-muted-foreground">
                  <span>U.S.-based IT consulting and professional services</span>
                  <span className="font-mono-tech">Sanford, FL · 32771</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── XEVRION UI-LAB DATA TABLE ───────────────────────── */}
      <section className="relative bg-[#f4f6f9] py-24 lg:py-32 border-y border-border">
        <div className="paper-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
                {HOME_CONTENT.solutionsHeading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-muted-foreground">
                {HOME_CONTENT.solutionsSubheading} Select any combination below to copy a brief or
                send a tailored inquiry.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter capabilities by track"
              className="inline-flex shrink-0 rounded-full bg-white p-1 border border-border self-start lg:self-auto"
            >
              {[
                { id: 'all' as const, label: 'All (9)' },
                { id: 'core' as const, label: 'Core (6)' },
                { id: 'practice' as const, label: 'Practices (3)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTrackFilter(opt.id)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                    trackFilter === opt.id
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <CapabilitiesDataTable
              rows={filteredRows}
              onInquireSelected={handleInquireSelected}
              onViewDetails={handleViewDetails}
            />
            <p className="mt-4 text-[12.5px] text-muted-foreground flex flex-wrap items-center justify-between gap-2">
              <span>Click any column header to sort ascending, descending, or reset.</span>
              <span>Select rows to open bulk actions · Press Esc to clear.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── SLIDING TABS: FOCUS INDUSTRIES ───────────────────────── */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
              {HOME_CONTENT.industriesHeading}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-muted-foreground">
              {HOME_CONTENT.industriesSubheading}
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <SlidingTabs
              label="Focus industries"
              tabs={industryTabs}
              value={activeIndustry}
              onChange={setActiveIndustry}
            />
          </Reveal>

          <p className="mt-10 pt-6 border-t border-border text-[14.5px] text-muted-foreground">
            {HOME_CONTENT.industriesClosing}
          </p>
        </div>
      </section>

      {/* ───────────────────────── TRANSFORMATION PRACTICES ───────────────────────── */}
      <section className="bg-[#f4f6f9] py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] text-foreground">
                Digital transformation practices
              </h2>
              <p className="mt-3 text-[15.5px] text-muted-foreground">
                Strategic and tactical consulting services, professional development and executive
                coaching.
              </p>
            </div>
            <DirectionalRouterLink
              to="/services"
              rest
              className="text-[14px] font-semibold text-foreground py-0.5 self-start md:self-auto"
            >
              View all services
            </DirectionalRouterLink>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TRANSFORMATION_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <Link to={`/services#${service.id}`} className="group block h-full">
                  <div className="overflow-hidden rounded-xl border border-border bg-white mb-5">
                    <img
                      src={PRACTICE_IMAGES[service.imageKey]}
                      alt={service.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent-cobalt transition-colors">
                      {service.title}
                    </h3>
                    <span className="font-mono-tech text-[11px] text-muted-foreground shrink-0">
                      {service.index}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-[1.7] text-muted-foreground line-clamp-3">
                    {service.description}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CAREERS STRIP ───────────────────────── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="rounded-2xl border border-border bg-[#fafbfd] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-3">
                  Open Role · Careers
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                  {featuredRole.title} — {featuredRole.subtitle}
                </h2>
                <p className="mt-2.5 text-[15px] text-muted-foreground font-mono-tech">
                  {featuredRole.location} · {featuredRole.experience} · {featuredRole.compensation}
                </p>
              </div>
              <Link
                to="/careers"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-[14px] font-semibold text-background transition-colors hover:bg-accent-cobalt shrink-0"
              >
                <span>View Position</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
