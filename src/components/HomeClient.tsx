'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PostSummary } from '@/lib/posts';
import { HeroVideo } from './HeroVideo';
import { PostThumbnail } from './PostThumbnail';

interface HomeClientProps {
  latestPosts: PostSummary[];
  totalPosts: number;
  hasLocalVideo: boolean;
}

const PRACTICES = [
  {
    index: '01',
    title: '브랜드 콘텐츠 제작',
    desc: '실사 촬영의 물리적 제약을 줄이고, 브랜드의 철학과 서사를 AI 비주얼·영상 파이프라인으로 정교하게 구현합니다.',
  },
  {
    index: '02',
    title: '데이터 기반 퍼포먼스 전략',
    desc: 'AI 에이전트가 시장 신호와 검색 데이터를 분석해 콘텐츠와 브랜드 성장으로 직결되는 전략을 실행합니다.',
  },
  {
    index: '03',
    title: '니치 브랜드 및 제품 개발',
    desc: '거대 시장이 놓친 결핍을 발굴해 기획부터 MVP 출시, 자체 브랜드 상품화까지 독립적으로 완결합니다.',
  },
  {
    index: '04',
    title: 'MCP 에이전트 자동화',
    desc: '역할이 분리된 AI 에이전트들을 MCP로 연결해 1인 기업의 실행력을 팀 단위로 확장합니다.',
  },
];

const AI_AGENTS = [
  {
    name: '릭샤왈라',
    role: '시각 · 아트 디렉션',
    desc: '브랜드의 시각 언어와 아트워크를 일관된 톤으로 설계하는 전담 화가 에이전트입니다.',
  },
  {
    name: '짜이왈라',
    role: '영상 프로덕션',
    desc: '기획부터 모션, 컷 편집까지 영상 콘텐츠 제작 파이프라인을 구동합니다.',
  },
  {
    name: '도비왈라',
    role: '에디토리얼 · 리서치',
    desc: '기술 트렌드와 실전 실험 과정을 구조화된 아티클로 집필합니다.',
  },
  {
    name: '도사왈라',
    role: '데이터 · 전략',
    desc: '시장 수요와 퍼포먼스 지표를 분석해 다음 실행 우선순위를 도출합니다.',
  },
];

export function HomeClient({ latestPosts, totalPosts, hasLocalVideo }: HomeClientProps) {
  const [featuredPost, ...archivePosts] = latestPosts;

  return (
    <div className="bg-[#F7F5F0] text-[#141413]">
      {/* 1. HERO + VARANASI FILM FRAME */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <h1 className="font-editorial text-[1.75rem] font-medium leading-[1.28] tracking-[-0.03em] text-[#141413] sm:text-5xl sm:leading-[1.18] md:text-[3.75rem]">
              AI로 실질적 가치를 만드는
              <br />
              크리에이티브 AI 스튜디오,{' '}
              <span className="inline-block">파이왈라.</span>
            </h1>
          </div>

          <div className="md:col-span-4">
            <p className="text-[15px] leading-[1.8] text-[#52504B]">
              끝없이 이어지는 수학 기호 π(Pi)와 전문가를 뜻하는 Walla의 결합.
              외부 의뢰 없이 자율 AI 에이전트와 MCP로 자체 브랜드, 콘텐츠, 니치 제품을 직접 만들고 기록합니다.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
              <Link
                href="/about/"
                className="group inline-flex items-center gap-1.5 text-[#005565] underline decoration-[#005565]/40 underline-offset-4 transition-colors hover:decoration-[#005565]"
              >
                브랜드 소개
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/blog/"
                className="group inline-flex items-center gap-1.5 text-[#141413] underline decoration-[#141413]/30 underline-offset-4 transition-colors hover:text-[#005565] hover:decoration-[#005565]"
              >
                인사이트 ({totalPosts})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <HeroVideo hasLocalVideo={hasLocalVideo} />
        </motion.div>
      </section>

      {/* 2. CORE PRACTICE */}
      <section className="border-t border-[#141413]/14 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-editorial text-3xl font-medium leading-snug tracking-[-0.025em] text-[#141413]">
                혼자서 팀처럼 움직이는
                <br />
                네 가지 실행 영역
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#52504B]">
                모든 프로젝트는 자체 브랜드와 실험을 위해 설계되며, 그 과정과 결과는 기록으로 축적됩니다.
              </p>
              <Link
                href="/services/"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#005565] underline decoration-[#005565]/40 underline-offset-4 hover:decoration-[#005565]"
              >
                사업 영역 자세히 보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="md:col-span-8">
              <div className="divide-y divide-[#141413]/14 border-y border-[#141413]/14">
                {PRACTICES.map((item) => (
                  <div
                    key={item.index}
                    className="grid grid-cols-1 gap-3 px-2 py-7 transition-colors hover:bg-[#EFECE4]/70 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4"
                  >
                    <span className="font-mono-meta text-xs text-[#005565] sm:col-span-1">
                      {item.index}
                    </span>
                    <h3 className="font-editorial text-xl font-medium text-[#141413] sm:col-span-5">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#52504B] sm:col-span-6">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEEP PETROL TEAL BAND — MCP AI SQUAD */}
      <section className="bg-[#005565] py-24 text-[#F7F5F0]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-white/20 pb-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="font-editorial text-3xl font-medium leading-tight tracking-[-0.025em] text-white sm:text-4xl">
                MCP로 연결된
                <br />
                네 명의 전문 AI 에이전트
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-sm leading-relaxed text-white/80">
                각자의 전문 영역을 가진 AI 에이전트들이 MCP 위에서 유기적으로 협업하며,
                아이디어의 경계를 넘어 실제 브랜드와 제품으로 연결합니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/20 border-b border-white/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {AI_AGENTS.map((agent) => (
              <div key={agent.name} className="flex flex-col justify-between py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                <div>
                  <h3 className="font-editorial text-2xl font-medium text-white">
                    {agent.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/70">
                    {agent.role}
                  </p>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-white/85">
                  {agent.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSIGHTS ARCHIVE */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#141413]/14 pb-6 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.025em] text-[#141413]">
              최신 AI 인사이트
            </h2>
            <Link
              href="/blog/"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#005565] underline decoration-[#005565]/40 underline-offset-4 hover:decoration-[#005565]"
            >
              전체 {totalPosts}개 글 보기
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {featuredPost && (
            <Link
              href={`/${encodeURIComponent(featuredPost.slug)}/`}
              className="group grid grid-cols-1 gap-8 border-b border-[#141413]/14 py-12 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-6">
                <PostThumbnail
                  src={featuredPost.thumbnail}
                  alt={featuredPost.title}
                  category={featuredPost.categories[0]?.name || 'AI Tech'}
                  className="aspect-[16/10]"
                />
              </div>
              <div className="md:col-span-6 md:pl-4">
                <div className="flex items-center gap-3 text-xs text-[#7C7A74]">
                  <span className="font-medium text-[#005565]">
                    {featuredPost.categories[0]?.name || 'AI Tech'}
                  </span>
                  <span>·</span>
                  <time dateTime={featuredPost.date}>{featuredPost.date}</time>
                  <span>·</span>
                  <span>{featuredPost.readingTime}분 읽기</span>
                </div>
                <h3 className="font-editorial mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-[#141413] transition-colors group-hover:text-[#005565] sm:text-3xl">
                  {featuredPost.title}
                </h3>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#52504B] sm:text-[15px]">
                  {featuredPost.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#005565]">
                  글 읽기 <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          )}

          <div className="divide-y divide-[#141413]/14 border-b border-[#141413]/14">
            {archivePosts.map((post) => (
              <Link
                key={post.id}
                href={`/${encodeURIComponent(post.slug)}/`}
                className="group grid grid-cols-1 gap-2 px-2 py-5 transition-colors hover:bg-[#EFECE4]/70 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3"
              >
                <time
                  dateTime={post.date}
                  className="text-xs text-[#7C7A74] sm:col-span-2"
                >
                  {post.date}
                </time>
                <h3 className="font-editorial text-lg font-medium leading-snug text-[#141413] transition-colors group-hover:text-[#005565] sm:col-span-7">
                  {post.title}
                </h3>
                <span className="text-xs text-[#52504B] sm:col-span-2">
                  {post.categories[0]?.name || 'AI Tech'}
                </span>
                <span className="hidden justify-end text-[#005565] sm:col-span-1 sm:flex">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
