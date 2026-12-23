'use client';

import React, { useState } from 'react';

interface HeroVideoProps {
  hasLocalVideo: boolean;
  videoSrc?: string;
}

export function HeroVideo({ hasLocalVideo, videoSrc = '/videos/hero-india-1.mp4' }: HeroVideoProps) {
  const [videoError, setVideoError] = useState(!hasLocalVideo);

  return (
    <figure className="w-full">
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#141413]/15 bg-[#062127] md:aspect-[21/10]">
        <img
          src="/images/brand/hero-poster.jpg"
          alt="인도 바라나시 풍경"
          className="h-full w-full object-cover"
        />

        {!videoError && (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/brand/hero-poster.jpg"
            onError={() => setVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03181D]/40 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      <figcaption className="mt-3 text-xs text-[#7C7A74]">
        인도 바라나시 — 파이왈라 브랜드의 출발점
      </figcaption>
    </figure>
  );
}
