import { forwardRef, useId, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const ICON_SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const RISE_STAGGER = 14;
const SETTLE_STAGGER = 8;
const STAGGER_CAP = 8;

export interface FloatingLabelInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'placeholder'> {
  label: string;
  error?: string;
  valid?: boolean;
}

// Adapted faithfully from xevrion/ui-lab floating-label.tsx (compatible with react-hook-form)
export const FloatingLabelInput = forwardRef<HTMLInputElement, FloatingLabelInputProps>(
  function FloatingLabelInput(
    { label, error, valid, className, id: idProp, value, defaultValue, onFocus, onBlur, onChange, ...props },
    ref,
  ) {
    const autoId = useId();
    const id = idProp ?? autoId;
    const errorId = `${id}-error`;
    const reduceMotion = useReducedMotion();
    const [focused, setFocused] = useState(false);
    const [hasLocalValue, setHasLocalValue] = useState(() => Boolean(defaultValue));

    const filled =
      value !== undefined ? String(value).length > 0 : hasLocalValue;
    const floated = focused || filled;
    const invalid = Boolean(error);
    const letters = Array.from(label);

    return (
      <div className={cn('flex flex-col', className)}>
        <div className="relative">
          <input
            ref={ref}
            id={id}
            aria-label={label}
            value={value}
            defaultValue={defaultValue}
            placeholder=" "
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? errorId : undefined}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            onChange={(e) => {
              setHasLocalValue(e.target.value !== '');
              onChange?.(e);
            }}
            className={cn(
              'peer h-[56px] w-full rounded-xl border bg-[#fafbfd] pt-[24px] pr-11 pb-2 pl-4 text-base sm:text-[15px]/5 text-foreground outline-hidden transition-[border-color,background-color] duration-150 ease-out focus:bg-white',
              'focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1',
              invalid
                ? 'border-red-500 focus-visible:outline-red-500'
                : 'border-border focus-visible:outline-accent-cobalt',
            )}
            {...props}
          />

          <label
            htmlFor={id}
            data-floated={floated || undefined}
            className={cn(
              'group/label pointer-events-none absolute top-[18px] left-4 origin-top-left text-[15px]/5 whitespace-nowrap select-none',
              'transition-[scale,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[color]',
              'data-floated:scale-[0.76] data-floated:duration-200',
              invalid
                ? 'text-red-600'
                : 'text-muted-foreground peer-focus:text-accent-cobalt',
            )}
          >
            <span className="sr-only">{label}</span>
            <span aria-hidden="true">
              {letters.map((letter, i) => (
                <span
                  key={i}
                  style={{
                    transitionDelay: `${
                      floated
                        ? Math.min(i, STAGGER_CAP) * RISE_STAGGER
                        : Math.min(letters.length - 1 - i, STAGGER_CAP) * SETTLE_STAGGER
                    }ms`,
                  }}
                  className={cn(
                    'inline-block whitespace-pre',
                    'transition-[translate] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
                    'group-data-floated/label:-translate-y-[12px] group-data-floated/label:duration-200',
                  )}
                >
                  {letter}
                </span>
              ))}
            </span>
          </label>

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute top-[18px] right-3.5 size-5 text-accent-cobalt"
            initial={false}
            animate={
              valid && !invalid
                ? { scale: 1, opacity: 1, filter: 'blur(0px)' }
                : reduceMotion
                  ? { scale: 1, opacity: 0, filter: 'blur(0px)' }
                  : { scale: 0.25, opacity: 0, filter: 'blur(4px)' }
            }
            transition={ICON_SWAP}
          >
            <path d="m3.5 8.5 3 3 6-7" />
          </motion.svg>
        </div>

        <div
          className={cn(
            'grid transition-[grid-template-rows] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
            invalid ? 'grid-rows-[1fr] duration-200' : 'grid-rows-[0fr] duration-150',
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <p
              id={errorId}
              role={invalid ? 'alert' : undefined}
              className={cn(
                'pt-1.5 pl-1 text-[13px] font-medium text-red-600 transition-[opacity,translate] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]',
                invalid
                  ? 'translate-y-0 opacity-100 duration-200'
                  : '-translate-y-1 opacity-0 duration-150 motion-reduce:translate-y-0',
              )}
            >
              {error ?? ''}
            </p>
          </div>
        </div>
      </div>
    );
  },
);

export interface FloatingLabelTextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'placeholder'> {
  label: string;
  error?: string;
}

export const FloatingLabelTextarea = forwardRef<HTMLTextAreaElement, FloatingLabelTextareaProps>(
  function FloatingLabelTextarea(
    { label, error, className, id: idProp, value, defaultValue, onFocus, onBlur, onChange, rows = 4, ...props },
    ref,
  ) {
    const autoId = useId();
    const id = idProp ?? autoId;
    const errorId = `${id}-error`;
    const [focused, setFocused] = useState(false);
    const [hasLocalValue, setHasLocalValue] = useState(() => Boolean(defaultValue));

    const filled = value !== undefined ? String(value).length > 0 : hasLocalValue;
    const floated = focused || filled;
    const invalid = Boolean(error);
    const letters = Array.from(label);

    return (
      <div className={cn('flex flex-col', className)}>
        <div className="relative">
          <textarea
            ref={ref}
            id={id}
            aria-label={label}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            placeholder=" "
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? errorId : undefined}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            onChange={(e) => {
              setHasLocalValue(e.target.value !== '');
              onChange?.(e);
            }}
            className={cn(
              'peer w-full resize-none rounded-xl border bg-[#fafbfd] pt-7 pr-4 pb-3 pl-4 text-base sm:text-[15px]/6 text-foreground outline-hidden transition-[border-color,background-color] duration-150 ease-out focus:bg-white',
              'focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1',
              invalid
                ? 'border-red-500 focus-visible:outline-red-500'
                : 'border-border focus-visible:outline-accent-cobalt',
            )}
            {...props}
          />
          <label
            htmlFor={id}
            data-floated={floated || undefined}
            className={cn(
              'group/label pointer-events-none absolute top-[18px] left-4 origin-top-left text-[15px]/5 whitespace-nowrap select-none',
              'transition-[scale,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[color]',
              'data-floated:scale-[0.76] data-floated:duration-200',
              invalid
                ? 'text-red-600'
                : 'text-muted-foreground peer-focus:text-accent-cobalt',
            )}
          >
            <span className="sr-only">{label}</span>
            <span aria-hidden="true">
              {letters.map((letter, i) => (
                <span
                  key={i}
                  style={{
                    transitionDelay: `${
                      floated
                        ? Math.min(i, STAGGER_CAP) * RISE_STAGGER
                        : Math.min(letters.length - 1 - i, STAGGER_CAP) * SETTLE_STAGGER
                    }ms`,
                  }}
                  className={cn(
                    'inline-block whitespace-pre',
                    'transition-[translate] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
                    'group-data-floated/label:-translate-y-[12px] group-data-floated/label:duration-200',
                  )}
                >
                  {letter}
                </span>
              ))}
            </span>
          </label>
        </div>

        <div
          className={cn(
            'grid transition-[grid-template-rows] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
            invalid ? 'grid-rows-[1fr] duration-200' : 'grid-rows-[0fr] duration-150',
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <p
              id={errorId}
              role={invalid ? 'alert' : undefined}
              className={cn(
                'pt-1.5 pl-1 text-[13px] font-medium text-red-600 transition-[opacity,translate] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]',
                invalid
                  ? 'translate-y-0 opacity-100 duration-200'
                  : '-translate-y-1 opacity-0 duration-150 motion-reduce:translate-y-0',
              )}
            >
              {error ?? ''}
            </p>
          </div>
        </div>
      </div>
    );
  },
);
