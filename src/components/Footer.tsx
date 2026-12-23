import React from 'react';
import Link from 'next/link';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="border-t border-[#141413]/14 bg-[#EFECE4] text-[#141413]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-10 border-b border-[#141413]/14 pb-10 md:flex-row md:items-end">
          <div className="max-w-md">
            <Link href="/" className="group inline-flex items-center">
              <BrandMark size={30} />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#52504B]">
              끝없이 이어지는 수학 기호 π(Pi)와 전문가를 뜻하는 Walla의 결합.
              AI 에이전트와 MCP를 활용해 콘텐츠, 브랜드, 니치 제품을 직접 만들고 기록하는 크리에이티브 AI 스튜디오입니다.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-[#52504B]" aria-label="하단 메뉴">
            <Link href="/" className="hover:text-[#005565]">
              홈
            </Link>
            <Link href="/about/" className="hover:text-[#005565]">
              소개
            </Link>
            <Link href="/services/" className="hover:text-[#005565]">
              사업 영역
            </Link>
            <Link href="/blog/" className="hover:text-[#005565]">
              인사이트
            </Link>
            <Link href="/privacy-policy/" className="hover:text-[#005565]">
              개인정보처리방침
            </Link>
          </nav>
        </div>

        <div className="mt-6 text-xs text-[#7C7A74]">
          <p>© {new Date().getFullYear()} PiWalla. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
