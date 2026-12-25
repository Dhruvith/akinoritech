import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type FilterListItem = {
  id: string;
  name: string;
  category: string;
  meta?: string;
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const ICON_SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const PILL = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const SLIDE = { duration: 0.25, ease: EASE_OUT };
const LEAVE = { duration: 0.15, ease: EASE_OUT };
const ENTER = { duration: 0.2, ease: EASE_OUT };
const EMPTY_IN = { duration: 0.2, ease: EASE_OUT, delay: 0.08 };
const INSTANT = { duration: 0 };

// Adapted faithfully from xevrion/ui-lab filter-list.tsx
export function FilterList({
  items,
  categories,
  label = 'Filter',
  placeholder = 'Search…',
  className,
}: {
  items: FilterListItem[];
  categories: string[];
  label?: string;
  placeholder?: string;
  className?: string;
}) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const needle = query.trim().toLowerCase();
  const visible = items.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      (item.name.toLowerCase().includes(needle) ||
        (item.meta ?? '').toLowerCase().includes(needle)),
  );

  const [announced, setAnnounced] = useState('');
  const count = visible.length;
  const touched = query !== '' || category !== 'All' || announced !== '';
  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(
      () => setAnnounced(count === 1 ? '1 result' : `${count} results`),
      500,
    );
    return () => clearTimeout(timer);
  }, [count, touched]);

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="relative">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute top-[15px] left-3.5 size-[18px] text-muted-foreground"
        >
          <circle cx="7" cy="7" r="4.25" />
          <path d="m10.25 10.25 3 3" />
        </svg>
        <label htmlFor={`${id}-q`} className="sr-only">
          {label}
        </label>
        <input
          ref={inputRef}
          id={`${id}-q`}
          type="search"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={query}
          aria-controls={`${id}-list`}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Escape' || query === '') return;
            e.preventDefault();
            setQuery('');
          }}
          className="h-12 w-full rounded-xl border border-border bg-[#fafbfd] pr-12 pl-11 text-base sm:text-[15px] text-foreground outline-hidden placeholder:text-muted-foreground focus:bg-white focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1 focus-visible:outline-accent-cobalt [&::-webkit-search-cancel-button]:appearance-none"
        />
        <button
          type="button"
          aria-label="Clear search"
          tabIndex={query === '' ? -1 : undefined}
          aria-hidden={query === '' || undefined}
          onClick={() => {
            setQuery('');
            inputRef.current?.focus();
          }}
          className={cn(
            'absolute top-1 right-1 flex size-10 touch-manipulation items-center justify-center rounded-lg text-muted-foreground outline-hidden transition-[scale,color,background-color] duration-150 ease-out cursor-pointer hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-cobalt active:scale-[0.96]',
            query === '' && 'pointer-events-none',
          )}
        >
          <motion.svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            aria-hidden="true"
            className="size-[18px]"
            initial={false}
            animate={
              query !== ''
                ? { scale: 1, opacity: 1 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { scale: 0.3, opacity: 0 }
            }
            transition={ICON_SWAP}
          >
            <path d="m4.75 4.75 6.5 6.5M11.25 4.75l-6.5 6.5" />
          </motion.svg>
        </button>
      </div>

      <div
        role="group"
        aria-label="Category"
        className="flex flex-wrap gap-1 rounded-2xl sm:rounded-full bg-muted p-1"
      >
        {['All', ...categories].map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c)}
              className={cn(
                'relative min-h-[38px] sm:h-9 flex-1 touch-manipulation rounded-full px-3 text-[13px] font-medium whitespace-nowrap outline-hidden cursor-pointer transition-[color] duration-150 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-cobalt',
                active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {active && (
                <motion.span
                  layoutId={`${id}-pill`}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white shadow-raised"
                  transition={reduceMotion ? INSTANT : PILL}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        layoutScroll
        tabIndex={0}
        role="region"
        aria-label="Filter results"
        className="relative max-h-[320px] min-h-[200px] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-white p-2 outline-hidden focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-accent-cobalt"
      >
        <ul id={`${id}-list`} aria-label="Results" className="relative divide-y divide-border/70">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item) => (
              <motion.li
                key={item.id}
                layout="position"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(3px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={reduceMotion ? { opacity: 0, transition: LEAVE } : { opacity: 0, scale: 0.98, transition: LEAVE }}
                transition={reduceMotion ? { ...ENTER, layout: INSTANT } : { ...ENTER, layout: SLIDE }}
                className="flex min-h-[48px] items-center justify-between gap-4 px-3 py-2.5"
              >
                <span className="text-[14.5px] font-medium text-foreground">
                  <Highlight text={item.name} needle={needle} />
                </span>
                <span className="shrink-0 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.category}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <AnimatePresence initial={false}>
          {visible.length === 0 && (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: EMPTY_IN }}
              exit={{ opacity: 0, transition: INSTANT }}
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center text-[15px] text-muted-foreground"
            >
              <span className="font-medium text-foreground">No matches</span>
              <span className="text-[13px]">Try another keyword or filter.</span>
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <span className="sr-only" aria-live="polite">
        {announced}
      </span>
    </div>
  );
}

function Highlight({ text, needle }: { text: string; needle: string }) {
  const at = needle ? text.toLowerCase().indexOf(needle) : -1;
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[4px] bg-[#dbeafe] px-0.5 text-foreground">
        {text.slice(at, at + needle.length)}
      </mark>
      {text.slice(at + needle.length)}
    </>
  );
}
