'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BrandMark } from './BrandMark';

interface PostThumbnailProps {
  src?: string;
  alt: string;
  category?: string;
  className?: string;
}

export function PostThumbnail({
  src,
  alt,
  category = 'AI Tech',
  className = 'aspect-[16/10]',
}: PostThumbnailProps) {
  const [failed, setFailed] = useState(!src);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden border border-[#141413]/12 bg-[#005565] p-6 text-[#F7F5F0] sm:p-8 ${className}`}
      >
        <div className="flex items-center justify-between border-b border-white/20 pb-3.5">
          <span className="text-xs font-medium tracking-wide text-white/80">
            {category}
          </span>
          <BrandMark size={24} inverted showWordmark={false} />
        </div>
        <p className="font-editorial line-clamp-3 text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden border border-[#141413]/12 bg-[#EFECE4] ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
