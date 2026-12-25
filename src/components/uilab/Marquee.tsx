import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const STOP_MS = 300;
const RESUME_MS = 450;

// Adapted faithfully from xevrion/ui-lab marquee.tsx
export function Marquee({
  items,
  speed = 42,
  direction = 'left',
  label,
  lens = true,
  className,
}: {
  items: string[];
  speed?: number;
  direction?: 'left' | 'right';
  label?: string;
  lens?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);
  const anims = useRef<Animation[]>([]);
  const raf = useRef(0);
  const showLens = lens && !reduceMotion;

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group || reduceMotion) return;

    const run = (el: HTMLElement) =>
      el.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
        {
          duration: (group.offsetWidth / speed) * 1000,
          iterations: Infinity,
          easing: 'linear',
          direction: direction === 'right' ? 'reverse' : 'normal',
        },
      );

    const all = [track, lensRef.current]
      .filter((el): el is HTMLDivElement => el !== null)
      .map(run);
    anims.current = all;

    const ro = new ResizeObserver(() => {
      const next = (group.offsetWidth / speed) * 1000;
      const [a] = all;
      const prev = Number(a.effect?.getTiming().duration) || next;
      if (Math.abs(next - prev) < 1) return;
      const at = (((Number(a.currentTime) || 0) % prev) / prev) * next;
      for (const b of all) {
        b.effect?.updateTiming({ duration: next });
        b.currentTime = at;
      }
    });
    ro.observe(group);

    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
      all.forEach((a) => a.cancel());
      anims.current = [];
    };
  }, [reduceMotion, speed, direction, showLens]);

  const rampTo = (target: number) => {
    const all = anims.current;
    const a = all[0];
    if (!a) return;
    cancelAnimationFrame(raf.current);
    if (target > 0 && a.playState === 'paused') all.forEach((b) => b.play());
    const from = a.playbackRate;
    const ms = (target === 0 ? STOP_MS : RESUME_MS) * Math.abs(target - from);
    const start = performance.now();
    const tick = (now: number) => {
      const t = ms > 0 ? Math.min(1, (now - start) / ms) : 1;
      const e =
        target === 0
          ? 1 - (1 - t) ** 3
          : t < 0.5
            ? 2 * t * t
            : 1 - (-2 * t + 2) ** 2 / 2;
      for (const b of all) b.playbackRate = from + (target - from) * e;
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else if (target === 0) all.forEach((b) => b.pause());
    };
    raf.current = requestAnimationFrame(tick);
  };

  const group = (hidden: boolean) => (
    <ul
      ref={hidden ? undefined : groupRef}
      role={hidden ? undefined : 'list'}
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : label}
      className="flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          {item}
          <span
            aria-hidden
            className="mx-[1em] size-[0.26em] shrink-0 rounded-full bg-current opacity-30"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') rampTo(0);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') rampTo(1);
      }}
      className={cn(
        'relative overflow-hidden py-3 select-none',
        '[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
        reduceMotion &&
          'overflow-x-auto [scrollbar-width:none] select-auto [&::-webkit-scrollbar]:hidden',
        className,
      )}
    >
      <div ref={trackRef} className={cn('flex w-max', showLens && 'opacity-35')}>
        {group(false)}
        {!reduceMotion && group(true)}
      </div>
      {showLens && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 py-3 [mask-image:linear-gradient(to_right,transparent_24%,black_38%,black_62%,transparent_76%)]"
        >
          <div ref={lensRef} className="flex w-max">
            {group(true)}
            {group(true)}
          </div>
        </div>
      )}
    </div>
  );
}
