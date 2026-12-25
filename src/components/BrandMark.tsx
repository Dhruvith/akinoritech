import logoMarkLight from '@/assets/logo-mark-light.png';
import logoMarkDark from '@/assets/logo-mark.png';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  className?: string;
}

export function BrandMark({
  variant = 'dark',
  showSubtitle = false,
  className = '',
}: BrandMarkProps) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <img
        src={isLight ? logoMarkLight : logoMarkDark}
        alt=""
        aria-hidden="true"
        width={42}
        height={36}
        decoding="async"
        className="h-8 sm:h-9 w-auto object-contain shrink-0"
      />
      <span translate="no" className="flex flex-col leading-none">
        <span
          className={`font-display text-[16px] sm:text-[17px] font-bold tracking-[0.22em] ${
            isLight ? 'text-white' : 'text-[#07152B]'
          }`}
        >
          AKINORI
        </span>
        {showSubtitle && (
          <span
            className={`font-mono-tech mt-1 text-[9px] sm:text-[9.5px] font-medium uppercase tracking-[0.26em] ${
              isLight ? 'text-[#7DD3FC]' : 'text-[#0A4DA2]'
            }`}
          >
            Technologies
          </span>
        )}
      </span>
    </span>
  );
}
