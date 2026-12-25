import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  CAPABILITY_ROWS,
  CORE_SOLUTIONS,
  PROCESS_STEPS,
  SERVICES_CONTENT,
  TRANSFORMATION_SERVICES,
} from '@/data/siteData';
import { Reveal } from '@/components/MotionPrimitives';
import { PageMeta } from '@/components/PageMeta';
import { VantaBackdrop } from '@/components/VantaBackdrop';
import { SpotlightGrid } from '@/components/uilab/SpotlightGrid';
import { StickyStack } from '@/components/uilab/StickyStack';
import { CapabilitiesDataTable, type CapabilityRow } from '@/components/uilab/DataTable';
import { DirectionalRouterLink } from '@/components/uilab/DirectionalUnderline';
import { Sheet } from '@/components/uilab/Sheet';

import serviceRestructuring from '@/assets/service-restructuring.webp';
import serviceAi from '@/assets/service-ai-robotics.webp';
import serviceModernization from '@/assets/service-modernization.webp';

const PRACTICE_IMAGES = {
  restructuring: { src: serviceRestructuring, w: 1200, h: 801 },
  ai: { src: serviceAi, w: 1200, h: 900 },
  modernization: { src: serviceModernization, w: 1200, h: 673 },
};

const SOLUTION_ICONS = {
  compass: Compass,
  sparkles: Sparkles,
  layers: Layers,
  cpu: Cpu,
  gitBranch: GitBranch,
  users: Users,
};

export function ServicesPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [activeCapability, setActiveCapability] = useState<CapabilityRow | null>(null);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 140);
    }
  }, [hash]);

  function handleInquireSelected(selected: CapabilityRow[]) {
    const names = selected.map((r) => r.name).join(', ');
    navigate(`/contact?services=${encodeURIComponent(names)}`);
  }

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

  return (
    <>
      <PageMeta title="Our Services — AKINORITECH" description={SERVICES_CONTENT.intro} />

      <section className="relative bg-[#061224] text-white pt-32 sm:pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
        <VantaBackdrop mode="fog" className="opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061224]/60 via-[#061224]/50 to-[#061224]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6] mb-5">
            Our Services · What We Do
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.032em] leading-[1.07] max-w-4xl">
            {SERVICES_CONTENT.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-[#d0dceb]">
            {SERVICES_CONTENT.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {TRANSFORMATION_SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(svc.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="inline-flex h-11 touch-manipulation items-center gap-2 rounded-full border border-white/25 px-4 text-xs font-medium text-white transition-colors hover:bg-white/10"
              >
                <span className="font-mono-tech text-white/60 tabular-nums">{svc.index}</span>
                <span>{svc.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Core Spotlight Grid */}
      <section className="bg-[#f4f6f9] py-20 sm:py-24 lg:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
              Core technology solutions
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-muted-foreground">
              Comprehensive IT consulting and professional services designed to help organizations
              modernize and grow.
            </p>
          </Reveal>

          <SpotlightGrid features={spotlightFeatures} />
        </div>
      </section>

      {/* Flagship Transformation Practices */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-20 sm:space-y-24 lg:space-y-32">
          {TRANSFORMATION_SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            const img = PRACTICE_IMAGES[service.imageKey];
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <Reveal className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                    <img
                      src={img.src}
                      alt={service.title}
                      width={img.w}
                      height={img.h}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </Reveal>

                <Reveal
                  delay={0.05}
                  className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-1' : ''}`}
                >
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt">
                    {service.index} · {service.eyebrow}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground leading-[1.12]">
                    {service.title}
                  </h2>
                  <p className="text-[16px] leading-[1.78] text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="space-y-3 pt-1">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] text-foreground">
                        <Check className="h-4.5 w-4.5 text-accent-cobalt shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <DirectionalRouterLink
                      to={`/contact?services=${encodeURIComponent(service.title)}`}
                      rest
                      className="text-sm font-semibold text-foreground py-0.5"
                    >
                      Discuss {service.title}
                    </DirectionalRouterLink>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Capabilities Matrix + Process Sticky Stack */}
      <section className="bg-[#f4f6f9] py-20 sm:py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-20">
          <div>
            <Reveal className="max-w-3xl mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
                Technology Solutions Matrix
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-muted-foreground">
                Sort, compare, and select capabilities to carry directly into your Contact inquiry.
              </p>
            </Reveal>

            <CapabilitiesDataTable
              rows={CAPABILITY_ROWS}
              onInquireSelected={handleInquireSelected}
              onViewDetails={(row) => setActiveCapability(row)}
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt">
                How We Engage
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                From strategic advisory to resilient execution.
              </h3>
              <p className="text-[15px] leading-[1.75] text-muted-foreground">
                Every engagement aligns people, strategy, and technology around measurable business
                value.
              </p>
              <Link
                to="/contact"
                className="inline-flex h-12 touch-manipulation items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:bg-accent-cobalt transition-colors mt-2"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <div className="lg:col-span-7">
              <StickyStack
                items={PROCESS_STEPS}
                label="Engagement process"
                heading={
                  <>
                    <h4 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      Our Engagement Process
                    </h4>
                    <p className="text-[13px] text-muted-foreground">Scroll to explore each phase.</p>
                  </>
                }
              />
            </div>
          </div>
        </div>
      </section>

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
                <h2 className="font-display text-2xl font-semibold text-foreground">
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
            <button
              type="button"
              onClick={() => {
                const name = activeCapability.name;
                setActiveCapability(null);
                navigate(`/contact?services=${encodeURIComponent(name)}`);
              }}
              className="inline-flex h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:bg-accent-cobalt transition-colors cursor-pointer"
            >
              <span>Inquire about {activeCapability.name}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </Sheet>
    </>
  );
}
