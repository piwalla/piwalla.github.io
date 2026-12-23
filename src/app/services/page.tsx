import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '사업 영역',
  description:
    '파이왈라가 AI 에이전트와 데이터 전략을 바탕으로 자체 전개하는 콘텐츠, 퍼포먼스 마케팅, 니치 제품 개발 및 이커머스 실행 영역입니다.',
};

const FOCUS_AREAS = [
  {
    number: '01',
    title: '브랜드 콘텐츠 제작',
    description:
      'AI 디지털 콘텐츠 파이프라인을 통해 브랜드의 철학과 아이덴티티를 감각적으로 구현합니다. 실사 촬영의 물리적 제약을 줄이고, 공감받는 브랜드 스토리를 빠르고 일관되게 생산합니다.',
    scope: ['AI 비주얼 · 영상 프로덕션', '브랜드 톤앤매너 자동화', '에디토리얼 리서치 아카이브'],
  },
  {
    number: '02',
    title: '디지털 마케팅 및 데이터 전략',
    description:
      '데이터 분석을 통해 효율적인 퍼포먼스 중심의 마케팅 전략을 설계합니다. AI 에이전트가 시장 반응과 숨겨진 니즈를 포착해 콘텐츠와 채널 성장을 연결합니다.',
    scope: ['검색 최적화 및 콘텐츠 퍼널', '트렌드 모니터링 에이전트', '퍼포먼스 지표 자동 분석'],
  },
  {
    number: '03',
    title: '니치 브랜드 및 제품 개발',
    description:
      '거대 시장이 놓친 니치마켓을 발굴해 제품 기획부터 MVP 출시, 브랜드 스토리텔링까지 완결합니다. 문제를 정확히 해결하는 작지만 강한 자체 브랜드를 만듭니다.',
    scope: ['니치 수요 발굴 및 빠른 검증', '브랜드 아이덴티티 일괄 설계', '자체 상품 라인업 구축'],
  },
  {
    number: '04',
    title: '이커머스 자동화 솔루션',
    description:
      'AI 툴과 MCP 워크플로우를 결합해 상품 기획, 상세 페이지, 마케팅 운영까지 1인 기업이 감당할 수 있는 최적의 온라인 커머스 시스템을 연구하고 적용합니다.',
    scope: ['커머스 비주얼 · 카피 자동 생성', '반복 운영 워크플로우 자동화', '1인 운영 최적화 아키텍처'],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#F7F5F0] text-[#141413]">
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 md:pt-24">
        <h1 className="font-editorial max-w-4xl text-4xl font-medium leading-[1.18] tracking-[-0.03em] sm:text-5xl">
          파이왈라가 집중하는
          <br />
          네 가지 실행 영역.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52504B]">
          파이왈라는 외부 용역을 수행하지 않고, 자체 브랜드와 콘텐츠, 니치 제품, 자동화 시스템 구축에
          모든 AI 에이전트 역량을 집중합니다.
        </p>
      </section>

      <section className="border-t border-[#141413]/14 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="divide-y divide-[#141413]/14 border-b border-[#141413]/14">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.number}
                className="grid grid-cols-1 gap-6 py-12 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-1">
                  <span className="font-mono-meta text-xs text-[#005565]">{area.number}</span>
                </div>
                <div className="md:col-span-4">
                  <h2 className="font-editorial text-2xl font-medium text-[#141413]">
                    {area.title}
                  </h2>
                </div>
                <div className="md:col-span-7">
                  <p className="text-[15px] leading-[1.85] text-[#252422]">{area.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#141413]/10 pt-4 text-xs text-[#52504B]">
                    {area.scope.map((s) => (
                      <li key={s}>· {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-b border-[#141413]/14 pb-12 sm:flex-row sm:items-center">
            <p className="font-editorial text-2xl font-medium text-[#141413]">
              파이왈라의 실전 AI 리서치와 실험 기록을 확인해 보세요.
            </p>
            <Link
              href="/blog/"
              className="group inline-flex shrink-0 items-center gap-2 bg-[#005565] px-6 py-3 text-sm font-medium text-[#F7F5F0] transition-colors hover:bg-[#003B47]"
            >
              인사이트 보기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
