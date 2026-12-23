import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getAllTags, getPostsByTag } from '@/lib/posts';

interface TagPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTags().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  return {
    title: `#${decoded}`,
    description: `PiWalla #${decoded} 태그가 포함된 아티클 목록입니다.`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { slug } = await params;
  const posts = getPostsByTag(slug);
  if (posts.length === 0) notFound();

  const decoded = decodeURIComponent(slug);

  return (
    <div className="bg-[#F7F5F0] pt-16 pb-24 md:pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <Link
          href="/blog/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#52504B] hover:text-[#005565]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          전체 인사이트
        </Link>
        <h1 className="font-editorial mt-5 text-4xl font-medium text-[#141413]">#{decoded}</h1>
        <p className="mt-2 text-xs text-[#7C7A74]">총 {posts.length}개의 글</p>

        <div className="mt-10 divide-y divide-[#141413]/14 border-y border-[#141413]/14">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/${encodeURIComponent(post.slug)}/`}
              className="group grid grid-cols-1 gap-2 py-6 transition-colors hover:bg-[#EFECE4]/60 sm:grid-cols-12 sm:items-center sm:px-3"
            >
              <time className="font-mono-meta text-xs text-[#7C7A74] sm:col-span-2" dateTime={post.date}>
                {post.date}
              </time>
              <h2 className="font-editorial text-xl font-medium text-[#141413] group-hover:text-[#005565] sm:col-span-9">
                {post.title}
              </h2>
              <span className="hidden justify-end text-[#005565] sm:col-span-1 sm:flex">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
