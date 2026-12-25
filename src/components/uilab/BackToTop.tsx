import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const LIFT = [0.4, 0, 0.6, 1] as const;

// Adapted faithfully from xevrion/ui-lab back-to-top.tsx
export function BackToTop({
  showAfter = 0.08,
  inline = false,
  className,
}: {
  showAfter?: number;
  inline?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(inline);
  const [launched, setLaunched] = useState(false);
  const ring = useRef<SVGCircleElement | null>(null);
  const progress = useRef(0);
  const returning = useRef(false);
  const trip = useRef<ReturnType<typeof animate> | undefined>(undefined);

  const setRing = (el: SVGCircleElement | null) => {
    ring.current = el;
    el?.style.setProperty('stroke-dashoffset', String(1 - progress.current));
  };

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const top = window.scrollY;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const p = room > 0 ? Math.min(1, Math.max(0, top / room)) : 0;
      progress.current = p;
      ring.current?.style.setProperty('stroke-dashoffset', String(1 - p));
      if (returning.current) {
        if (p > 0) return;
        returning.current = false;
      }
      if (!inline) setVisible(p > showAfter);
      if (p <= showAfter) setLaunched(false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [showAfter, inline]);

  const go = () => {
    setLaunched(true);
    trip.current?.stop();
    const from = window.scrollY;
    if (reduceMotion) {
      window.scrollTo(0, 0);
      setLaunched(false);
      return;
    }
    returning.current = true;
    const stop = () => {
      trip.current?.stop();
      returning.current = false;
      setLaunched(false);
    };
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    trip.current = animate(from, 0, {
      duration: Math.min(0.85, 0.4 + from / 4000),
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => window.scrollTo(0, v),
      onComplete: () => {
        window.removeEventListener('wheel', stop);
        window.removeEventListener('touchstart', stop);
        setLaunched(false);
      },
    });
  };

  useEffect(() => () => trip.current?.stop(), []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={go}
          initial={inline ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.15 } }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT }}
          className={cn(
            'group/top relative grid size-11 touch-manipulation place-items-center overflow-hidden rounded-full outline-hidden cursor-pointer transition-[scale,background-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid active:scale-[0.95]',
            inline
              ? 'bg-white/8 text-white hover:bg-white/15 focus-visible:outline-white'
              : 'bg-background text-foreground shadow-raised focus-visible:outline-foreground',
            className,
          )}
        >
          <svg
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 size-full -rotate-90"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r="20.5"
              strokeWidth="1.5"
              className={inline ? 'stroke-white/20' : 'stroke-border'}
            />
            <circle
              ref={setRing}
              cx="22"
              cy="22"
              r="20.5"
              strokeWidth="1.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
              className={inline ? 'stroke-[#7dd3fc]' : 'stroke-accent-cobalt'}
            />
          </svg>
          <AnimatePresence initial={false}>
            {!launched && (
              <motion.svg
                key="arrow"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                initial={{ y: 8, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: reduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT },
                }}
                exit={{
                  y: -18,
                  opacity: 0,
                  transition: reduceMotion ? { duration: 0 } : { duration: 0.35, ease: LIFT },
                }}
                className="absolute size-4 transition-[translate] duration-150 ease-out group-hover/top:-translate-y-0.5"
              >
                <path d="M8 12.5v-9M4 7l4-4 4 4" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
