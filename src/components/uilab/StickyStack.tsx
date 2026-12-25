import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type StackItem = { title: string; text: string; detail?: string };

const VIEWPORT = 440;
const HEADER = 92;
const CARD = 250;
const GAP = 72;
const FIRST_TOP = 18;
const STEP = 14;
const SCALE_PER_CARD = 0.04;
const DIM_PER_CARD = 0.1;
const MAX_DIM = 0.34;

const top = (i: number) => FIRST_TOP + i * STEP;
const natural = (i: number) => HEADER + i * (CARD + GAP);

// Adapted faithfully from xevrion/ui-lab sticky-stack.tsx
export function StickyStack({
  items,
  label,
  heading,
  className,
}: {
  items: StackItem[];
  label: string;
  heading?: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const shades = useRef<(HTMLElement | null)[]>([]);
  const fills = useRef<(HTMLElement | null)[]>([]);
  const dots = useRef<(HTMLElement | null)[]>([]);

  const last = items.length - 1;
  const bottomPad = Math.max(24, VIEWPORT - CARD - top(last));

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    let current = -1;

    const update = () => {
      frame = 0;
      const s = el.scrollTop;
      const covered = items.map((_, i) => {
        if (i === last) return 0;
        const start = natural(i + 1) - top(i) - CARD;
        const end = natural(i + 1) - top(i + 1);
        return Math.min(Math.max((s - start) / (end - start), 0), 1);
      });

      let depth = 0;
      for (let i = last; i >= 0; i--) {
        depth += covered[i];
        const card = cards.current[i];
        const shade = shades.current[i];
        if (card) {
          card.style.transform = reduceMotion ? '' : `scale(${1 - depth * SCALE_PER_CARD})`;
        }
        if (shade) {
          shade.style.opacity = reduceMotion ? '0' : String(Math.min(depth * DIM_PER_CARD, MAX_DIM));
        }
        const fill = fills.current[i];
        if (fill) {
          const arrived = i === 0 ? 1 : covered[i - 1];
          fill.style.transform = `scaleY(${arrived})`;
        }
      }

      const front = covered.filter((c) => c >= 0.5).length;
      if (front !== current) {
        dots.current[current]?.removeAttribute('aria-current');
        dots.current[front]?.setAttribute('aria-current', 'step');
        current = front;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items, last, reduceMotion]);

  const goTo = (i: number) => {
    scroller.current?.scrollTo({
      top: i === 0 ? 0 : natural(i) - top(i),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={cn('flex w-full gap-3', className)}>
      <div
        ref={scroller}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="min-w-0 flex-1 overflow-y-auto overscroll-contain rounded-3xl bg-[#eef2f7] border border-border px-4 sm:px-6 outline-hidden [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-accent-cobalt [&::-webkit-scrollbar]:hidden"
        style={{ height: VIEWPORT }}
      >
        <div style={{ paddingBottom: bottomPad }}>
          <div className="flex flex-col justify-center gap-1 px-2" style={{ height: HEADER }}>
            {heading}
          </div>
          {items.map((item, i) => (
            <article
              key={item.title}
              ref={(node) => {
                cards.current[i] = node;
              }}
              className="sticky flex origin-top flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 shadow-raised will-change-transform"
              style={{
                top: top(i),
                height: CARD,
                marginTop: i === 0 ? 0 : GAP,
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-tech text-xs font-medium text-accent-cobalt tabular-nums">
                  STEP {String(i + 1).padStart(2, '0')}
                </span>
                {item.detail && (
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {item.detail}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-foreground">
                  {item.title}
                </h3>
                <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
              <div
                ref={(node) => {
                  shades.current[i] = node;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[#061224] opacity-0"
              />
            </article>
          ))}
        </div>
      </div>

      <nav aria-label="Jump to step" className="hidden sm:flex flex-col justify-center shrink-0">
        {items.map((item, i) => (
          <button
            key={item.title}
            ref={(node) => {
              dots.current[i] = node;
            }}
            type="button"
            aria-label={`${i + 1}. ${item.title}`}
            onClick={() => goTo(i)}
            className="group flex h-11 w-7 touch-manipulation items-center justify-center rounded-full outline-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-cobalt"
          >
            <span className="h-7 w-[3px] overflow-hidden rounded-full bg-border transition-[scale] duration-150 ease-out group-hover:scale-x-150 motion-reduce:transition-none">
              <span
                ref={(node) => {
                  fills.current[i] = node;
                }}
                className="block size-full origin-top bg-accent-cobalt"
                style={{ transform: `scaleY(${i === 0 ? 1 : 0})` }}
              />
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
