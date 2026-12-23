'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { label: '소개', href: '/about/' },
  { label: '사업 영역', href: '/services/' },
  { label: '인사이트', href: '/blog/' },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#141413]/12 bg-[#F7F5F0]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center" aria-label="PiWalla 홈">
          <BrandMark size={30} inverted={false} />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href.replace(/\/$/, '')));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-[-0.01em] transition-colors ${
                  active
                    ? 'font-semibold text-[#005565] underline decoration-[#005565] decoration-1 underline-offset-8'
                    : 'font-medium text-[#52504B] hover:text-[#141413]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center text-[#141413] md:hidden"
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#141413]/12 bg-[#F7F5F0] px-6 py-4 md:hidden">
          <nav className="flex flex-col divide-y divide-[#141413]/10">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3.5 text-base font-medium text-[#141413] hover:text-[#005565]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
