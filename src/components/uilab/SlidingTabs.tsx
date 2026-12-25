import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  type AnimationPlaybackControls,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type SlidingTabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type Custom = { dir: number; reduce: boolean };
type Hover = {
  tab: string | null;
  visible: boolean;
  session: number;
  entering: boolean;
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const LEAD = { type: 'spring', visualDuration: 0.2, bounce: 0 } as const;
const TAIL = { type: 'spring', visualDuration: 0.34, bounce: 0 } as const;
const HOVER = { type: 'spring', visualDuration: 0.15, bounce: 0 } as const;
const INSTANT = { duration: 0 } as const;

const panel = {
  enter: ({ dir, reduce }: Custom) => ({
    opacity: 0,
    x: reduce ? 0 : dir * 10,
    filter: reduce ? 'blur(0px)' : 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.28, ease: EASE_OUT },
  },
  exit: ({ dir, reduce }: Custom) => ({
    opacity: 0,
    x: reduce ? 0 : dir * -8,
    filter: 'blur(0px)',
    transition: { duration: 0.16, ease: EASE_OUT },
  }),
};

// Adapted faithfully from xevrion/ui-lab sliding-tabs.tsx
export function SlidingTabs({
  tabs,
  value,
  onChange,
  label,
  className,
  panelClassName,
}: {
  tabs: readonly SlidingTabItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
  panelClassName?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const base = useId();
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [dir, setDir] = useState(1);
  const [hover, setHover] = useState<Hover>({
    tab: null,
    visible: false,
    session: 0,
    entering: false,
  });

  const index = Math.max(
    tabs.findIndex((t) => t.id === value),
    0,
  );
  const active = tabs[index];

  const listRef = useRef<HTMLDivElement>(null);
  const edgeL = useMotionValue(0);
  const edgeR = useMotionValue(0);
  const runs = useRef<AnimationPlaybackControls[]>([]);
  const activeId = useRef(active.id);
  const clip = useMotionTemplate`inset(0 calc(100% - ${edgeR}px) 0 ${edgeL}px round 1px)`;

  const measure = (id: string) => {
    const el = tabRefs.current.get(id);
    return el ? [el.offsetLeft, el.offsetLeft + el.offsetWidth] : null;
  };

  useLayoutEffect(() => {
    const target = measure(active.id);
    const list = listRef.current;
    if (!target || !list) return;
    const [l, r] = target;
    const first = list.dataset.ready !== 'true';
    activeId.current = active.id;
    runs.current.forEach((run) => run.stop());
    if (first || reduce) {
      edgeL.jump(l);
      edgeR.jump(r);
      list.dataset.ready = 'true';
      return;
    }
    const rightward = r > edgeR.get();
    runs.current = [
      animate(edgeL, l, rightward ? TAIL : LEAD),
      animate(edgeR, r, rightward ? LEAD : TAIL),
    ];
  }, [active.id, reduce, edgeL, edgeR]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => {
      const target = measure(activeId.current);
      if (!target) return;
      runs.current.forEach((run) => run.stop());
      edgeL.jump(target[0]);
      edgeR.jump(target[1]);
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      runs.current.forEach((run) => run.stop());
    };
  }, [edgeL, edgeR]);

  const select = (next: string) => {
    const nextIndex = tabs.findIndex((t) => t.id === next);
    if (nextIndex === index) return;
    setDir(nextIndex > index ? 1 : -1);
    onChange(next);
  };

  const enter = (id: string) =>
    setHover((h) =>
      h.visible
        ? h.tab === id
          ? h
          : { ...h, tab: id, entering: false }
        : { tab: id, visible: true, session: h.session + 1, entering: true },
    );

  const tabId = (id: string) => `${base}-tab-${id}`;
  const panelId = (id: string) => `${base}-panel-${id}`;
  const custom: Custom = { dir, reduce };

  return (
    <LayoutGroup id={base}>
      <div className={cn('flex flex-col', className)}>
        <div
          role="tablist"
          aria-label={label}
          ref={listRef}
          className="group/tabs relative flex gap-1 overflow-x-auto border-b border-border pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onPointerLeave={() =>
            setHover((h) => (h.visible ? { ...h, visible: false } : h))
          }
          onKeyDown={(e) => {
            const target = {
              ArrowRight: index + 1,
              ArrowLeft: index - 1,
              Home: 0,
              End: tabs.length - 1,
            }[e.key];
            if (target === undefined) return;
            e.preventDefault();
            const next = tabs[(target + tabs.length) % tabs.length].id;
            select(next);
            tabRefs.current.get(next)?.focus();
          }}
        >
          {tabs.map((tab) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  if (el) tabRefs.current.set(tab.id, el);
                  else tabRefs.current.delete(tab.id);
                }}
                type="button"
                role="tab"
                id={tabId(tab.id)}
                aria-selected={selected}
                aria-controls={selected ? panelId(tab.id) : undefined}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(tab.id)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') enter(tab.id);
                }}
                className={cn(
                  'group relative flex h-12 shrink-0 touch-manipulation items-center rounded-lg px-3.5 text-sm font-medium sm:px-4 sm:text-[14.5px] whitespace-nowrap text-muted-foreground outline-hidden transition-[color] duration-150 ease-out select-none cursor-pointer hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-4 focus-visible:outline-foreground',
                  selected && 'text-foreground font-semibold',
                )}
              >
                {hover.tab === tab.id && (
                  <motion.span
                    key={hover.session}
                    layoutId={`hover-${hover.session}`}
                    aria-hidden
                    className="absolute inset-x-0 inset-y-1.5 rounded-md bg-muted"
                    initial={hover.entering ? { opacity: 0 } : false}
                    animate={{ opacity: hover.visible ? 1 : 0 }}
                    transition={{
                      layout: reduce ? INSTANT : HOVER,
                      opacity: {
                        duration: hover.visible ? 0.15 : 0.1,
                        ease: EASE_OUT,
                      },
                    }}
                  />
                )}
                <span className="relative transition-[scale] duration-150 ease-out group-active:scale-[0.96] motion-reduce:transition-none">
                  {tab.label}
                </span>
                {selected && (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-accent-cobalt group-data-[ready=true]/tabs:hidden"
                  />
                )}
              </button>
            );
          })}
          <motion.span
            aria-hidden
            style={{ clipPath: clip }}
            className="pointer-events-none absolute inset-x-0 -bottom-px hidden h-[2px] bg-accent-cobalt group-data-[ready=true]/tabs:block"
          />
        </div>

        <div className="grid">
          <AnimatePresence initial={false} custom={custom} mode="wait">
            <motion.div
              key={active.id}
              role="tabpanel"
              id={panelId(active.id)}
              aria-labelledby={tabId(active.id)}
              tabIndex={0}
              custom={custom}
              variants={panel}
              initial="enter"
              animate="center"
              exit="exit"
              className={cn(
                'col-start-1 row-start-1 pt-8 outline-hidden focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-foreground',
                panelClassName,
              )}
            >
              {active.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </LayoutGroup>
  );
}
