'use client';

import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSenseSlotProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  layout?: 'in-article';
  className?: string;
}

const AD_CLIENT = 'ca-pub-5869046027152945';
const ALLOWED_HOSTS = new Set(['piwalla.com', 'www.piwalla.com']);

export function AdSenseSlot({
  slot,
  format = 'auto',
  layout,
  className = '',
}: AdSenseSlotProps) {
  const [allowedHost, setAllowedHost] = useState(false);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (ALLOWED_HOSTS.has(window.location.hostname)) {
      setAllowedHost(true);
    }
  }, []);

  useEffect(() => {
    if (!allowedHost || !slot || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // AdSense script not ready yet or blocked by adblocker
    }
  }, [allowedHost, slot]);

  if (!allowedHost || !slot) {
    return null;
  }

  return (
    <div
      className={`my-8 overflow-hidden border-y border-[#141413]/10 bg-[#F7F5F0]/60 py-4 text-center ${className}`}
      aria-label="광고"
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block', textAlign: 'center' }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        {...(layout ? { 'data-ad-layout': layout } : {})}
        data-full-width-responsive="true"
      />
    </div>
  );
}
