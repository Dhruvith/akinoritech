import { useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type AccordionItem = {
  question: string;
  answer: string;
  items?: string[];
};

// Adapted faithfully from xevrion/ui-lab accordion.tsx
export function Accordion({
  items,
  defaultOpen = [0],
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number[];
  className?: string;
}) {
  const [open, setOpen] = useState(() => new Set(defaultOpen));
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });
  const headers = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const focusHeader = (index: number) => {
    const count = items.length;
    headers.current[(index + count) % count]?.focus();
  };

  return (
    <div className={cn('w-full divide-y divide-border border-y border-border', className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const headerId = `${baseId}-header-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                ref={(el) => {
                  headers.current[i] = el;
                }}
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                onKeyDown={(e) => {
                  const target = {
                    ArrowDown: i + 1,
                    ArrowUp: i - 1,
                    Home: 0,
                    End: items.length - 1,
                  }[e.key];
                  if (target === undefined) return;
                  e.preventDefault();
                  focusHeader(target);
                }}
                className="group flex min-h-[60px] w-full items-center justify-between gap-5 py-3.5 text-left text-[15.5px] font-medium text-foreground outline-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span className="font-display font-semibold tracking-[-0.015em]">
                  {item.question}
                </span>
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden
                  className={cn(
                    'size-[18px] shrink-0 text-muted-foreground transition-[rotate,color] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-foreground motion-reduce:transition-[color]',
                    isOpen && 'rotate-180 text-foreground',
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
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              inert={!isOpen}
              className={cn(
                'grid ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
                isOpen
                  ? 'grid-rows-[1fr] transition-[grid-template-rows] duration-250'
                  : 'grid-rows-[0fr] transition-[grid-template-rows] duration-200',
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={cn(
                    'relative origin-top transition-[transform,opacity] motion-reduce:transform-none motion-reduce:transition-[opacity]',
                    isOpen
                      ? '[transform:perspective(640px)_rotateX(0deg)] opacity-100 duration-280 ease-[cubic-bezier(0.32,0.72,0,1)]'
                      : '[transform:perspective(640px)_rotateX(-72deg)] opacity-0 duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]',
                  )}
                >
                  <div className="pr-8 pb-6 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                    <p>{item.answer}</p>
                    {item.items && (
                      <ul className="space-y-2 pt-1">
                        {item.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-foreground/90">
                            <span
                              aria-hidden
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cobalt"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <span
                    aria-hidden
                    className={cn(
                      'pointer-events-none absolute inset-0 bg-gradient-to-b from-background to-transparent to-80% transition-[opacity] ease-out motion-reduce:hidden',
                      isOpen ? 'opacity-0 duration-280' : 'opacity-100 duration-150',
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
