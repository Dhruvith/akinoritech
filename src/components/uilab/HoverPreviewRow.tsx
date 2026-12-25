import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const CARD_W = 280;
const GAP = 14;
const GUTTER = 12;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const FOLLOW = { stiffness: 260, damping: 26, mass: 0.6 } as const;
const MAX_TILT = 6;
const TILT_AT_SPEED = 1400;

// Adapted faithfully from xevrion/ui-lab hover-preview-link.tsx (for React Router + editorial rows)
export function HoverPreviewRow({
  to,
  title,
  meta,
  imageSrc,
  imageAlt,
  children,
  className,
}: {
  to: string;
  title: string;
  meta: string;
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [below, setBelow] = useState(false);

  const targetX = useMotionValue(0);
  const x = useSpring(targetX, FOLLOW);
  const speed = useVelocity(x);
  const tilt = useSpring(
    useTransform(speed, [-TILT_AT_SPEED, TILT_AT_SPEED], [MAX_TILT, -MAX_TILT], {
      clamp: true,
    }),
    { stiffness: 400, damping: 30 },
  );

  useEffect(() => {
    const onScroll = () => setOpen(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const clampLeft = (left: number) => {
    const el = wrap.current;
    if (!el) return left;
    const r = el.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const min = GUTTER - r.left;
    const max = vw - GUTTER - r.left - CARD_W;
    return Math.round(Math.min(Math.max(left, min), Math.max(min, max)));
  };

  const place = (clientX?: number) => {
    const el = wrap.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const centre = clientX !== undefined ? clientX - r.left : r.width * 0.65;
    return clampLeft(centre - CARD_W / 2);
  };

  const show = (clientX?: number) => {
    const el = wrap.current;
    if (!el) return;
    const left = place(clientX);
    setBelow(el.getBoundingClientRect().top < 240);
    if (!open) {
      targetX.jump(left);
      x.jump(left);
      tilt.jump(0);
    } else {
      targetX.set(left);
    }
    setOpen(true);
  };

  return (
    <div ref={wrap} className="relative">
      <Link
        to={to}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') show(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch' || !open || reduceMotion) return;
          targetX.set(place(e.clientX));
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'touch') setOpen(false);
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) show();
        }}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className={cn(
          'block outline-hidden focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[-2px] focus-visible:outline-foreground',
          className,
        )}
      >
        {children}
      </Link>

      <AnimatePresence>
        {open && (
          <motion.span
            aria-hidden
            className={cn(
              'pointer-events-none hidden md:block absolute left-0 z-30',
              below ? 'top-full' : 'bottom-full',
            )}
            style={{
              x,
              rotate: reduceMotion ? 0 : tilt,
              width: CARD_W,
              paddingTop: below ? GAP : 0,
              paddingBottom: below ? 0 : GAP,
              transformOrigin: below ? '50% 0%' : '50% 100%',
            }}
          >
            <motion.span
              className="block overflow-hidden rounded-xl bg-background p-1.5 shadow-raised"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: below ? -8 : 8 }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 0.18, ease: EASE_OUT },
              }}
              exit={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.96,
                transition: { duration: 0.12, ease: EASE_OUT },
              }}
            >
              <span className="block aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  width={1152}
                  height={864}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex items-baseline justify-between gap-2 px-2 pt-2.5 pb-1">
                <span className="truncate text-[13px] font-semibold text-foreground">{title}</span>
                <span className="font-mono-tech shrink-0 text-[10.5px] text-muted-foreground">{meta}</span>
              </span>
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
