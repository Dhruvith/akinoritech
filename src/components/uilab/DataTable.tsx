import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type CapabilityTrack = 'Core Solution' | 'Transformation Practice';

export interface CapabilityRow {
  id: string;
  index: string;
  name: string;
  track: CapabilityTrack;
  focus: string;
  primaryOutcome: string;
  summary: string;
  anchor: string;
}

type SortKey = 'name' | 'track' | 'focus' | 'primaryOutcome' | 'index';
type Sort = { key: SortKey; dir: 'asc' | 'desc' } | null;

const COLUMNS: { key: SortKey; label: string; numeric?: boolean }[] = [
  { key: 'index', label: '#' },
  { key: 'name', label: 'Capability' },
  { key: 'track', label: 'Track' },
  { key: 'focus', label: 'Primary Focus' },
  { key: 'primaryOutcome', label: 'Business Outcome' },
];

// Orders Transformation Practices ahead of Core Solutions when sorted ascending.
const TRACK_RANK: Record<CapabilityTrack, number> = {
  'Transformation Practice': 0,
  'Core Solution': 1,
};

// No bounce: rows that overshoot would briefly sit in the wrong order. (xevrion/ui-lab)
const REORDER = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const ICON_SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const STROKE = {
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function compare(a: CapabilityRow, b: CapabilityRow, key: SortKey) {
  if (key === 'track') return TRACK_RANK[a.track] - TRACK_RANK[b.track];
  return a[key].localeCompare(b[key]);
}

export function CapabilitiesDataTable({
  rows,
  onInquireSelected,
  onViewDetails,
  className,
}: {
  rows: CapabilityRow[];
  onInquireSelected?: (selected: CapabilityRow[]) => void;
  onViewDetails?: (row: CapabilityRow) => void;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [sort, setSort] = useState<Sort>(null);
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  // Holds the last count while the bulk toolbar slides away, so it never reads "0".
  const [shownCount, setShownCount] = useState(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const allRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const selectedRows = rows.filter((r) => selected.has(r.id));
  const count = selectedRows.length;
  const all = count > 0 && count === rows.length;
  const some = count > 0 && !all;
  const open = count > 0;

  if (open && count !== shownCount) setShownCount(count);

  // indeterminate only exists as a DOM property, never as an attribute.
  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = some;
  }, [some]);

  const sorted = sort
    ? [...rows].sort(
        (a, b) => compare(a, b, sort.key) * (sort.dir === 'asc' ? 1 : -1),
      )
    : rows;

  // Ascending, descending, then back to the original order.
  const cycle = (key: SortKey) =>
    setSort((s) =>
      s?.key !== key
        ? { key, dir: 'asc' }
        : s.dir === 'asc'
          ? { key, dir: 'desc' }
          : null,
    );

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const copyBrief = () => {
    const text = selectedRows
      .map((r) => `${r.index}. ${r.name} (${r.track}) — ${r.summary}`)
      .join('\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  };

  const headerEdge = scrolled
    ? 'shadow-[0_1px_0_var(--border)]'
    : 'shadow-[0_1px_0_var(--border)]';

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-2xl bg-background shadow-raised',
        className,
      )}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) setSelected(new Set());
      }}
    >
      <motion.div
        layoutScroll
        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 0)}
        className="max-h-[540px] overflow-auto overscroll-contain"
      >
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              <th
                scope="col"
                className={cn(
                  'sticky top-0 z-10 w-11 bg-background pl-4 sm:pl-5 text-left transition-[box-shadow] duration-150 ease-out',
                  headerEdge,
                )}
              >
                <Checkbox
                  ref={allRef}
                  checked={all}
                  disabled={rows.length === 0}
                  onChange={() =>
                    setSelected(all ? new Set() : new Set(rows.map((r) => r.id)))
                  }
                  label="Select all capabilities"
                />
              </th>
              {COLUMNS.map((col) => {
                const dir = sort?.key === col.key ? sort.dir : null;
                const responsiveClass =
                  col.key === 'index'
                    ? 'hidden sm:table-cell w-11'
                    : col.key === 'track'
                      ? 'hidden sm:table-cell'
                      : col.key === 'focus'
                        ? 'hidden md:table-cell'
                        : col.key === 'primaryOutcome'
                          ? 'hidden lg:table-cell'
                          : '';
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={
                      dir === 'asc'
                        ? 'ascending'
                        : dir === 'desc'
                          ? 'descending'
                          : 'none'
                    }
                    className={cn(
                      'sticky top-0 z-10 h-12 bg-background px-1.5 sm:px-2 font-normal transition-[box-shadow] duration-150 ease-out',
                      headerEdge,
                      col.numeric ? 'text-right' : 'text-left',
                      responsiveClass,
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => cycle(col.key)}
                      className={cn(
                        'inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[12.5px] font-medium whitespace-nowrap outline-hidden select-none cursor-pointer',
                        'transition-[scale,color,background-color] duration-150 ease-out hover:bg-foreground/[0.05] hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-foreground active:scale-[0.96] motion-reduce:transition-[color,background-color]',
                        dir ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {col.label}
                      <SortArrow dir={dir} />
                    </button>
                  </th>
                );
              })}
              <th
                scope="col"
                className={cn(
                  'sticky top-0 z-10 h-12 bg-background pr-4 sm:pr-5 pl-1 text-right font-normal transition-[box-shadow] duration-150 ease-out',
                  headerEdge,
                )}
              >
                <span className="sr-only">Details</span>
              </th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence initial={false}>
              {sorted.map((row) => {
                const isSelected = selected.has(row.id);
                return (
                  <motion.tr
                    key={row.id}
                    layout={reduceMotion ? false : 'position'}
                    transition={{ layout: REORDER }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.15, ease: EASE_OUT },
                    }}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('label,button,a')) return;
                      toggle(row.id);
                    }}
                    className={cn(
                      'group cursor-pointer transition-[background-color] duration-150 ease-out',
                      isSelected
                        ? 'bg-[#0a4da2]/[0.055]'
                        : 'hover:bg-foreground/[0.025]',
                    )}
                  >
                    <Cell className="w-11 pl-4 sm:pl-5">
                      <Checkbox
                        checked={isSelected}
                        onChange={() => toggle(row.id)}
                        label={`Select ${row.name}`}
                      />
                    </Cell>
                    <Cell className="hidden sm:table-cell w-11 font-mono text-[12px] text-muted-foreground tabular-nums">
                      {row.index}
                    </Cell>
                    <Cell className="font-medium text-foreground">
                      <span className="font-display text-[14px] sm:text-[14.5px] font-semibold tracking-[-0.015em] text-foreground block leading-snug">
                        {row.name}
                      </span>
                      <span className="sm:hidden mt-1 block text-[11.5px] font-medium text-muted-foreground">
                        {row.track}
                      </span>
                    </Cell>
                    <Cell className="hidden sm:table-cell whitespace-nowrap">
                      <TrackBadge track={row.track} />
                    </Cell>
                    <Cell className="hidden md:table-cell text-[13.5px] text-muted-foreground">
                      {row.focus}
                    </Cell>
                    <Cell className="hidden lg:table-cell text-[13.5px] text-foreground/90 whitespace-nowrap">
                      {row.primaryOutcome}
                    </Cell>
                    <Cell className="pr-3 sm:pr-5 pl-1 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onViewDetails?.(row)}
                        className="inline-flex h-10 sm:h-8 touch-manipulation items-center gap-1 rounded-full px-2.5 sm:px-3 text-[12.5px] font-medium text-accent-cobalt transition-colors hover:bg-[#0a4da2]/[0.08] cursor-pointer"
                      >
                        Details
                        <svg aria-hidden {...STROKE} className="size-3.5">
                          <path d="M5 11 11 5M6 5h5v5" />
                        </svg>
                      </button>
                    </Cell>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>

        {rows.length === 0 && (
          <p className="flex h-44 items-center justify-center text-sm text-muted-foreground">
            No matching capabilities in this track.
          </p>
        )}

        {/* Lets the last rows scroll clear of the floating bulk action toolbar. */}
        <div aria-hidden className="h-16" />
      </motion.div>

      {/* Signature xevrion/ui-lab floating bulk action pill (mobile-safe at 375px) */}
      <div
        role="toolbar"
        aria-label="Selected capabilities actions"
        inert={!open}
        className={cn(
          'absolute inset-x-0 bottom-3.5 mx-auto flex h-11 w-fit max-w-[calc(100%-16px)] items-center gap-0.5 rounded-full bg-foreground py-1 pr-1 pl-3 sm:pl-4 text-[12.5px] sm:text-[13.5px] text-background shadow-raised',
          'transition-[translate,opacity] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]',
          open
            ? 'translate-y-0 opacity-100 duration-200'
            : 'translate-y-[calc(100%+16px)] opacity-0 duration-150 motion-reduce:translate-y-0',
        )}
      >
        <span className="pr-2 whitespace-nowrap tabular-nums font-medium">
          {shownCount}
          <span className="hidden sm:inline"> selected</span>
        </span>
        <span aria-hidden className="mr-0.5 sm:mr-1 h-4 w-px bg-background/20 shrink-0" />
        <BarButton onClick={copyBrief}>
          <span aria-hidden className="grid size-4 shrink-0">
            <SwapIcon visible={!copied} reduceMotion={reduceMotion}>
              <rect x="5" y="5" width="8" height="8" rx="1.5" />
              <path d="M3 10.5V4a1 1 0 0 1 1-1h6.5" />
            </SwapIcon>
            <SwapIcon visible={copied} reduceMotion={reduceMotion}>
              <path d="m3.5 8.5 3 3 6-7" />
            </SwapIcon>
          </span>
          <span>{copied ? 'Copied' : 'Copy'}</span>
          <span className="hidden sm:inline">{copied ? '' : 'brief'}</span>
        </BarButton>
        <BarButton
          onClick={() => {
            onInquireSelected?.(selectedRows);
          }}
        >
          <svg aria-hidden {...STROKE} className="size-4 shrink-0">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
          <span>Inquire</span>
          <span className="hidden sm:inline">selected</span>
        </BarButton>
        <button
          type="button"
          onClick={() => setSelected(new Set())}
          aria-label="Clear selection"
          className="ml-0.5 flex size-9 shrink-0 touch-manipulation items-center justify-center rounded-full text-background/70 transition-colors hover:bg-background/15 hover:text-background cursor-pointer"
        >
          <svg aria-hidden {...STROKE} className="size-3.5">
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>

      <span className="sr-only" aria-live="polite">
        {open ? `${count} selected` : ''}
        {copied ? ', brief copied' : ''}
      </span>
    </div>
  );
}

function Cell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <td
      className={cn(
        'h-16 border-t border-border px-4 align-middle group-first:border-t-transparent',
        className,
      )}
    >
      {children}
    </td>
  );
}

function TrackBadge({ track }: { track: CapabilityTrack }) {
  const isPractice = track === 'Transformation Practice';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium whitespace-nowrap',
        isPractice
          ? 'bg-[#0a4da2]/[0.09] text-[#0a4da2]'
          : 'bg-foreground/[0.055] text-foreground/85',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-1.5 rounded-full',
          isPractice ? 'bg-[#0a4da2]' : 'bg-foreground/45',
        )}
      />
      {track}
    </span>
  );
}

function Checkbox({
  ref,
  checked,
  disabled,
  onChange,
  label,
}: {
  ref?: React.Ref<HTMLInputElement>;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  label: string;
}) {
  const mark =
    'pointer-events-none col-start-1 row-start-1 size-3 text-background transition-[scale,opacity,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]';
  const hidden =
    'scale-[0.25] opacity-0 blur-[4px] motion-reduce:scale-100 motion-reduce:blur-[0px]';
  return (
    <label className="-m-2.5 grid size-9 cursor-pointer place-items-center">
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        aria-label={label}
        className={cn(
          'peer col-start-1 row-start-1 size-4 cursor-pointer appearance-none rounded-[5px] bg-background shadow-[inset_0_0_0_1.5px_var(--border)] outline-hidden disabled:cursor-default disabled:opacity-50',
          'transition-[background-color,box-shadow,scale] duration-150 ease-out active:scale-[0.96] motion-reduce:transition-[background-color,box-shadow]',
          'hover:shadow-[inset_0_0_0_1.5px_var(--muted-foreground)] checked:bg-foreground checked:shadow-none indeterminate:bg-foreground indeterminate:shadow-none',
          'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground',
        )}
      />
      <svg
        aria-hidden
        {...STROKE}
        strokeWidth={2}
        className={cn(
          mark,
          hidden,
          'peer-checked:scale-100 peer-checked:opacity-100 peer-checked:blur-[0px]',
        )}
      >
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
      <svg
        aria-hidden
        {...STROKE}
        strokeWidth={2}
        className={cn(
          mark,
          hidden,
          'peer-indeterminate:scale-100 peer-indeterminate:opacity-100 peer-indeterminate:blur-[0px]',
        )}
      >
        <path d="M4 8h8" />
      </svg>
    </label>
  );
}

function SortArrow({ dir }: { dir: 'asc' | 'desc' | null }) {
  return (
    <svg
      aria-hidden
      {...STROKE}
      className={cn(
        'size-3.5 shrink-0 transition-[rotate,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]',
        dir === null && 'opacity-30',
        dir === 'desc' ? 'rotate-180' : 'rotate-0',
      )}
    >
      <path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7" />
    </svg>
  );
}

function BarButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-9 items-center gap-1.5 rounded-full px-3 font-medium whitespace-nowrap outline-hidden select-none cursor-pointer transition-[scale,background-color] duration-150 ease-out hover:bg-background/15 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-background active:scale-[0.96] motion-reduce:transition-[background-color]"
    >
      {children}
    </button>
  );
}

function SwapIcon({
  visible,
  reduceMotion,
  children,
}: {
  visible: boolean;
  reduceMotion: boolean | null;
  children: React.ReactNode;
}) {
  const hidden = reduceMotion
    ? { opacity: 0 }
    : { scale: 0.25, opacity: 0, filter: 'blur(4px)' };
  return (
    <motion.svg
      {...STROKE}
      className="col-start-1 row-start-1 size-4"
      initial={false}
      animate={visible ? { scale: 1, opacity: 1, filter: 'blur(0px)' } : hidden}
      transition={ICON_SWAP}
    >
      {children}
    </motion.svg>
  );
}
