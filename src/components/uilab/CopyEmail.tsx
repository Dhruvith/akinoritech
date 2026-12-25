import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'copied' | 'failed';

const FLIP = { duration: 0.22, ease: [0.23, 1, 0.32, 1] } as const;
const STAGGER = 0.018;
const WIDTH_MS = 320;

// Adapted faithfully from xevrion/ui-lab copy-email.tsx
export function CopyEmail({
  email,
  href,
  copiedText = 'Copied to clipboard',
  resetAfter = 1600,
  tone = 'light',
  className,
}: {
  email: string;
  href?: string;
  copiedText?: string;
  resetAfter?: number;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState<Status>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const attempt = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (next: Exclude<Status, 'idle'>) => {
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), resetAfter);
  };

  const copy = async () => {
    const id = ++attempt.current;
    show('copied');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
    } catch {
      if (id === attempt.current) show('failed');
    }
  };

  const shown =
    status === 'copied' ? copiedText : status === 'failed' ? "Couldn't copy" : email;
  const slots = Math.max(email.length, copiedText.length, 10);
  const isDark = tone === 'dark';

  return (
    <span className={cn('inline-flex max-w-full items-center gap-1', className)}>
      <span className="group/copy relative inline-flex">
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${email}`}
          className={cn(
            'relative flex h-10 touch-manipulation items-center rounded-md px-2 font-mono text-[13.5px] outline-hidden transition-[scale,background-color] duration-150 ease-out select-none cursor-pointer active:scale-[0.96] motion-reduce:transition-[background-color]',
            isDark
              ? 'text-white hover:bg-white/10 focus-visible:outline-white'
              : 'text-foreground hover:bg-muted focus-visible:outline-foreground',
          )}
        >
          <span
            aria-hidden
            className="flex overflow-hidden transition-[width] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
            style={{
              width: `${shown.length}ch`,
              transitionDuration: `${WIDTH_MS}ms`,
              perspective: 240,
            }}
          >
            {Array.from({ length: slots }, (_, i) => (
              <Letter
                key={i}
                char={shown[i] ?? ' '}
                delay={i * STAGGER}
                reduceMotion={reduceMotion}
              />
            ))}
          </span>
        </button>

        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 translate-y-0.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap opacity-0',
            isDark ? 'bg-white text-[#061224]' : 'bg-foreground text-background',
            'transition-[opacity,translate] duration-100 ease-out [@media(hover:hover)]:group-hover/copy:translate-y-0 [@media(hover:hover)]:group-hover/copy:opacity-100 [@media(hover:hover)]:group-hover/copy:delay-250 [@media(hover:hover)]:group-hover/copy:duration-150',
            status !== 'idle' && 'invisible',
          )}
        >
          Click to copy
        </span>
      </span>

      <a
        href={href ?? `mailto:${email}`}
        aria-label={`Open ${email}`}
        className={cn(
          'relative flex size-7 touch-manipulation items-center justify-center rounded-md outline-hidden transition-[scale,color,background-color] duration-150 ease-out after:absolute after:-inset-1.5 active:scale-[0.96]',
          isDark
            ? 'text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-white'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-foreground',
        )}
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 11 11 5M6 5h5v5" />
        </svg>
      </a>

      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? copiedText : status === 'failed' ? "Couldn't copy" : ''}
      </span>
    </span>
  );
}

function Letter({
  char,
  delay,
  reduceMotion,
}: {
  char: string;
  delay: number;
  reduceMotion: boolean | null;
}) {
  const [faces, setFaces] = useState({ now: char, was: char });
  if (faces.now !== char) setFaces({ now: char, was: faces.now });

  const changed = faces.now !== faces.was;
  return (
    <span className="relative inline-block w-[1ch] shrink-0 whitespace-pre [transform-style:preserve-3d]">
      <motion.span
        key={`in-${faces.now}-${faces.was}`}
        className="block origin-[50%_50%_-0.5em] backface-hidden"
        initial={
          changed
            ? reduceMotion
              ? { opacity: 0 }
              : { rotateX: -90, opacity: 0 }
            : false
        }
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ ...FLIP, delay: reduceMotion ? 0 : delay }}
      >
        {faces.now}
      </motion.span>
      {changed ? (
        <motion.span
          key={`out-${faces.now}-${faces.was}`}
          aria-hidden
          className="absolute inset-0 block origin-[50%_50%_-0.5em] backface-hidden"
          initial={{ rotateX: 0, opacity: 1 }}
          animate={reduceMotion ? { opacity: 0 } : { rotateX: 90, opacity: 0 }}
          transition={{ ...FLIP, delay: reduceMotion ? 0 : delay }}
        >
          {faces.was}
        </motion.span>
      ) : null}
    </span>
  );
}
