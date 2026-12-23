import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseLoader } from '@/components/AdSenseLoader';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://piwalla.com'),
  title: {
    default: 'PiWalla | 크리에이티브 AI 스튜디오, 파이왈라',
    template: '%s — PiWalla',
  },
  description:
    '끝없이 이어지는 π(Pi)와 꾼을 뜻하는 Walla의 결합. 자율적인 AI 에이전트와 MCP 아키텍처로 콘텐츠, 브랜드, 니치 제품을 설계하고 실행하는 크리에이티브 AI 스튜디오입니다.',
  icons: {
    icon: '/images/brand/piwalla-mark.png',
    apple: '/images/brand/piwalla-mark.png',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://piwalla.com',
    siteName: 'PiWalla',
    title: 'PiWalla | 크리에이티브 AI 스튜디오, 파이왈라',
    description:
      '자율적인 AI 에이전트와 MCP 아키텍처로 콘텐츠, 브랜드, 니치 제품을 설계하고 실행하는 크리에이티브 AI 스튜디오.',
    images: [
      {
        url: '/images/brand/hero-poster.jpg',
        width: 1280,
        height: 720,
        alt: 'PiWalla — Independent AI Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PiWalla | 크리에이티브 AI 스튜디오',
    description: 'AI로 실질적 가치를 만드는 크리에이티브 AI 스튜디오, 파이왈라.',
    images: ['/images/brand/hero-poster.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PiWalla',
    url: 'https://piwalla.com',
    logo: 'https://piwalla.com/images/brand/piwalla-mark.svg',
    description:
      '자율적인 AI 에이전트와 MCP 아키텍처로 콘텐츠, 브랜드, 니치 제품을 설계하고 실행하는 크리에이티브 AI 스튜디오',
  };

  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Noto+Serif+KR:wght@400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <meta name="google-adsense-account" content="ca-pub-5869046027152945" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#141413] antialiased">
        <AdSenseLoader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
