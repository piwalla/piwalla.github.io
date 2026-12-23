import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F5F0] px-6 text-center">
      <BrandMark size={44} showWordmark={false} />
      <h1 className="font-editorial mt-6 text-3xl font-medium text-[#141413]">
        요청하신 페이지를 찾을 수 없습니다.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#52504B]">
        주소가 변경되었거나 존재하지 않는 페이지입니다. 홈 또는 Insights 아카이브에서 원하시는 콘텐츠를 찾아보세요.
      </p>
      <div className="mt-8 flex items-center gap-6 text-sm font-medium">
        <Link
          href="/"
          className="bg-[#005565] px-6 py-2.5 text-[#F7F5F0] transition-colors hover:bg-[#003B47]"
        >
          홈으로 이동
        </Link>
        <Link
          href="/blog/"
          className="text-[#141413] underline decoration-[#141413]/30 underline-offset-4 hover:text-[#005565]"
        >
          Insights 보기
        </Link>
      </div>
    </div>
  );
}
