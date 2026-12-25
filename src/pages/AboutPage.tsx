import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/siteData';
import { Reveal } from '@/components/MotionPrimitives';
import { PageMeta } from '@/components/PageMeta';
import { DirectionalRouterLink } from '@/components/uilab/DirectionalUnderline';
import { VantaBackdrop } from '@/components/VantaBackdrop';
import aboutCollaboration from '@/assets/about-collaboration.webp';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us — AKINORITECH"
        description={ABOUT_CONTENT.paragraphs[0]}
      />

      {/* Masthead */}
      <section className="relative bg-[#061224] text-white pt-32 sm:pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
        <VantaBackdrop mode="fog" className="opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061224]/60 via-[#061224]/50 to-[#061224]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6] mb-5">
            About Us · {ABOUT_CONTENT.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.032em] leading-[1.06] max-w-4xl">
            {ABOUT_CONTENT.heading}
          </h1>
        </div>
      </section>

      {/* Panoramic image */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 -mt-10 relative z-10">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-raised">
            <img
              src={aboutCollaboration}
              alt="Akinori Technologies team collaborating around laptops"
              width={1600}
              height={1067}
              fetchPriority="high"
              decoding="async"
              className="w-full aspect-[16/7] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-4 space-y-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-foreground leading-tight">
                {ABOUT_CONTENT.eyebrow}
              </h2>
              <blockquote className="border-l-2 border-accent-cobalt pl-5 text-[16px] leading-relaxed font-medium text-foreground">
                {ABOUT_CONTENT.missionHighlight}
              </blockquote>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-8 space-y-5 text-[16px] leading-[1.8] text-muted-foreground">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#f4f6f9] py-20 lg:py-28 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-2xl bg-[#061224] text-white p-8 sm:p-11">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/50 mb-4">
                01 · Vision
              </p>
              <h2 className="font-display text-3xl font-semibold mb-5">Vision</h2>
              <p className="text-[16px] leading-[1.75] text-[#cddae9]">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="h-full rounded-2xl bg-white border border-border p-8 sm:p-11">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-accent-cobalt mb-4">
                02 · Mission
              </p>
              <h2 className="font-display text-3xl font-semibold text-foreground mb-5">Mission</h2>
              <p className="text-[16px] leading-[1.75] text-muted-foreground">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] text-foreground">
              Core Values
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
            {ABOUT_CONTENT.coreValues.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.04} className="h-full">
                <div className="h-full border-r border-b border-border p-8 lg:p-9 transition-colors duration-200 hover:bg-[#f7f9fc]">
                  <span className="font-mono-tech text-[11.5px] text-accent-cobalt tabular-nums">
                    {val.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground mt-4 mb-2.5">
                    {val.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-muted-foreground">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Akinori Technologies */}
      <section className="bg-[#f4f6f9] py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="rounded-2xl bg-white border border-border p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground">
                  {ABOUT_CONTENT.whyHeading}
                </h2>
                <p className="font-display text-xl font-medium text-accent-cobalt">
                  {ABOUT_CONTENT.whySubheading}
                </p>
                {ABOUT_CONTENT.whyParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[15.5px] leading-[1.75] text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-5 lg:pl-10 lg:border-l border-border space-y-6">
                <p className="font-display text-2xl sm:text-[1.75rem] font-semibold text-foreground leading-snug">
                  {ABOUT_CONTENT.whyClosing}
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    to="/contact"
                    className="group inline-flex h-12 touch-manipulation items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:bg-accent-cobalt transition-colors"
                  >
                    Let’s Connect
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <DirectionalRouterLink
                    to="/services"
                    rest
                    className="text-sm font-semibold text-foreground py-0.5"
                  >
                    Explore Services
                  </DirectionalRouterLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
