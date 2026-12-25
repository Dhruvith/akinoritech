import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export type SelectOption = { value: string; label: string; detail?: string };

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const ENTER = { duration: 0.16, ease: EASE_OUT };
const EXIT = { duration: 0.1, ease: EASE_OUT };
const ICON_SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const TYPEAHEAD_RESET = 500;

// Adapted faithfully from xevrion/ui-lab select-menu.tsx (full keyboard + typeahead + RHF support)
export function SelectMenu({
  label,
  options,
  value,
  onChange,
  error,
  placeholder = 'Select a service…',
  className,
}: {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const id = useId();
  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const errorId = `${id}-error`;
  const optionId = (i: number) => `${id}-option-${i}`;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ query: '', timer: 0 });
  const lastPointer = useRef({ x: -1, y: -1 });

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;
  const invalid = Boolean(error);

  useEffect(() => {
    const state = typeahead.current;
    return () => clearTimeout(state.timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    return () => document.removeEventListener('pointerdown', onOutside);
  }, [open]);

  const openList = () => {
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const search = (char: string) => {
    const state = typeahead.current;
    clearTimeout(state.timer);
    state.query += char.toLowerCase();
    state.timer = window.setTimeout(() => {
      state.query = '';
    }, TYPEAHEAD_RESET);
    const query = state.query;
    const start = open ? active + 1 : Math.max(0, selectedIndex) + 1;
    for (let n = 0; n < options.length; n++) {
      const idx = (start + n) % options.length;
      if (options[idx].label.toLowerCase().startsWith(query)) {
        if (open) setActive(idx);
        else onChange(options[idx].value);
        return;
      }
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const typing = typeahead.current.query !== '';
    if (!open) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key) && !(e.key === ' ' && typing)) {
        e.preventDefault();
        openList();
        return;
      }
    } else {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((a) => Math.min(options.length - 1, a + 1));
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
        return;
      }
      if (e.key === 'Home') {
        e.preventDefault();
        setActive(0);
        return;
      }
      if (e.key === 'End') {
        e.preventDefault();
        setActive(options.length - 1);
        return;
      }
      if (e.key === 'Enter' || (e.key === ' ' && !typing)) {
        e.preventDefault();
        choose(active);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        setOpen(false);
        return;
      }
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      search(e.key);
    }
  };

  return (
    <div ref={wrapRef} className={cn('relative w-full', className)}>
      <span
        id={labelId}
        className={cn(
          'block text-[11.5px] font-semibold uppercase tracking-[0.12em] mb-1.5',
          invalid ? 'text-red-600' : 'text-muted-foreground',
        )}
      >
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-labelledby={`${labelId} ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          'flex h-[52px] w-full touch-manipulation items-center gap-2 rounded-xl border bg-[#fafbfd] pr-3.5 pl-4 text-left text-base sm:text-[15px] outline-hidden transition-[border-color,background-color,scale] duration-150 ease-out select-none cursor-pointer hover:bg-white focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1 active:scale-[0.995] motion-reduce:transition-[border-color,background-color]',
          invalid
            ? 'border-red-500 focus-visible:outline-red-500'
            : open
              ? 'border-accent-cobalt bg-white focus-visible:outline-accent-cobalt'
              : 'border-border focus-visible:outline-accent-cobalt',
        )}
      >
        <span
          id={`${id}-value`}
          className={cn(
            'flex-1 truncate',
            selectedOption ? 'text-foreground' : 'text-muted-foreground',
          )}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 text-muted-foreground transition-[rotate] duration-200',
            open && 'rotate-180 text-foreground',
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -2, scale: 0.98, transition: EXIT }}
            transition={ENTER}
            onMouseDown={(e) => e.preventDefault()}
            className="absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-xl border border-border bg-white shadow-raised origin-top"
          >
            <div
              role="listbox"
              id={listId}
              aria-labelledby={labelId}
              className="max-h-72 overscroll-contain overflow-y-auto p-1.5"
            >
              {options.map((option, i) => {
                const isSelected = i === selectedIndex;
                return (
                  <div
                    key={option.value}
                    id={optionId(i)}
                    role="option"
                    aria-selected={isSelected}
                    onPointerMove={(e) => {
                      if (e.pointerType === 'touch') return;
                      const last = lastPointer.current;
                      if (last.x === e.clientX && last.y === e.clientY) return;
                      lastPointer.current = { x: e.clientX, y: e.clientY };
                      if (active !== i) setActive(i);
                    }}
                    onClick={() => choose(i)}
                    className={cn(
                      'flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[14.5px] text-foreground select-none',
                      active === i && 'bg-muted',
                      isSelected && 'font-semibold text-accent-cobalt',
                    )}
                  >
                    <motion.svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="size-4 shrink-0 text-accent-cobalt"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={
                        isSelected
                          ? { scale: 1, opacity: 1 }
                          : reduceMotion
                            ? { opacity: 0 }
                            : { scale: 0.4, opacity: 0 }
                      }
                      transition={ICON_SWAP}
                    >
                      <path d="m3.5 8.5 3 3 6-7" />
                    </motion.svg>
                    <span className="flex-1 truncate">{option.label}</span>
                    {option.detail && (
                      <span className="hidden sm:inline shrink-0 font-mono-tech text-[11px] text-muted-foreground">
                        {option.detail}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={cn(
          'grid transition-[grid-template-rows] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
          invalid ? 'grid-rows-[1fr] duration-200' : 'grid-rows-[0fr] duration-150',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p id={errorId} role={invalid ? 'alert' : undefined} className="pt-1.5 pl-1 text-[13px] font-medium text-red-600">
            {error ?? ''}
          </p>
        </div>
      </div>
    </div>
  );
}
