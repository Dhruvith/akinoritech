import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type PromiseToastStatus = 'idle' | 'loading' | 'success' | 'error';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const ICON_SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const MORPH = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const INSTANT = { duration: 0 };

// Adapted faithfully from xevrion/ui-lab promise-toast.tsx (never clips error text or Retry)
export function PromiseToastPill({
  status,
  message,
  onRetry,
  className,
}: {
  status: PromiseToastStatus;
  message: string;
  onRetry?: () => void;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn('min-h-[44px] flex items-center max-w-full', className)}>
      <AnimatePresence initial={false} mode="wait">
        {status !== 'idle' && (
          <motion.div
            key={`${status}-${message}`}
            layout="size"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 6, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 4, scale: reduceMotion ? 1 : 0.98, transition: { duration: 0.14, ease: EASE_OUT } }}
            transition={reduceMotion ? INSTANT : MORPH}
            role="status"
            aria-live="polite"
            className={cn(
              'inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full bg-white border border-border py-1.5 pl-3.5 text-[13.5px] text-foreground shadow-raised',
              status === 'error' && onRetry ? 'pr-1.5' : 'pr-4',
            )}
          >
            <motion.span
              aria-hidden="true"
              className={cn(
                'grid size-4 place-items-center shrink-0',
                status === 'error' && 'text-red-600',
                status === 'success' && 'text-accent-cobalt',
              )}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduceMotion ? INSTANT : ICON_SWAP}
            >
              <StatusIcon status={status} />
            </motion.span>
            <span className="font-medium leading-snug">{message}</span>
            {status === 'error' && onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="ml-1 shrink-0 min-h-[34px] touch-manipulation rounded-full bg-muted px-3.5 text-xs font-semibold text-foreground hover:bg-border transition-colors cursor-pointer"
              >
                Retry
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatusIcon({ status }: { status: Exclude<PromiseToastStatus, 'idle'> }) {
  const props = {
    viewBox: '0 0 16 16',
    className: 'size-4',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  if (status === 'loading') {
    return (
      <svg {...props} className="size-4 animate-[spin_700ms_linear_infinite] motion-reduce:animate-[spin_1.6s_linear_infinite]">
        <circle cx="8" cy="8" r="6" opacity={0.22} />
        <path d="M8 2a6 6 0 0 1 6 6" />
      </svg>
    );
  }
  if (status === 'success') {
    return (
      <svg {...props}>
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 5v3.25" />
      <path d="M8 10.75h.01" strokeWidth={2} />
    </svg>
  );
}
