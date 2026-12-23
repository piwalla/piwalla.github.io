'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import type { PostSummary } from '@/lib/posts';
import { PostThumbnail } from './PostThumbnail';

interface BlogListClientProps {
  posts: PostSummary[];
  categories: { name: string; slug: string; count: number }[];
}

export function BlogListClient({ posts, categories }: BlogListClientProps) {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk =
        selectedCat === 'all' || p.categories.some((c) => c.slug === selectedCat);
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCat, query]);

  return (
    <div>
      {/* Editorial Filter Bar — underline tabs + hairline search */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-y border-[#141413]/14 py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`text-sm transition-colors ${
              selectedCat === 'all'
                ? 'font-semibold text-[#005565] underline decoration-[#005565] underline-offset-8'
                : 'text-[#52504B] hover:text-[#141413]'
            }`}
          >
            전체 <span className="font-mono-meta text-xs text-[#7C7A74]">({posts.length})</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCat(cat.slug)}
              className={`text-sm transition-colors ${
                selectedCat === cat.slug
                  ? 'font-semibold text-[#005565] underline decoration-[#005565] underline-offset-8'
                  : 'text-[#52504B] hover:text-[#141413]'
              }`}
            >
              {cat.name}{' '}
              <span className="font-mono-meta text-xs text-[#7C7A74]">({cat.count})</span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C7A74]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="아티클 검색..."
            aria-label="아티클 검색"
            className="w-full border-b border-[#141413]/20 bg-transparent py-1.5 pl-6 pr-2 text-sm text-[#141413] placeholder:text-[#7C7A74] focus:border-[#005565] focus:outline-none"
          />
        </div>
      </div>

      {/* Journal Archive List — zero rounded AI card grid */}
      {filtered.length === 0 ? (
        <div className="border-b border-[#141413]/14 py-20 text-center text-sm text-[#7C7A74]">
          검색 조건에 맞는 아티클이 없습니다.
        </div>
      ) : (
        <div className="divide-y divide-[#141413]/14 border-b border-[#141413]/14">
          {filtered.map((post) => (
            <Link
              key={post.id}
              href={`/${encodeURIComponent(post.slug)}/`}
              className="group grid grid-cols-1 gap-6 py-8 transition-colors hover:bg-[#EFECE4]/60 md:grid-cols-12 md:items-center md:px-4"
            >
              <div className="md:col-span-3">
                <PostThumbnail
                  src={post.thumbnail}
                  alt={post.title}
                  category={post.categories[0]?.name || 'AI Tech'}
                  className="aspect-[16/10]"
                />
              </div>

              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#7C7A74]">
                  <span className="font-medium text-[#005565]">
                    {post.categories[0]?.name || 'AI Tech'}
                  </span>
                  <span>·</span>
                  <time dateTime={post.date}>{post.date}</time>
                  <span>·</span>
                  <span>{post.readingTime}분 읽기</span>
                </div>
                <h2 className="font-editorial mt-2.5 text-xl font-medium leading-snug tracking-[-0.02em] text-[#141413] transition-colors group-hover:text-[#005565] sm:text-2xl">
                  {post.title}
                </h2>
                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#52504B]">
                  {post.excerpt}
                </p>
              </div>

              <div className="hidden justify-end text-[#005565] md:col-span-1 md:flex">
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
