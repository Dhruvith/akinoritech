import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const OPEN = `transform 460ms ${EASE}`;
const CLOSE = `transform 280ms ${EASE}, visibility 0s 280ms`;
const FADE_OPEN = `opacity 460ms ${EASE}`;
const FADE_CLOSE = `opacity 280ms ${EASE}`;
const FLICK_VELOCITY = 0.11;
const DISMISS_DISTANCE = 0.25;

// Adapted faithfully from xevrion/ui-lab sheet.tsx
export function Sheet({
  open,
  onOpenChange,
  label,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  label: string;
  children: React.ReactNode;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; startTime: number; dy: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    sheetRef.current?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      previous?.focus({ preventScroll: true });
    };
  }, [open, onOpenChange]);

  const settle = (close: boolean) => {
    const sheet = sheetRef.current;
    const backdrop = backdropRef.current;
    if (!sheet || !backdrop) return;
    sheet.style.transition = close ? CLOSE : OPEN;
    sheet.style.transform = close ? 'translateY(100%)' : 'translateY(0)';
    backdrop.style.transition = close ? FADE_CLOSE : FADE_OPEN;
    backdrop.style.opacity = close ? '0' : '1';
    if (close) onOpenChange(false);
  };

  return (
    <>
      <div
        ref={backdropRef}
        aria-hidden
        className={cn(
          'fixed inset-0 z-[70] bg-[#061224]/45 backdrop-blur-[2px]',
          !open && 'pointer-events-none',
        )}
        style={{ opacity: open ? 1 : 0, transition: open ? FADE_OPEN : FADE_CLOSE }}
        onClick={() => onOpenChange(false)}
      />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        inert={!open}
        className={cn(
          'fixed inset-x-0 bottom-0 z-[75] mx-auto w-full max-w-xl cursor-grab touch-none overscroll-contain rounded-t-[26px] bg-background px-6 sm:px-8 pt-3 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-[0_0_0_1px_var(--border),0_-12px_48px_rgba(6,18,36,0.18)] outline-hidden active:cursor-grabbing motion-reduce:transition-none!',
          'after:absolute after:inset-x-0 after:top-full after:h-[50vh] after:bg-background after:shadow-[1px_0_0_var(--border),-1px_0_0_var(--border)]',
          open ? 'visible' : 'invisible',
        )}
        style={{
          transform: open ? 'translateY(0)' : 'translateY(100%)',
          transition: open ? OPEN : CLOSE,
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          if ((e.target as HTMLElement).closest('button, a, input, textarea')) return;
          drag.current = {
            startY: e.clientY,
            startTime: performance.now(),
            dy: 0,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.style.transition = 'none';
          if (backdropRef.current) backdropRef.current.style.transition = 'none';
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          let dy = e.clientY - drag.current.startY;
          if (dy < 0) dy = -Math.pow(-dy, 0.7);
          drag.current.dy = dy;
          e.currentTarget.style.transform = `translateY(${dy}px)`;
          const progress = Math.max(dy, 0) / e.currentTarget.offsetHeight;
          if (backdropRef.current) {
            backdropRef.current.style.opacity = String(Math.max(0, 1 - progress));
          }
        }}
        onPointerUp={(e) => {
          if (!drag.current) return;
          const { dy, startTime } = drag.current;
          drag.current = null;
          const velocity = dy / Math.max(1, performance.now() - startTime);
          const height = e.currentTarget.offsetHeight;
          settle(dy > height * DISMISS_DISTANCE || velocity > FLICK_VELOCITY);
        }}
        onPointerCancel={() => {
          if (!drag.current) return;
          drag.current = null;
          settle(false);
        }}
      >
        <div aria-hidden className="mx-auto mb-5 h-1.5 w-11 rounded-full bg-border" />
        {children}
      </div>
    </>
  );
}
