import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

type Letter = { id: number; ch: string };
type Exiting = Letter & { left: number };

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
const GLIDE_MS = 440;
const ENTER_MS = 320;
const EXIT_MS = 200;
const STAGGER_MS = 26;

function matchLetters(prev: string[], next: string[]) {
  const dp = Array.from({ length: prev.length + 1 }, () =>
    new Array<number>(next.length + 1).fill(0),
  );
  for (let i = prev.length - 1; i >= 0; i--) {
    for (let j = next.length - 1; j >= 0; j--) {
      dp[i][j] =
        prev[i] === next[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const pairs = new Map<number, number>();
  let i = 0;
  let j = 0;
  while (i < prev.length && j < next.length) {
    if (prev[i] === next[j]) {
      pairs.set(j, i);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return pairs;
}

// Adapted faithfully from xevrion/ui-lab word-rotator.tsx
export function WordRotator({
  words,
  interval = 2800,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const nextId = useRef(words[0].length);
  const [index, setIndex] = useState(0);
  const [letters, setLetters] = useState<Letter[]>(() =>
    [...words[0]].map((ch, id) => ({ id, ch })),
  );
  const [exiting, setExiting] = useState<Exiting[]>([]);

  const box = useRef<HTMLSpanElement>(null);
  const nodes = useRef(new Map<number, HTMLSpanElement>());
  const before = useRef<{
    lefts: Map<number, number>;
    width: number;
    entering: Set<number>;
  } | null>(null);
  const paused = useRef(false);
  const exitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (reduceMotion) return;
    const swapTo = (nextIndex: number) => {
      if (!box.current) return;
      const from = box.current.getBoundingClientRect();
      const s = from.width / (box.current.offsetWidth || 1) || 1;
      const lefts = new Map<number, number>();
      for (const l of letters) {
        const el = nodes.current.get(l.id);
        if (el) lefts.set(l.id, (el.getBoundingClientRect().left - from.left) / s);
      }

      const nextChars = [...words[nextIndex]];
      const pairs = matchLetters(
        letters.map((l) => l.ch),
        nextChars,
      );
      const kept = new Set(pairs.values());
      const entering = new Set<number>();
      const nextLetters = nextChars.map((ch, j) => {
        const p = pairs.get(j);
        if (p !== undefined) return letters[p];
        const l = { id: nextId.current++, ch };
        entering.add(l.id);
        return l;
      });

      before.current = { lefts, width: from.width / s, entering };
      setExiting(
        letters
          .filter((_, idx) => !kept.has(idx))
          .map((l) => ({ ...l, left: lefts.get(l.id) ?? 0 })),
      );
      setLetters(nextLetters);
      setIndex(nextIndex);
      clearTimeout(exitTimer.current);
      exitTimer.current = setTimeout(() => setExiting([]), EXIT_MS + 40);
    };

    const tick = setInterval(() => {
      if (paused.current || document.hidden) return;
      swapTo((index + 1) % words.length);
    }, interval);
    return () => clearInterval(tick);
  }, [index, letters, words, interval, reduceMotion]);

  useEffect(() => () => clearTimeout(exitTimer.current), []);

  useLayoutEffect(() => {
    const prev = before.current;
    const el = box.current;
    if (!prev || !el || reduceMotion) return;
    before.current = null;

    el.getAnimations().forEach((a) => a.cancel());
    for (const l of letters) nodes.current.get(l.id)?.getAnimations().forEach((a) => a.cancel());
    const to = el.getBoundingClientRect();
    const s = to.width / (el.offsetWidth || 1) || 1;
    const toWidth = to.width / s;
    const nows = new Map<number, number>();
    for (const l of letters) {
      const node = nodes.current.get(l.id);
      if (node) nows.set(l.id, (node.getBoundingClientRect().left - to.left) / s);
    }

    if (Math.abs(toWidth - prev.width) > 0.5) {
      el.animate([{ width: `${prev.width}px` }, { width: `${toWidth}px` }], {
        duration: GLIDE_MS,
        easing: EASE_IN_OUT,
      });
    }

    let order = 0;
    for (const l of letters) {
      const node = nodes.current.get(l.id);
      if (!node) continue;
      if (prev.entering.has(l.id)) {
        node.animate(
          [
            { opacity: 0, transform: 'translateY(0.35em)', filter: 'blur(3px)' },
            { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
          ],
          { duration: ENTER_MS, delay: 80 + order++ * STAGGER_MS, easing: EASE_OUT, fill: 'backwards' },
        );
      } else {
        const was = prev.lefts.get(l.id);
        const now = nows.get(l.id);
        if (was === undefined || now === undefined || Math.abs(was - now) < 0.5) continue;
        node.animate(
          [{ transform: `translateX(${was - now}px)` }, { transform: 'translateX(0)' }],
          { duration: GLIDE_MS, easing: EASE_IN_OUT },
        );
      }
    }
  }, [letters, reduceMotion]);

  const exitRef = (node: HTMLSpanElement | null) => {
    if (!node || node.dataset.leaving) return;
    node.dataset.leaving = '1';
    node.animate(
      [
        { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'translateY(-0.3em)', filter: 'blur(3px)' },
      ],
      { duration: EXIT_MS, easing: EASE_OUT, fill: 'forwards' },
    );
  };

  return (
    <span
      className={cn('relative inline-block', className)}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') paused.current = true;
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
    >
      <span className="sr-only">{words.join(', ')}</span>
      <span ref={box} aria-hidden="true" className="relative inline-block text-left whitespace-pre">
        {letters.map((l) => (
          <span
            key={l.id}
            ref={(n) => {
              if (n) nodes.current.set(l.id, n);
              else nodes.current.delete(l.id);
            }}
            className="inline-block"
          >
            {l.ch}
          </span>
        ))}
        {exiting.map((l) => (
          <span
            key={l.id}
            ref={exitRef}
            className="pointer-events-none absolute top-0 inline-block"
            style={{ left: l.left }}
          >
            {l.ch}
          </span>
        ))}
      </span>
    </span>
  );
}
