import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getAllCategories, getPostsByCategory } from '@/lib/posts';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const cat = getAllCategories().find((c) => c.slug.toLowerCase() === decoded.toLowerCase());
  return {
    title: cat ? `${cat.name} 아카이브` : '카테고리',
    description: `PiWalla ${cat?.name || decoded} 카테고리의 AI 인사이트 모음입니다.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const posts = getPostsByCategory(slug);
  if (posts.length === 0) notFound();

  const decoded = decodeURIComponent(slug);
  const cat = getAllCategories().find((c) => c.slug.toLowerCase() === decoded.toLowerCase());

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
        <h1 className="font-editorial mt-5 text-4xl font-medium text-[#141413]">
          {cat?.name || decoded}
        </h1>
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
              <div className="sm:col-span-9">
                <h2 className="font-editorial text-xl font-medium text-[#141413] group-hover:text-[#005565]">
                  {post.title}
                </h2>
                <p className="mt-1.5 line-clamp-1 text-sm text-[#52504B]">{post.excerpt}</p>
              </div>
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
