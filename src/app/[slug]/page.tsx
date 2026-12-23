import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getAllPostsDetail, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { PostThumbnail } from '@/components/PostThumbnail';
import { AdSenseSlot } from '@/components/AdSenseSlot';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPostsDetail();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: '페이지를 찾을 수 없습니다' };
  }

  const canonicalUrl = `https://piwalla.com/${encodeURIComponent(post.slug)}/`;
  const ogImage = post.thumbnail || '/images/brand/hero-poster.jpg';

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'ko_KR',
      url: canonicalUrl,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: ['PiWalla'],
      images: [{ url: ogImage, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);
  const primaryCategory = post.categories[0] || { name: 'AI Tech', slug: 'ai-tech' };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: 'PiWalla',
      url: 'https://piwalla.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'PiWalla',
      logo: {
        '@type': 'ImageObject',
        url: 'https://piwalla.com/images/brand/piwalla-mark.svg',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://piwalla.com/${encodeURIComponent(post.slug)}/`,
    },
  };

  const faqJsonLd =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null;

  return (
    <div className="bg-[#F7F5F0] pt-12 pb-24 md:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="mx-auto max-w-6xl px-6">
        {/* Top Breadcrumb Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#141413]/14 pb-4">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#52504B] hover:text-[#005565]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            인사이트 목록
          </Link>
          <div className="flex items-center gap-2 text-xs text-[#7C7A74]">
            <Link href="/" className="hover:text-[#005565]">
              홈
            </Link>
            <span>·</span>
            <Link
              href={`/category/${encodeURIComponent(primaryCategory.slug)}/`}
              className="hover:text-[#005565]"
            >
              {primaryCategory.name}
            </Link>
          </div>
        </div>

        {/* Editorial Article + Sticky Index */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="border border-[#141413]/12 bg-white p-7 sm:p-12 lg:col-span-8">
            <header className="border-b border-[#141413]/14 pb-8">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#7C7A74]">
                {post.categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${encodeURIComponent(cat.slug)}/`}
                    className="font-medium text-[#005565] underline decoration-[#005565]/30 underline-offset-4 hover:decoration-[#005565]"
                  >
                    {cat.name}
                  </Link>
                ))}
                <span>·</span>
                <time dateTime={post.date}>{post.date}</time>
                <span>·</span>
                <span>{post.readingTime}분 읽기</span>
              </div>

              <h1 className="font-editorial mt-5 text-3xl font-medium leading-[1.28] tracking-[-0.025em] text-[#141413] sm:text-4xl">
                {post.title}
              </h1>
            </header>

            <div className="mt-8">
              <PostThumbnail
                src={post.thumbnail}
                alt={post.title}
                category={primaryCategory.name}
                className="aspect-[16/9]"
              />
            </div>

            {/* AdSense Top Unit (piwalla-insight) */}
            <AdSenseSlot
              key={`ad-top-${post.id}`}
              slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP || '2498267174'}
              format="auto"
            />

            <div
              className="piwalla-prose mt-10"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />

            {post.faqs && post.faqs.length > 0 && (
              <section
                aria-label="자주 묻는 질문"
                className="mt-12 border-t border-[#141413]/14 pt-8"
              >
                <h2 className="text-lg font-bold tracking-[-0.02em] text-[#141413]">
                  자주 묻는 질문
                </h2>
                <dl className="mt-5 divide-y divide-[#141413]/12 border-y border-[#141413]/12">
                  {post.faqs.map((faq) => (
                    <div key={faq.question} className="py-4">
                      <dt className="text-sm font-bold text-[#141413] sm:text-base">
                        Q. {faq.question}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-[#52504B]">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* AdSense Bottom Unit (piwalla-insight) */}
            <AdSenseSlot
              key={`ad-bottom-${post.id}`}
              slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM || '2498267174'}
              format="auto"
            />

            {post.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#141413]/14 pt-6 text-xs">
                <span className="text-[#7C7A74]">태그</span>
                {post.tags.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/tag/${encodeURIComponent(t.slug)}/`}
                    className="font-mono-meta text-[#005565] hover:underline"
                  >
                    #{t.name}
                  </Link>
                ))}
              </div>
            )}
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              {post.headings.length > 0 && (
                <div className="border-t border-[#141413]/20 pt-5">
                  <h2 className="text-xs font-semibold text-[#005565]">
                    목차
                  </h2>
                  <nav className="mt-4 space-y-2.5" aria-label="목차">
                    {post.headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block text-sm leading-snug text-[#52504B] transition-colors hover:text-[#005565] ${
                          h.level === 3 ? 'pl-4 text-xs text-[#7C7A74]' : 'font-medium'
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div className="border-t border-[#141413]/20 bg-[#005565] p-6 text-[#F7F5F0]">
                <p className="text-sm font-semibold text-white">
                  PiWalla
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  자율 AI 에이전트와 MCP로 콘텐츠·브랜드·니치 제품을 직접 설계하는 크리에이티브 AI 스튜디오입니다.
                </p>
                <Link
                  href="/about/"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  브랜드 소개 <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Posts — Editorial Archive Rows */}
        {relatedPosts.length > 0 && (
          <section className="mt-20 border-t border-[#141413]/14 pt-12">
            <div className="mb-6 flex items-end justify-between">
              <h2 className="font-editorial text-2xl font-medium text-[#141413]">
                함께 읽으면 좋은 글
              </h2>
              <Link href="/blog/" className="text-sm font-medium text-[#005565] hover:underline">
                전체 보기
              </Link>
            </div>

            <div className="divide-y divide-[#141413]/14 border-y border-[#141413]/14">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/${encodeURIComponent(rp.slug)}/`}
                  className="group grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-[#EFECE4]/60 sm:grid-cols-12 sm:items-center sm:px-3"
                >
                  <time className="font-mono-meta text-xs text-[#7C7A74] sm:col-span-2" dateTime={rp.date}>
                    {rp.date}
                  </time>
                  <h3 className="font-editorial text-lg font-medium text-[#141413] group-hover:text-[#005565] sm:col-span-9">
                    {rp.title}
                  </h3>
                  <span className="hidden justify-end text-[#005565] sm:col-span-1 sm:flex">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
