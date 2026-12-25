import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'sent';

const FLIGHT = 0.45;
const FLIGHT_EASE = [0.45, -0.25, 0.8, 0.4] as const;
const SENT_AT = 300;
const RESET_AFTER = 1800;
const SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;

const P1 = { x: 36, y: 0 };
const P2 = { x: 84, y: -52 };
const along = (t: number) => ({
  x: 2 * (1 - t) * t * P1.x + t * t * P2.x,
  y: 2 * (1 - t) * t * P1.y + t * t * P2.y,
});
const heading = (t: number) =>
  (Math.atan2(
    2 * (1 - t) * P1.y + 2 * t * (P2.y - P1.y),
    2 * (1 - t) * P1.x + 2 * t * (P2.x - P1.x),
  ) *
    180) /
  Math.PI;

// Adapted faithfully from xevrion/ui-lab send-button.tsx
export function SendButton({
  type = 'submit',
  onBeforeSend,
  onSent,
  label = 'Send Message',
  sentLabel = 'Prepared',
  className,
}: {
  type?: 'submit' | 'button';
  onBeforeSend?: () => boolean;
  onSent?: () => void;
  label?: string;
  sentLabel?: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState<Status>('idle');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const flight = useRef<AnimationPlaybackControls>(undefined);

  const t = useMotionValue(0);
  const x = useTransform(t, (v) => along(v).x);
  const y = useTransform(t, (v) => along(v).y);
  const rotate = useTransform(t, heading);
  const scale = useTransform(t, [0, 1], [1, 0.75]);
  const opacity = useTransform(t, [0.55, 1], [1, 0]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      flight.current?.stop();
    },
    [],
  );

  const trigger = () => {
    if (status !== 'idle') return;
    if (onBeforeSend && !onBeforeSend()) return;
    setStatus('sending');
    if (!reduceMotion) {
      flight.current = animate(t, 1, { duration: FLIGHT, ease: FLIGHT_EASE });
    }
    timers.current = [
      setTimeout(() => {
        setStatus('sent');
        onSent?.();
      }, reduceMotion ? 0 : SENT_AT),
      setTimeout(() => {
        t.jump(0);
        setStatus('idle');
      }, RESET_AFTER),
    ];
  };

  const planeHome = status !== 'sent';

  return (
    <>
      <button
        type={type}
        aria-label={label}
        aria-disabled={status !== 'idle' || undefined}
        onClick={
          type === 'button'
            ? trigger
            : (e) => {
                if (onBeforeSend) {
                  e.preventDefault();
                  trigger();
                }
              }
        }
        className={cn(
          'inline-flex h-12 touch-manipulation items-center justify-center gap-2.5 rounded-full bg-foreground pr-6 pl-5 text-[14px] font-semibold text-background outline-hidden select-none cursor-pointer',
          'transition-[scale,background-color,opacity] duration-150 ease-out hover:bg-accent-cobalt active:scale-[0.96] motion-reduce:transition-[background-color,opacity]',
          'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground',
          status !== 'idle' && 'cursor-default',
          className,
        )}
      >
        <span aria-hidden className="grid">
          <motion.span
            className="col-start-1 row-start-1 flex"
            initial={false}
            animate={
              planeHome
                ? { scale: 1, opacity: 1, filter: 'blur(0px)' }
                : reduceMotion
                  ? { scale: 1, opacity: 0, filter: 'blur(0px)' }
                  : { scale: 0.25, opacity: 0, filter: 'blur(4px)' }
            }
            transition={
              planeHome
                ? SWAP
                : reduceMotion
                  ? { duration: 0.15 }
                  : { duration: 0, delay: FLIGHT - SENT_AT / 1000 }
            }
          >
            <motion.svg
              viewBox="0 0 24 24"
              className="size-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ x, y, rotate, scale, opacity }}
            >
              <path d="M3.75 4.25 20.25 12 3.75 19.75 6.5 12Z" />
              <path d="M6.5 12h5.25" />
            </motion.svg>
          </motion.span>
          <motion.svg
            viewBox="0 0 24 24"
            className="col-start-1 row-start-1 size-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={
              !planeHome
                ? { x: 0, opacity: 1, filter: 'blur(0px)' }
                : reduceMotion
                  ? { x: 0, opacity: 0, filter: 'blur(0px)' }
                  : { x: -8, opacity: 0, filter: 'blur(4px)' }
            }
            transition={!planeHome ? SWAP : { duration: 0.12, ease: [0.23, 1, 0.32, 1] }}
          >
            <path d="m5 12.5 4.5 4.5L19 7" />
          </motion.svg>
        </span>

        <span aria-hidden className="grid">
          <Word visible={status === 'idle' || status === 'sending'}>{label}</Word>
          <Word visible={status === 'sent'}>{sentLabel}</Word>
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {status === 'sent' ? sentLabel : ''}
      </span>
    </>
  );
}

function Word({ visible, children }: { visible: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'col-start-1 row-start-1 transition-[opacity,filter,translate] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]',
        visible
          ? 'translate-x-0 opacity-100 blur-[0px] duration-200'
          : '-translate-x-1 opacity-0 blur-[4px] duration-100 motion-reduce:translate-x-0 motion-reduce:blur-[0px]',
      )}
    >
      {children}
    </span>
  );
}
