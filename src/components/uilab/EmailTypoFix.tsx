import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const COMMON = [
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'aol.com',
  'live.com',
  'msn.com',
  'proton.me',
  'protonmail.com',
  'me.com',
  'mac.com',
  'googlemail.com',
  'yandex.com',
  'gmx.com',
  'hey.com',
  'fastmail.com',
  'zoho.com',
  'comcast.net',
  'yahoo.co.uk',
  'hotmail.co.uk',
];

const KNOWN = new Set([
  ...COMMON,
  'ymail.com',
  'mail.com',
  'email.com',
  'gmx.de',
  'gmx.net',
  'web.de',
  'live.co.uk',
  'pm.me',
  'hey.co',
]);

const TLD_SLIPS: Record<string, string> = {
  con: 'com',
  cmo: 'com',
  ocm: 'com',
  vom: 'com',
  xom: 'com',
  comm: 'com',
  cpm: 'com',
  cim: 'com',
  nte: 'net',
  ent: 'net',
  ner: 'net',
  ogr: 'org',
  rog: 'org',
  orh: 'org',
};

function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

export function suggestEmail(email: string): string | null {
  const at = email.lastIndexOf('@');
  if (at < 1) return null;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();
  if (domain.length < 4 || !domain.includes('.') || KNOWN.has(domain)) return null;
  let best: string | null = null;
  let bestDistance = Infinity;
  for (const candidate of COMMON) {
    const d = distance(domain, candidate);
    if (d < bestDistance) {
      best = candidate;
      bestDistance = d;
    }
  }
  if (best && bestDistance <= (best.length >= 9 ? 2 : 1)) {
    return `${local}@${best}`;
  }
  const dot = domain.lastIndexOf('.');
  const fix = TLD_SLIPS[domain.slice(dot + 1)];
  return fix ? `${local}@${domain.slice(0, dot)}.${fix}` : null;
}

type Glyph = { key: string; char: string; kind: 'keep' | 'move' | 'new' };

function morphPlan(from: string, to: string) {
  const n = from.length;
  const m = to.length;
  const lcs = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] =
        from[i] === to[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const kept = new Map<number, number>();
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (from[i] === to[j]) kept.set(j++, i++);
    else if (lcs[i + 1][j] >= lcs[i][j + 1]) i++;
    else j++;
  }
  const used = new Set(kept.values());
  const before: Glyph[] = [...from].map((char, i) => ({ key: `k${i}`, char, kind: 'keep' }));
  const after: Glyph[] = [...to].map((char, j) => {
    const i = kept.get(j);
    if (i !== undefined) return { key: `k${i}`, char, kind: 'keep' };
    const spare = [...from].findIndex((c, k) => c === char && !used.has(k));
    if (spare >= 0) {
      used.add(spare);
      return { key: `k${spare}`, char, kind: 'move' };
    }
    return { key: `n${j}`, char, kind: 'new' };
  });
  return { before, after };
}

type Morph = { from: string; to: string; stage: 0 | 1; range: [number, number] };
const MORPH_MS = 1200;

// Adapted faithfully from xevrion/ui-lab email-typo-fix.tsx (controlled field for react-hook-form)
export function EmailTypoField({
  label = 'Work email',
  value,
  onChange,
  onBlur,
  error,
  name = 'email',
  className,
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  name?: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const id = useId();
  const [checked, setChecked] = useState(value);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [morph, setMorph] = useState<Morph | null>(null);
  const [focused, setFocused] = useState(false);
  const [previous, setPrevious] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  if (previous !== value) {
    setPrevious(value);
    const keystroke =
      Math.abs(value.length - previous.length) <= 1 &&
      (value.startsWith(previous) || previous.startsWith(value));
    if (!keystroke) setChecked(value);
    if (morph && value !== morph.to) setMorph(null);
  }

  useEffect(() => {
    if (checked === value) return;
    const t = window.setTimeout(() => setChecked(value), 650);
    return () => window.clearTimeout(t);
  }, [value, checked]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const suggestion =
    checked === value && !dismissed.includes(value.toLowerCase())
      ? suggestEmail(value.trim())
      : null;

  const fix = { start: 0, end: 0 };
  if (suggestion) {
    const from = value.trim();
    while (
      fix.start < Math.min(from.length, suggestion.length) &&
      from[fix.start] === suggestion[fix.start]
    ) {
      fix.start++;
    }
    let tail = 0;
    while (
      tail < Math.min(from.length, suggestion.length) - fix.start &&
      from[from.length - 1 - tail] === suggestion[suggestion.length - 1 - tail]
    ) {
      tail++;
    }
    fix.end = Math.max(fix.start + 1, suggestion.length - tail);
  }

  const accept = () => {
    if (!suggestion) return;
    const input = inputRef.current;
    const from = value.trim();
    const fits = input ? input.scrollWidth <= input.clientWidth : false;
    onChange(suggestion);
    setChecked(suggestion);
    if (!reduceMotion && fits) {
      setMorph({ from, to: suggestion, stage: 0, range: [fix.start, fix.end] });
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setMorph((m) => (m ? { ...m, stage: 1 } : m))),
      );
      timers.current.push(window.setTimeout(() => setMorph(null), MORPH_MS));
    }
    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(suggestion.length, suggestion.length);
    });
  };

  const morphGlyphs = morph
    ? morph.stage === 0
      ? morphPlan(morph.from, morph.to).before
      : morphPlan(morph.from, morph.to).after
    : [];
  let changed = 0;

  const floated = focused || value.length > 0;
  const invalid = Boolean(error);
  const letters = Array.from(label);

  return (
    <div className={cn('flex flex-col', className)}>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={name}
          aria-label={label}
          type="text"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder=" "
          value={value}
          aria-invalid={invalid || undefined}
          aria-describedby={`${id}-note`}
          onFocus={() => setFocused(true)}
          onChange={(e) => {
            setMorph(null);
            onChange(e.target.value);
          }}
          onBlur={() => {
            setFocused(false);
            setChecked(value);
            onBlur?.();
          }}
          className={cn(
            'peer h-[56px] w-full rounded-xl border bg-[#fafbfd] pt-[24px] pr-4 pb-2 pl-4 text-base sm:text-[15px]/5 text-foreground outline-hidden [font-kerning:none] [font-variant-ligatures:none] transition-[border-color,background-color] duration-150 ease-out focus:bg-white',
            'focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1',
            invalid
              ? 'border-red-500 focus-visible:outline-red-500'
              : 'border-border focus-visible:outline-accent-cobalt',
            morph && 'text-transparent caret-transparent',
          )}
        />

        <label
          htmlFor={id}
          data-floated={floated || undefined}
          className={cn(
            'group/label pointer-events-none absolute top-[18px] left-4 origin-top-left text-[15px]/5 whitespace-nowrap select-none',
            'transition-[scale,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[color]',
            'data-floated:scale-[0.76] data-floated:duration-200',
            invalid ? 'text-red-600' : 'text-muted-foreground peer-focus:text-accent-cobalt',
          )}
        >
          <span className="sr-only">{label}</span>
          <span aria-hidden="true">
            {letters.map((letter, i) => (
              <span
                key={i}
                style={{
                  transitionDelay: `${
                    floated ? Math.min(i, 8) * 14 : Math.min(letters.length - 1 - i, 8) * 8
                  }ms`,
                }}
                className={cn(
                  'inline-block whitespace-pre transition-[translate] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
                  'group-data-floated/label:-translate-y-[12px] group-data-floated/label:duration-200',
                )}
              >
                {letter}
              </span>
            ))}
          </span>
        </label>

        {morph && (
          <LayoutGroup id={`${id}-morph`}>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-end pb-[10px] px-4 text-base sm:text-[15px]/5 whitespace-pre text-foreground [font-kerning:none] [font-variant-ligatures:none]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {morphGlyphs.map((glyph, index) => {
                  const order = glyph.kind === 'keep' ? 0 : changed++;
                  return (
                    <motion.span
                      key={glyph.key}
                      layout="position"
                      className="relative inline-block"
                      style={{ transformPerspective: 120 }}
                      initial={{ opacity: 0, rotateX: -90, y: '30%' }}
                      animate={{
                        opacity: 1,
                        rotateX: 0,
                        y: glyph.kind === 'move' ? ['0%', '-40%', '0%'] : '0%',
                      }}
                      exit={{
                        opacity: 0,
                        rotateX: 90,
                        y: '-30%',
                        transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
                      }}
                      transition={{
                        type: 'spring',
                        visualDuration: 0.38,
                        bounce: 0,
                        delay: order * 0.04,
                        y: { duration: 0.42, ease: [0.77, 0, 0.175, 1] },
                      }}
                    >
                      {glyph.char}
                      {morph.stage === 1 && index >= morph.range[0] && index < morph.range[1] && (
                        <span
                          className="absolute inset-x-0 -bottom-[2px] h-0.5 rounded-full bg-accent-cobalt/70 opacity-0"
                          ref={(el) => {
                            const run = el?.animate(
                              [
                                { opacity: 0 },
                                { opacity: 1, offset: 0.25 },
                                { opacity: 1, offset: 0.65 },
                                { opacity: 0 },
                              ],
                              { duration: 1050, delay: 220, easing: 'ease-out' },
                            );
                            return () => run?.cancel();
                          }}
                        />
                      )}
                    </motion.span>
                  );
                })}
              </AnimatePresence>
            </span>
          </LayoutGroup>
        )}
      </div>

      {/* Reserved suggestion / error slot — avoids layout shift */}
      <div id={`${id}-note`} aria-live="polite" className="min-h-[26px] pt-1.5">
        <AnimatePresence initial={false} mode="wait">
          {suggestion ? (
            <motion.div
              key="suggest"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-1 rounded-lg bg-[#eef4fc] border border-[#bfdbfe] px-2.5 py-1.5"
            >
              <button
                type="button"
                onClick={accept}
                className="flex min-h-[32px] flex-1 items-center text-left text-[13px] text-foreground cursor-pointer"
              >
                <span className="[overflow-wrap:anywhere]">
                  Did you mean{' '}
                  <span className="font-medium">
                    {suggestion.slice(0, fix.start)}
                    <span className="font-semibold text-accent-cobalt underline decoration-accent-cobalt/50 decoration-2 underline-offset-2">
                      {suggestion.slice(fix.start, fix.end)}
                    </span>
                    {suggestion.slice(fix.end)}
                  </span>
                  ?
                </span>
              </button>
              <button
                type="button"
                aria-label={`No, keep ${value.trim()}`}
                onClick={() => {
                  setDismissed((d) => [...d, value.toLowerCase()]);
                  inputRef.current?.focus();
                }}
                className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-white hover:text-foreground cursor-pointer"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
                  <path d="m4.5 4.5 7 7M11.5 4.5l-7 7" />
                </svg>
              </button>
            </motion.div>
          ) : invalid ? (
            <motion.p
              key="error"
              role="alert"
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="pl-1 text-[13px] font-medium text-red-600"
            >
              {error}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
