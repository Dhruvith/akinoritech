import { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND, CAREERS_CONTENT, OPEN_ROLES } from '@/data/siteData';
import { Reveal } from '@/components/MotionPrimitives';
import { ApplicationModal } from '@/components/ApplicationModal';
import { PageMeta } from '@/components/PageMeta';
import { VantaBackdrop } from '@/components/VantaBackdrop';
import { Accordion } from '@/components/uilab/Accordion';
import { CopyEmail } from '@/components/uilab/CopyEmail';
import { FilterList, type FilterListItem } from '@/components/uilab/FilterList';
import careersTeam from '@/assets/careers-team.webp';

export function CareersPage() {
  const [applyOpen, setApplyOpen] = useState(false);
  const role = OPEN_ROLES[0];

  // Real items strictly from the published PLM Engineer role on akinoritech.com/careers/
  const filterItems: FilterListItem[] = [
    ...role.platforms.map((p, i) => ({
      id: `plat-${i}`,
      name: p,
      category: 'Platform',
    })),
    ...role.responsibilities.map((r, i) => ({
      id: `resp-${i}`,
      name: r,
      category: 'Responsibility',
    })),
    ...role.qualifications.map((q, i) => ({
      id: `qual-${i}`,
      name: q,
      category: 'Qualification',
    })),
  ];

  return (
    <>
      <PageMeta title="Careers — AKINORITECH" description={CAREERS_CONTENT.paragraphs[0]} />

      <section className="relative bg-[#061224] text-white pt-32 sm:pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
        <VantaBackdrop mode="fog" className="opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061224]/60 via-[#061224]/55 to-[#061224]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6]">
              Careers
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.032em] leading-[1.06]">
              {CAREERS_CONTENT.heading}
            </h1>
            <p className="font-display text-lg font-medium text-[#b9d9f6]">
              {CAREERS_CONTENT.subheading}
            </p>
            <p className="text-[16px] leading-[1.75] text-[#d0dceb]">
              {CAREERS_CONTENT.paragraphs[0]}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#a8bad1]">
              {CAREERS_CONTENT.paragraphs[1]}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex h-12 touch-manipulation items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#061224] hover:bg-[#dcebfb] transition-colors cursor-pointer"
              >
                View Open Position
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15">
              <img
                src={careersTeam}
                alt="Team meeting inside a bright modern workspace"
                width={1600}
                height={900}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="open-positions" className="bg-[#f4f6f9] py-20 sm:py-24 lg:py-32 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
                Current Openings
              </h2>
              <p className="mt-2 text-[15px] text-muted-foreground">{CAREERS_CONTENT.closing}</p>
            </div>
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-border bg-white shadow-raised overflow-hidden">
              <div className="border-b border-border p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-3">
                    Practice Leadership
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-[17px] text-muted-foreground">{role.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={role.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-12 touch-manipulation items-center justify-center gap-2 rounded-full bg-foreground px-7 text-sm font-semibold text-background transition-colors hover:bg-accent-cobalt"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setApplyOpen(true)}
                    className="inline-flex h-12 touch-manipulation items-center justify-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted cursor-pointer"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email HR</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-border bg-[#fafbfd]">
                {[
                  { label: 'Location', value: role.location },
                  { label: 'Experience', value: role.experience },
                  { label: 'Employment Type', value: role.employmentType },
                  { label: 'Compensation', value: role.compensation },
                ].map((meta, idx) => (
                  <div
                    key={meta.label}
                    className={`p-5 sm:p-6 ${
                      idx > 0 ? 'border-t sm:border-t-0 border-border' : ''
                    } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${
                      idx % 2 === 1 ? 'sm:border-l' : ''
                    } ${idx > 0 ? 'lg:border-l' : ''}`}
                  >
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground mb-1.5">
                      {meta.label}
                    </p>
                    <p className="font-display text-[15.5px] font-semibold text-foreground tabular-nums">
                      {meta.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 sm:p-10 lg:p-12 space-y-10">
                <div>
                  <h4 className="font-display text-xl font-semibold text-foreground mb-3">
                    Job Overview
                  </h4>
                  <p className="text-[15.5px] leading-[1.78] text-muted-foreground max-w-4xl">
                    {role.overview}
                  </p>
                </div>

                {/* xevrion/ui-lab FilterList for exploring real role criteria & PLM platforms */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-display text-xl font-semibold text-foreground">
                      Explore Role Requirements &amp; Platforms
                    </h4>
                    <p className="text-[14px] text-muted-foreground mt-1">
                      Search or filter across PLM platforms, responsibilities, and qualifications.
                    </p>
                  </div>
                  <FilterList
                    items={filterItems}
                    categories={['Platform', 'Responsibility', 'Qualification']}
                    label="Filter role criteria"
                    placeholder="Search Teamcenter, strategy, Windchill…"
                  />
                </div>

                <Accordion
                  defaultOpen={[2]}
                  items={[
                    {
                      question: 'Key Responsibilities',
                      answer: 'Core scope for establishing and leading the PLM consulting practice:',
                      items: role.responsibilities,
                    },
                    {
                      question: 'Required Qualifications',
                      answer: 'Background and leadership experience required for this role:',
                      items: role.qualifications,
                    },
                    {
                      question: 'Why Join Us?',
                      answer: role.whyJoin,
                    },
                  ]}
                />

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Apply Now opens the external job posting in a new tab.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground shrink-0">
                    <span>Questions?</span>
                    <CopyEmail email={BRAND.email} href={BRAND.emailHref} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <ApplicationModal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        roleTitle={role.title}
        roleSubtitle={role.subtitle}
      />
    </>
  );
}
