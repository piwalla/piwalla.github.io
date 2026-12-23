import React from 'react';

interface BrandMarkProps {
  size?: number;
  inverted?: boolean;
  showWordmark?: boolean;
  className?: string;
}

export function BrandMark({
  size = 34,
  inverted = false,
  showWordmark = true,
  className = '',
}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/brand/piwalla-mark.png"
        alt="PiWalla 로고"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0 rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
      {showWordmark && (
        <span
          className={`text-lg font-bold tracking-[-0.03em] ${
            inverted ? 'text-white' : 'text-[#141413]'
          }`}
        >
          PiWalla
        </span>
      )}
    </span>
  );
}
