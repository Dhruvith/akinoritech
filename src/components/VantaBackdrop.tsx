import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

interface VantaEffect {
  destroy: () => void;
}

// Mild, ultra-calm navy WebGL network backdrop using vanta.js + three.
// Lazy-loaded, disposes cleanly, and falls back to static CSS gradient under reduced motion.
export function VantaBackdrop({
  className = '',
  mode = 'net',
}: {
  className?: string;
  mode?: 'net' | 'fog';
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = hostRef.current;
    if (!el || reduceMotion) return;

    let effect: VantaEffect | null = null;
    let cancelled = false;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (cancelled || !hostRef.current) return;

        if (mode === 'fog') {
          const VANTA = (await import('vanta/dist/vanta.fog.min')).default;
          if (cancelled || !hostRef.current) return;
          effect = VANTA({
            el: hostRef.current,
            THREE,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            highlightColor: 0x0a4da2,
            midtoneColor: 0x081e3f,
            lowlightColor: 0x061224,
            baseColor: 0x061224,
            blurFactor: 0.72,
            speed: 0.55,
            zoom: 0.85,
          });
        } else {
          const VANTA = (await import('vanta/dist/vanta.net.min')).default;
          if (cancelled || !hostRef.current) return;
          effect = VANTA({
            el: hostRef.current,
            THREE,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            scale: 1,
            scaleMobile: 1,
            color: 0x1e5ca8,
            backgroundColor: 0x061224,
            points: 7,
            maxDistance: 21,
            spacing: 20,
            showDots: true,
          });
        }
      } catch {
        // Silently retain the crisp navy CSS background if WebGL is unavailable.
      }
    };

    init();

    return () => {
      cancelled = true;
      try {
        effect?.destroy();
      } catch {
        // Safe cleanup if context already lost.
      }
    };
  }, [reduceMotion, mode]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#061224] ${className}`}
    />
  );
}
