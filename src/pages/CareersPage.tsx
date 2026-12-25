import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, CAREERS_CONTENT, OPEN_ROLES } from '@/data/siteData';
import { Reveal } from '@/components/MotionPrimitives';
import { ApplicationModal } from '@/components/ApplicationModal';
import { PageMeta } from '@/components/PageMeta';
import { Accordion } from '@/components/uilab/Accordion';
import { CopyEmail } from '@/components/uilab/CopyEmail';
import careersTeam from '@/assets/careers-team.jpg';

export function CareersPage() {
  const [applyOpen, setApplyOpen] = useState(false);
  const role = OPEN_ROLES[0];

  return (
    <>
      <PageMeta
        title="Careers — AKINORITECH"
        description={CAREERS_CONTENT.paragraphs[0]}
      />

      {/* Masthead */}
      <section className="bg-[#061224] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6]">
              Careers
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.032em] leading-[1.06]">
              {CAREERS_CONTENT.heading}
            </h1>
            <p className="font-display text-lg font-medium text-[#b9d9f6]">
              {CAREERS_CONTENT.subheading}
            </p>
            <p className="text-[16px] leading-[1.75] text-[#cddae9]">
              {CAREERS_CONTENT.paragraphs[0]}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#9db0c9]">
              {CAREERS_CONTENT.paragraphs[1]}
            </p>
            <div className="pt-2">
              <a
                href="#open-positions"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#061224] hover:bg-[#dcebfb] transition-colors"
              >
                View Open Position
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15">
              <img
                src={careersTeam}
                alt="Technology consultants collaborating in a sunlit hybrid workspace"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Open Position */}
      <section id="open-positions" className="bg-[#f4f6f9] py-24 lg:py-32 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
                Current Openings
              </h2>
              <p className="mt-2 text-[15px] text-muted-foreground">
                {CAREERS_CONTENT.closing}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-border bg-white shadow-raised overflow-hidden">
              {/* Role Header */}
              <div className="border-b border-border p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-3">
                    Practice Leadership
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-[17px] text-muted-foreground">{role.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setApplyOpen(true)}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-sm font-semibold text-background transition-colors hover:bg-accent-cobalt cursor-pointer shrink-0"
                >
                  Apply Now
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              {/* Meta grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-border border-b border-border bg-[#fafbfd]">
                {[
                  { label: 'Location', value: role.location },
                  { label: 'Experience', value: role.experience },
                  { label: 'Employment Type', value: role.employmentType },
                  { label: 'Compensation', value: role.compensation },
                ].map((meta) => (
                  <div key={meta.label} className="p-6">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground mb-1.5">
                      {meta.label}
                    </p>
                    <p className="font-display text-[15.5px] font-semibold text-foreground">
                      {meta.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Overview + xevrion/ui-lab Accordion */}
              <div className="p-8 sm:p-10 lg:p-12 space-y-8">
                <div>
                  <h4 className="font-display text-xl font-semibold text-foreground mb-3">
                    Job Overview
                  </h4>
                  <p className="text-[15.5px] leading-[1.78] text-muted-foreground max-w-4xl">
                    {role.overview}
                  </p>
                </div>

                <Accordion
                  defaultOpen={[0, 1]}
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

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    {role.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-full bg-muted px-3.5 py-1.5 text-[12px] font-medium text-foreground/85"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-muted-foreground shrink-0">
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
