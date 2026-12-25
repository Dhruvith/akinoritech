import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  BRAND,
  CAPABILITY_ROWS,
  CORE_SOLUTIONS,
  HOME_CONTENT,
  INDUSTRIES,
  MANIFESTO_SENTENCES,
  MARQUEE_ITEMS,
  OPEN_ROLES,
  PROCESS_STEPS,
  TRANSFORMATION_SERVICES,
} from '@/data/siteData';
import { Reveal } from '@/components/MotionPrimitives';
import { PageMeta } from '@/components/PageMeta';
import { VantaBackdrop } from '@/components/VantaBackdrop';
import { WordRotator } from '@/components/uilab/WordRotator';
import { MagneticButton } from '@/components/uilab/MagneticButton';
import { SpotlightGrid } from '@/components/uilab/SpotlightGrid';
import { SlidingTabs } from '@/components/uilab/SlidingTabs';
import { Accordion } from '@/components/uilab/Accordion';
import { StickyStack } from '@/components/uilab/StickyStack';
import { Marquee } from '@/components/uilab/Marquee';
import { FocusParagraph } from '@/components/uilab/FocusParagraph';
import { HoverPreviewRow } from '@/components/uilab/HoverPreviewRow';
import { Sheet } from '@/components/uilab/Sheet';
import { DirectionalRouterLink } from '@/components/uilab/DirectionalUnderline';
import { type CapabilityRow } from '@/components/uilab/DataTable';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

import heroArchitecture from '@/assets/hero-architecture.webp';
import aboutCollaboration from '@/assets/about-collaboration.webp';
import serviceRestructuring from '@/assets/service-restructuring.webp';
import serviceAi from '@/assets/service-ai-robotics.webp';
import serviceModernization from '@/assets/service-modernization.webp';
import industryAutomotive from '@/assets/industry-automotive.webp';
import industryManufacturing from '@/assets/industry-manufacturing.webp';
import industryMedical from '@/assets/industry-medical.webp';
import industryHightech from '@/assets/industry-hightech.webp';
import industryTelecom from '@/assets/industry-telecom.webp';

gsap.registerPlugin(ScrollTrigger);

const SOLUTION_ICONS = {
  compass: Compass,
  sparkles: Sparkles,
  layers: Layers,
  cpu: Cpu,
  gitBranch: GitBranch,
  users: Users,
};

const INDUSTRY_IMAGES = {
  automotive: { src: industryAutomotive, w: 1200, h: 800 },
  manufacturing: { src: industryManufacturing, w: 1200, h: 800 },
  medical: { src: industryMedical, w: 1200, h: 900 },
  hightech: { src: industryHightech, w: 1200, h: 800 },
  telecom: { src: industryTelecom, w: 1200, h: 900 },
};

const PRACTICE_IMAGES = {
  restructuring: serviceRestructuring,
  ai: serviceAi,
  modernization: serviceModernization,
};

export function HomePage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeIndustry, setActiveIndustry] = useState<string>(INDUSTRIES[0].id);
  const [activeCapability, setActiveCapability] = useState<CapabilityRow | null>(null);
  const featuredRole = OPEN_ROLES[0];

  // Mild GSAP parallax on hero background image + calm reveal choreography.
  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.to('[data-hero-media]', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-hero-section]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.from('[data-hero-copy]', {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  const spotlightFeatures = CORE_SOLUTIONS.map((sol) => {
    const Icon = SOLUTION_ICONS[sol.icon];
    const row = CAPABILITY_ROWS.find((r) => r.id === sol.id);
    return {
      id: sol.id,
      index: sol.index,
      title: sol.title,
      description: sol.description,
      tag: sol.capabilities[0],
      icon: <Icon className="size-5" aria-hidden="true" />,
      onAction: row ? () => setActiveCapability(row) : undefined,
    };
  });

  const industryTabs = INDUSTRIES.map((ind) => {
    const img = INDUSTRY_IMAGES[ind.imageKey];
    return {
      id: ind.id,
      label: ind.name === 'Telecommunications & Networking' ? 'Telecom' : ind.name,
      content: (
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src={img.src}
              alt={`${ind.name} engineering and modernization`}
              width={img.w}
              height={img.h}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Industry {ind.index} / 05
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground leading-tight">
              {ind.name}
            </h3>
            <p className="text-[16px] leading-[1.7] text-muted-foreground">{ind.description}</p>
            <ul className="divide-y divide-border border-y border-border">
              {ind.focus.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-3.5 text-[14.5px] font-medium text-foreground"
                >
                  <span>{item}</span>
                  <span className="font-mono-tech text-[11px] text-muted-foreground tabular-nums">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
            <DirectionalRouterLink
              to={`/contact?services=${encodeURIComponent(ind.name)}`}
              rest
              className="text-[14px] font-semibold text-foreground py-0.5"
            >
              Discuss {ind.name}
            </DirectionalRouterLink>
          </div>
        </div>
      ),
    };
  });

  return (
    <div ref={pageRef}>
      <PageMeta
        title="AKINORITECH — Empowering Innovation. Accelerating Transformation."
        description={HOME_CONTENT.heroIntro}
      />

      {/* ───────────────────────── HERO (WORD-ROTATOR + ONE MAGNETIC-BUTTON + MILD VANTA) ───────────────────────── */}
      <section
        data-hero-section
        className="relative min-h-[100svh] flex flex-col justify-between bg-[#061224] text-white overflow-hidden pt-24 pb-8"
      >
        <div data-hero-media className="absolute inset-0 -top-6 -bottom-6">
          <img
            src={heroArchitecture}
            alt="Architectural glass office towers looking upward"
            width={1600}
            height={1067}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <VantaBackdrop mode="net" className="opacity-45 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061224]/92 via-[#061224]/76 to-[#061224]/48" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061224] via-transparent to-[#061224]/50" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 my-auto py-8 lg:py-12">
          <p
            data-hero-copy
            className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6] mb-5"
          >
            {BRAND.pillarsLine}
          </p>

          <h1
            data-hero-copy
            className="font-display text-[2.25rem] sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-[-0.036em] max-w-4xl text-white"
          >
            Empowering{' '}
            <WordRotator
              words={['Innovation.', 'Growth.', 'Resilience.', 'Efficiency.']}
              className="text-[#93c5fd]"
            />
            <span className="block mt-1">Accelerating Transformation.</span>
          </h1>

          <p
            data-hero-copy
            className="mt-6 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.68] text-[#d3dfed]"
          >
            {HOME_CONTENT.heroIntro}
          </p>

          <div data-hero-copy className="mt-9 flex flex-wrap items-center gap-6">
            <MagneticButton
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-white text-[#061224] hover:bg-[#dcebfb]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <DirectionalRouterLink
              to="/services"
              rest
              className="text-[14.5px] font-medium text-white/90 hover:text-white py-1"
            >
              Explore our services
            </DirectionalRouterLink>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="border-t border-white/15 pt-5 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 text-[13px]">
            <div>
              <p className="font-mono-tech text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-white/55 mb-1">
                Location
              </p>
              <p className="text-white font-medium">Sanford, Florida, USA</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-white/55 mb-1">
                Practice
              </p>
              <p className="text-white font-medium">IT Consulting &amp; Services</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-white/55 mb-1">
                Capabilities
              </p>
              <p className="text-white font-medium">Cloud, AI, Data &amp; PLM</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-white/55 mb-1">
                Industries
              </p>
              <p className="text-white font-medium">5 Focus Sectors</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── OPTICAL-LENS MARQUEE ───────────────────────── */}
      <section aria-label="Industries and platforms" className="bg-white border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 lg:px-10">
          <Marquee
            label="Focus industries and enterprise PLM platforms"
            items={MARQUEE_ITEMS}
            speed={38}
            className="font-display text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] text-foreground"
          />
        </div>
      </section>

      {/* ───────────────────────── FOCUS PARAGRAPH + PARTNER ───────────────────────── */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="border-b border-border pb-16 lg:pb-20 grid lg:grid-cols-12 gap-8 lg:gap-14">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="font-display text-[26px] sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                Our perspective
              </h2>
              <p className="text-[13px] text-muted-foreground">
                Hover or tab any sentence to focus.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FocusParagraph
                sentences={MANIFESTO_SENTENCES}
                className="font-display text-[19px] sm:text-[22px] lg:text-[25px] font-medium leading-[1.48] tracking-[-0.018em]"
              />
            </div>
          </Reveal>

          <div className="pt-16 lg:pt-24 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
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

            <Reveal delay={0.05} className="lg:col-span-7">
              <figure className="space-y-3">
                <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                  <img
                    src={aboutCollaboration}
                    alt="Consultants collaborating around laptops during a working session"
                    width={1600}
                    height={1067}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-muted-foreground">
                  <span>U.S.-based IT consulting and professional services</span>
                  <span className="font-mono-tech tabular-nums">Sanford, FL · 32771</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SERVICES: SPOTLIGHT-CARD GRID ───────────────────────── */}
      <section className="relative bg-[#f4f6f9] py-20 sm:py-24 lg:py-32 border-y border-border">
        <div className="paper-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-3">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
                {HOME_CONTENT.solutionsHeading}
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-[1.7] text-muted-foreground">
              {HOME_CONTENT.solutionsSubheading}
            </p>
          </Reveal>

          <SpotlightGrid features={spotlightFeatures} />
        </div>
      </section>

      {/* ───────────────────────── INDUSTRIES: SLIDING-TABS (DESKTOP) + ACCORDION (MOBILE) ───────────────────────── */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-3xl mb-12">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-3">
              Focus Industries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
              {HOME_CONTENT.industriesHeading}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-muted-foreground">
              {HOME_CONTENT.industriesSubheading}
            </p>
          </Reveal>

          {/* Desktop & tablet: SlidingTabs */}
          <div className="hidden md:block">
            <SlidingTabs
              label="Focus industries"
              tabs={industryTabs}
              value={activeIndustry}
              onChange={setActiveIndustry}
            />
          </div>

          {/* Mobile: Accordion */}
          <div className="md:hidden">
            <Accordion
              defaultOpen={[0]}
              items={INDUSTRIES.map((ind) => ({
                question: `${ind.index} — ${ind.name}`,
                answer: ind.description,
                items: ind.focus,
              }))}
            />
          </div>

          <p className="mt-10 pt-6 border-t border-border text-[14.5px] text-muted-foreground">
            {HOME_CONTENT.industriesClosing}
          </p>
        </div>
      </section>

      {/* ───────────────────────── PROCESS: STICKY-STACK ───────────────────────── */}
      <section className="bg-[#f4f6f9] py-20 sm:py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt">
              How We Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
              People, strategy, and solutions aligned around your goals.
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-muted-foreground">
              Scroll inside the stack or select a step indicator on the right to see how Akinori
              Technologies guides organizations from advisory through resilient execution.
            </p>
            <div className="pt-2">
              <DirectionalRouterLink
                to="/contact"
                rest
                className="text-[14.5px] font-semibold text-foreground py-0.5"
              >
                Discuss your roadmap
              </DirectionalRouterLink>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-7">
            <StickyStack
              items={PROCESS_STEPS}
              label="Consulting process"
              heading={
                <>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    Our Consulting Process
                  </h3>
                  <p className="text-[13px] text-muted-foreground">
                    Scroll to stack each phase.
                  </p>
                </>
              }
            />
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── HOVER-PREVIEW PRACTICES INDEX ───────────────────────── */}
      <section className="bg-white py-20 sm:py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] text-foreground">
                Digital transformation practices
              </h2>
              <p className="mt-3 text-[15.5px] text-muted-foreground">
                Strategic and tactical consulting services, professional development and executive
                coaching. Move across each row to preview.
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

          <div className="border-t border-border divide-y divide-border bg-white rounded-2xl border overflow-visible">
            {TRANSFORMATION_SERVICES.map((service) => (
              <HoverPreviewRow
                key={service.id}
                to={`/services#${service.id}`}
                title={service.title}
                meta={service.eyebrow}
                imageSrc={PRACTICE_IMAGES[service.imageKey]}
                imageAlt={service.title}
                className="group px-5 sm:px-9 py-7 sm:py-10 transition-colors hover:bg-[#f8fafd] first:rounded-t-2xl last:rounded-b-2xl"
              >
                <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-center">
                  <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono-tech text-xs text-accent-cobalt tabular-nums shrink-0">
                      {service.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] text-foreground group-hover:text-accent-cobalt transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        {service.eyebrow}
                      </p>
                    </div>
                  </div>
                  <p className="md:col-span-6 text-[14.5px] sm:text-[15px] leading-[1.68] text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="md:col-span-1 flex md:justify-end">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:bg-foreground group-hover:text-background group-hover:border-foreground">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </HoverPreviewRow>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CAREERS STRIP ───────────────────────── */}
      <section className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="rounded-2xl border border-border bg-white p-7 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-7 shadow-raised">
              <div className="max-w-2xl">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-3">
                  Open Role · Careers
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                  {featuredRole.title} — {featuredRole.subtitle}
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15px] text-muted-foreground font-mono-tech tabular-nums">
                  {featuredRole.location} · {featuredRole.experience} · {featuredRole.compensation}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={featuredRole.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 touch-manipulation items-center justify-center gap-2 rounded-full bg-foreground px-7 text-[14px] font-semibold text-background transition-colors hover:bg-accent-cobalt"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/careers"
                  className="inline-flex h-12 touch-manipulation items-center justify-center gap-2 rounded-full border border-border bg-white px-6 text-[14px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <span>Role Details</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capability Detail Sheet */}
      <Sheet
        open={activeCapability !== null}
        onOpenChange={(open) => {
          if (!open) setActiveCapability(null);
        }}
        label={activeCapability?.name ?? 'Capability details'}
      >
        {activeCapability && (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-1.5">
                  {activeCapability.index} · {activeCapability.track}
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground">
                  {activeCapability.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCapability(null)}
                aria-label="Close capability details"
                className="inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[15.5px] leading-[1.72] text-muted-foreground">
              {activeCapability.summary}
            </p>
            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-[#fafbfd] p-4 text-sm">
              <div>
                <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                  Primary Focus
                </dt>
                <dd className="font-medium text-foreground">{activeCapability.focus}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                  Business Outcome
                </dt>
                <dd className="font-medium text-foreground">{activeCapability.primaryOutcome}</dd>
              </div>
            </dl>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  const name = activeCapability.name;
                  setActiveCapability(null);
                  navigate(`/contact?services=${encodeURIComponent(name)}`);
                }}
                className="inline-flex h-12 flex-1 touch-manipulation items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:bg-accent-cobalt transition-colors cursor-pointer"
              >
                <span>Inquire about this</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const anchor = activeCapability.anchor;
                  setActiveCapability(null);
                  navigate(`/services#${anchor}`);
                }}
                className="inline-flex h-12 flex-1 touch-manipulation items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <span>View on Services</span>
              </button>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
}
