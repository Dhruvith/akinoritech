import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type MorphNavItem = {
  title: string;
  description: string;
  to: string;
  icon: React.ReactNode;
};

export type MorphNavSection = {
  label: string;
  to: string;
  columns?: 1 | 2;
  links?: MorphNavItem[];
};

const OPEN_INTENT = 80;
const CLOSE_GRACE = 180;
const SLIDE = 44;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const MORPH = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const INSTANT = { duration: 0 } as const;
const CARET = 16;

type Size = { w: number; h: number };
type Active = { index: number; center: number };

// Adapted faithfully from xevrion/ui-lab morphing-nav.tsx (React Router + light/dark header support)
export function MorphingNav({
  sections,
  activePath,
  tone = 'light',
  className,
}: {
  sections: MorphNavSection[];
  activePath: string;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const reduce = Boolean(useReducedMotion());
  const navRef = useRef<HTMLElement>(null);
  const triggers = useRef<(HTMLButtonElement | HTMLAnchorElement | null)[]>([]);
  const measures = useRef<(HTMLDivElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Active | null>(null);
  const [direction, setDirection] = useState(1);
  const [sizes, setSizes] = useState<Size[]>([]);
  const [navWidth, setNavWidth] = useState(0);
  const [session, setSession] = useState(0);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const focusFirst = useRef(false);
  const latest = useRef(active);
  const panelId = useId();
  const isDark = tone === 'dark';

  useEffect(() => {
    latest.current = active;
  });

  const centerOf = (index: number) => {
    const nav = navRef.current?.getBoundingClientRect();
    const box = triggers.current[index]?.getBoundingClientRect();
    return nav && box ? box.left - nav.left + box.width / 2 : 0;
  };

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new ResizeObserver(() => {
      setNavWidth(nav.offsetWidth);
      setSizes(
        measures.current.map((m) => ({
          w: m?.scrollWidth ?? m?.offsetWidth ?? 0,
          h: (m?.scrollHeight ?? m?.offsetHeight ?? 0) + 28,
        })),
      );
      setActive((a) => a && { ...a, center: centerOf(a.index) });
    });
    observer.observe(nav);
    measures.current.forEach((m) => m && observer.observe(m));
    return () => observer.disconnect();
  }, [sections]);

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!active) return;
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [active]);

  const liveLinks = () => {
    const index = latest.current?.index;
    return [
      ...(panelRef.current?.querySelectorAll<HTMLElement>(`[data-section="${index}"] a`) ?? []),
    ];
  };

  useEffect(() => {
    if (!active || !focusFirst.current) return;
    focusFirst.current = false;
    liveLinks()[0]?.focus();
  }, [active]);

  const open = (index: number) => {
    if (!sections[index]?.links?.length) {
      setActive(null);
      return;
    }
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    const current = latest.current;
    if (current?.index === index) return;
    if (current) setDirection(index > current.index ? 1 : -1);
    else setSession((s) => s + 1);
    const next = { index, center: centerOf(index) };
    latest.current = next;
    setActive(next);
  };

  const close = (refocus = false) => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    const current = latest.current;
    latest.current = null;
    setActive(null);
    if (refocus && current) triggers.current[current.index]?.focus();
  };

  const onTriggerKeyDown = (index: number, e: React.KeyboardEvent) => {
    const hasMenu = Boolean(sections[index]?.links?.length);
    if (e.key === 'ArrowDown' && hasMenu) {
      e.preventDefault();
      focusFirst.current = true;
      if (active?.index === index) {
        focusFirst.current = false;
        liveLinks()[0]?.focus();
      } else open(index);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const count = sections.length;
      triggers.current[(index + (e.key === 'ArrowRight' ? 1 : -1) + count) % count]?.focus();
    } else if (e.key === 'Escape' && active) {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab' && !e.shiftKey && active?.index === index) {
      const first = liveLinks()[0];
      if (first) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (!active) return;
    const links = liveLinks();
    const at = links.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      links[(at + step + links.length) % links.length]?.focus();
    } else if (e.key === 'Tab' && e.shiftKey && at === 0) {
      e.preventDefault();
      triggers.current[active.index]?.focus();
    }
  };

  const size = active ? sizes[active.index] : undefined;
  const width = size ? Math.min(Math.max(size.w, 260), Math.max(navWidth, 560)) : 0;
  const x = active
    ? Math.max(-120, Math.min(active.center - width / 2, navWidth - width + 120))
    : 0;
  const caretX = active
    ? Math.max(18, Math.min(active.center - x - CARET / 2, width - CARET - 18))
    : 0;
  const morph = reduce ? INSTANT : MORPH;

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className={cn('relative flex items-center', className)}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') clearTimeout(closeTimer.current);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch') return;
        clearTimeout(openTimer.current);
        if (latest.current) {
          clearTimeout(closeTimer.current);
          closeTimer.current = setTimeout(() => close(), CLOSE_GRACE);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      <ul className="flex items-center gap-1">
        {sections.map((section, index) => {
          const isRouteActive =
            section.to === '/' ? activePath === '/' : activePath.startsWith(section.to);
          const on = active?.index === index;
          const hasMenu = Boolean(section.links?.length);

          if (!hasMenu) {
            return (
              <li key={section.label}>
                <Link
                  ref={(el) => {
                    triggers.current[index] = el;
                  }}
                  to={section.to}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch' && latest.current) close();
                  }}
                  onKeyDown={(e) => onTriggerKeyDown(index, e)}
                  className={cn(
                    'flex h-10 touch-manipulation items-center rounded-full px-3.5 text-[14px] font-medium whitespace-nowrap outline-hidden transition-[color,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-solid',
                    isDark
                      ? isRouteActive
                        ? 'text-white bg-white/12 focus-visible:outline-white'
                        : 'text-white/80 hover:text-white hover:bg-white/8 focus-visible:outline-white'
                      : isRouteActive
                        ? 'text-foreground bg-muted focus-visible:outline-accent-cobalt'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/70 focus-visible:outline-accent-cobalt',
                  )}
                >
                  {section.label}
                </Link>
              </li>
            );
          }

          return (
            <li key={section.label}>
              <button
                ref={(el) => {
                  triggers.current[index] = el;
                }}
                type="button"
                aria-expanded={on}
                aria-controls={on ? panelId : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'touch') return;
                  clearTimeout(openTimer.current);
                  if (latest.current) open(index);
                  else openTimer.current = setTimeout(() => open(index), OPEN_INTENT);
                }}
                onPointerLeave={() => {
                  if (!latest.current) clearTimeout(openTimer.current);
                }}
                onClick={() => (on ? close() : open(index))}
                onFocus={() => {
                  if (latest.current && latest.current.index !== index) open(index);
                }}
                onKeyDown={(e) => onTriggerKeyDown(index, e)}
                className={cn(
                  'flex h-10 touch-manipulation items-center gap-1 rounded-full px-3.5 text-[14px] font-medium whitespace-nowrap outline-hidden cursor-pointer transition-[color,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-solid',
                  isDark
                    ? on || isRouteActive
                      ? 'text-white bg-white/12 focus-visible:outline-white'
                      : 'text-white/80 hover:text-white hover:bg-white/8 focus-visible:outline-white'
                    : on || isRouteActive
                      ? 'text-foreground bg-muted focus-visible:outline-accent-cobalt'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/70 focus-visible:outline-accent-cobalt',
                )}
              >
                {section.label}
                <svg
                  viewBox="0 0 12 12"
                  className={cn(
                    'size-3 transition-[rotate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
                    on && 'rotate-180',
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m3 4.75 3 3 3-3" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {active && size && (
          <motion.div
            key={session}
            className="absolute top-full left-0 mt-3 z-50"
            initial={{ opacity: 0, scale: 0.97, x, width, height: size.h }}
            animate={{ opacity: 1, scale: 1, x, width, height: size.h }}
            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.14, ease: EASE_OUT } }}
            transition={{
              default: morph,
              opacity: { duration: 0.18, ease: EASE_OUT },
              scale: { duration: reduce ? 0 : 0.18, ease: EASE_OUT },
            }}
            style={{ transformOrigin: `${caretX + CARET / 2}px 0px` }}
          >
            <div aria-hidden="true" className="absolute inset-x-0 -top-3 h-3" />
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 16 9"
              width={CARET}
              height={9}
              className="absolute -top-2 left-0 z-10 fill-white stroke-border"
              initial={{ x: caretX }}
              animate={{ x: caretX }}
              transition={morph}
            >
              <path d="M0 9 8 1l8 8" strokeWidth={1} />
            </motion.svg>
            <div
              ref={panelRef}
              id={panelId}
              onKeyDown={onPanelKeyDown}
              className="relative size-full overflow-hidden rounded-2xl bg-white border border-border shadow-raised"
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={active.index}
                  data-section={active.index}
                  custom={direction}
                  variants={reduce ? FADE : SLIDES}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute top-0 left-0"
                  style={{ width }}
                >
                  <SectionLinks section={sections[active.index]} onNavigate={() => close()} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden copies measured by ResizeObserver */}
      <div aria-hidden="true" inert className="pointer-events-none invisible fixed top-0 left-0">
        {sections.map((section, index) => (
          <div
            key={section.label}
            ref={(el) => {
              measures.current[index] = el;
            }}
            className="w-max"
          >
            {section.links && <SectionLinks section={section} />}
          </div>
        ))}
      </div>
    </nav>
  );
}

const SLIDES = {
  enter: (dir: number) => ({ x: dir * SLIDE, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.22, ease: EASE_OUT } },
  exit: (dir: number) => ({ x: -dir * SLIDE, opacity: 0, transition: { duration: 0.16, ease: EASE_OUT } }),
};

const FADE = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.18, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.14, ease: EASE_OUT } },
};

function SectionLinks({
  section,
  onNavigate,
}: {
  section: MorphNavSection;
  onNavigate?: () => void;
}) {
  if (!section.links) return null;
  return (
    <ul
      className={cn(
        'grid gap-1 p-2.5',
        section.columns === 2 ? 'grid-cols-2 min-w-[490px]' : 'min-w-[270px]',
      )}
    >
      {section.links.map((link) => (
        <li key={link.title} className="min-w-0">
          <Link
            to={link.to}
            onClick={() => onNavigate?.()}
            className="flex items-start gap-3 rounded-xl p-3 outline-hidden transition-[background-color] duration-150 ease-out hover:bg-muted focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-accent-cobalt"
          >
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#eef4fc] text-accent-cobalt">
              {link.icon}
            </span>
            <span className="min-w-0">
              <span className="block text-[13.5px] font-semibold text-foreground">{link.title}</span>
              <span className="block text-[12px] leading-snug text-muted-foreground line-clamp-1">
                {link.description}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
