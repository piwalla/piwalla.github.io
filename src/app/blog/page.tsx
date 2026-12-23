import type { Metadata } from 'next';
import { getAllCategories, getAllPosts } from '@/lib/posts';
import { BlogListClient } from '@/components/BlogListClient';

export const metadata: Metadata = {
  title: '인사이트',
  description:
    'AI 코딩 에이전트, 영상·음악 생성 AI, 1인 기업 자동화 전략까지 파이왈라의 리서치와 실전 인사이트 아카이브입니다.',
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div className="bg-[#F7F5F0] pt-16 pb-24 md:pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <h1 className="font-editorial text-4xl font-medium tracking-[-0.03em] text-[#141413] sm:text-5xl">
            AI 인사이트
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#52504B]">
            최신 AI 에이전트, 크리에이티브 도구, 1인 기업 자동화 워크플로우를 직접 검증하고 정리한
            기록입니다.
          </p>
        </div>

        <BlogListClient posts={posts} categories={categories} />
      </div>
    </div>
  );
}
