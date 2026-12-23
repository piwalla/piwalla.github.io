'use client';

import { useEffect } from 'react';

const ALLOWED_HOSTS = new Set(['piwalla.com', 'www.piwalla.com']);
const ADSENSE_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5869046027152945';

export function AdSenseLoader() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!ALLOWED_HOSTS.has(window.location.hostname)) return;

    if (document.querySelector(`script[src="${ADSENSE_SRC}"]`)) return;

    const script = document.createElement('script');
    script.src = ADSENSE_SRC;
    script.async = true;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }, []);

  return null;
}
