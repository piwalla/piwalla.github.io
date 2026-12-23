import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '소개',
  description:
    '끝없이 이어지는 π(Pi)와 꾼을 뜻하는 Walla의 결합. AI 에이전트와 MCP로 미래형 스튜디오 모델을 직접 실험하고 기록하는 파이왈라의 철학입니다.',
};

const AGENTS = [
  {
    name: '릭샤왈라',
    role: '시각 · 아트 디렉션',
    desc: '브랜드의 아이덴티티를 일관된 시각 언어와 그래픽으로 구현하는 전담 화가 에이전트입니다.',
  },
  {
    name: '짜이왈라',
    role: '영상 프로덕션',
    desc: '실사 촬영을 최소화하고 AI 모션과 영상으로 브랜드 서사를 제작합니다.',
  },
  {
    name: '도비왈라',
    role: '에디토리얼 · 리서치',
    desc: '기술 트렌드와 실전 실험 과정을 구조화된 콘텐츠와 아티클로 기록합니다.',
  },
  {
    name: '도사왈라',
    role: '데이터 · 전략',
    desc: '시장 데이터와 니치 수요를 분석하여 실행 가능한 전략과 우선순위를 설계합니다.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F7F5F0] text-[#141413]">
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 md:pt-24">
        <h1 className="font-editorial max-w-4xl text-4xl font-medium leading-[1.18] tracking-[-0.03em] sm:text-5xl md:text-[3.5rem]">
          끝없이 이어지는 π(Pi),
          <br />
          AI 시대의 새로운 꾼(Walla).
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-[1.85] text-[#52504B]">
          PiWalla(파이왈라)는 끝없이 이어지는 수학 기호 π(Pi)와 힌디어로 &lsquo;~을 하는 전문 꾼&rsquo;을 뜻하는
          Walla(왈라)의 합성어입니다. 치열한 삶의 현장인 인도 바라나시에서 얻은 영감이 파이왈라 브랜드의 출발점이었습니다.
        </p>

        {/* 15s Kinetic Brand Motion Graphic */}
        <figure className="mt-12 w-full">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#141413]/15 bg-[#005565]">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/brand/about-motion-poster.jpg"
              className="h-full w-full object-cover"
            >
              <source src="/videos/about-motion-15s.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption className="mt-3 text-xs text-[#7C7A74]">
            파이왈라 브랜드 필름 — π + Walla · 4인의 AI 에이전트와 5년의 비전
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-[#141413]/14 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-editorial text-2xl font-medium leading-snug text-[#141413]">
                파이왈라는 이렇게 움직입니다
              </h2>
            </div>

            <div className="space-y-6 text-[15px] leading-[1.9] text-[#252422] md:col-span-8">
              <p>
                현장의 수많은 전통적 직무가 빠르게 AI로 재편되고 있습니다. 과거 &lsquo;꾼&rsquo;으로 불리던
                역할들이 진화하여, 이제는 소수의 인간 디렉터와 전문화된 AI 에이전트로 이루어진 새로운 형태의
                기업이 등장하고 있습니다.
              </p>
              <p>
                파이왈라는 다가올 미래의 스튜디오 모델을 직접 실험하고 기록하는 크리에이티브 AI 스튜디오입니다.
                외부 의뢰를 받지 않고, 역할이 명확히 부여된 AI 에이전트들을 MCP로 연결해 자체 콘텐츠,
                브랜드, 니치 제품을 설계하고 실행합니다.
              </p>
              <p className="border-l-2 border-[#005565] pl-5 font-editorial text-lg text-[#141413]">
                &ldquo;앞으로의 5년은 도전, 시도, 실패, 성공을 반복하며 미래형 1인 기업 모델을 기록하는 성장기입니다.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#141413]/14 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-editorial text-2xl font-medium text-[#141413]">
                5년의 목표
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#141413]/14 border-y border-[#141413]/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:col-span-8">
              <div className="py-6 sm:px-6 sm:first:pl-0">
                <p className="font-editorial text-4xl font-medium text-[#005565]">15+</p>
                <p className="mt-2 text-sm text-[#52504B]">자체 브랜드 니치 제품 발굴</p>
              </div>
              <div className="py-6 sm:px-6">
                <p className="font-editorial text-4xl font-medium text-[#005565]">250+</p>
                <p className="mt-2 text-sm text-[#52504B]">MCP 기반 자동화 워크플로우</p>
              </div>
              <div className="py-6 sm:px-6 sm:last:pr-0">
                <p className="font-editorial text-4xl font-medium text-[#005565]">100+</p>
                <p className="mt-2 text-sm text-[#52504B]">실전 성공·실패 아카이브 기록</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#141413]/14 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-editorial text-2xl font-medium text-[#141413]">
                MCP로 협업하는 AI 팀원들
              </h2>
              <Link
                href="/blog/"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#005565] underline decoration-[#005565]/40 underline-offset-4 hover:decoration-[#005565]"
              >
                실행 기록 읽기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#141413]/14 border-y border-[#141413]/14 md:col-span-8">
              {AGENTS.map((agent) => (
                <div
                  key={agent.name}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="sm:col-span-4">
                    <h3 className="font-editorial text-xl font-medium text-[#141413]">{agent.name}</h3>
                    <p className="mt-0.5 text-xs text-[#005565]">{agent.role}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#52504B] sm:col-span-8">{agent.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
