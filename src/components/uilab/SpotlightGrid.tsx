import { useRef } from 'react';
import { cn } from '@/lib/utils';

const RING_MASK = 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)';
const GLOW =
  'radial-gradient(280px circle at var(--x) var(--y), rgba(10, 77, 162, 0.065), transparent 70%)';
const EDGE =
  'radial-gradient(200px circle at var(--x) var(--y), rgba(10, 77, 162, 0.42), transparent 70%)';
const SHADOW_ORIGIN = 36;
const SHADOW_MAX = 5;
const SHADOW_FALLOFF = 420;

export interface SpotlightFeature {
  id: string;
  index: string;
  title: string;
  description: string;
  tag: string;
  icon: React.ReactNode;
  onAction?: () => void;
}

// Adapted faithfully from xevrion/ui-lab spotlight-card.tsx (touch-safe fallback included)
export function SpotlightGrid({
  features,
  className,
}: {
  features: SpotlightFeature[];
  className?: string;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);

  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    gridRef.current?.setAttribute('data-lit', '');
    for (const card of cards.current) {
      if (!card) continue;
      const box = card.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
      const dx = SHADOW_ORIGIN - x;
      const dy = SHADOW_ORIGIN - y;
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.max(0, 1 - dist / SHADOW_FALLOFF);
      card.style.setProperty('--sx', `${((dx / dist) * SHADOW_MAX * reach).toFixed(2)}px`);
      card.style.setProperty('--sy', `${((dy / dist) * SHADOW_MAX * reach).toFixed(2)}px`);
    }
  };

  return (
    <div
      ref={gridRef}
      onPointerMove={track}
      onPointerLeave={() => {
        gridRef.current?.removeAttribute('data-lit');
        for (const card of cards.current) {
          card?.style.setProperty('--sx', '0px');
          card?.style.setProperty('--sy', '0px');
        }
      }}
      className={cn(
        'group/grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5',
        className,
      )}
    >
      {features.map((feature, i) => (
        <article
          key={feature.id}
          id={feature.id}
          ref={(el) => {
            cards.current[i] = el;
          }}
          className="scroll-mt-28 relative overflow-hidden rounded-2xl bg-white p-7 sm:p-8 shadow-[inset_0_0_0_1px_var(--border)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:scale-[0.995] motion-reduce:transition-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-[opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[lit]/grid:opacity-100"
            style={{ background: GLOW }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-[opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[lit]/grid:opacity-100"
            style={{ background: EDGE, mask: RING_MASK, WebkitMask: RING_MASK }}
          />

          <div className="relative flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-7">
                <span
                  className="inline-flex size-11 items-center justify-center rounded-xl bg-[#eef4fc] text-accent-cobalt transition-[filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[lit]/grid:transition-none motion-reduce:[filter:none] [filter:drop-shadow(var(--sx,0px)_var(--sy,0px)_3px_rgba(6,18,36,0.14))]"
                >
                  {feature.icon}
                </span>
                <span className="font-mono-tech text-xs text-muted-foreground tabular-nums">
                  {feature.index}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground leading-snug mb-2.5">
                {feature.title}
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-muted-foreground">
                {feature.description}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-border flex items-center justify-between gap-3">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {feature.tag}
              </span>
              {feature.onAction && (
                <button
                  type="button"
                  onClick={feature.onAction}
                  className="inline-flex min-h-[36px] touch-manipulation items-center gap-1 rounded-full px-3 text-[12.5px] font-semibold text-accent-cobalt hover:bg-[#eef4fc] transition-colors cursor-pointer"
                >
                  <span>Inspect</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 11 11 5M6 5h5v5" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
