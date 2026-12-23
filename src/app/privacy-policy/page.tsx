import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: 'PiWalla(piwalla.com) 웹사이트의 개인정보처리방침 및 쿠키·광고 안내입니다.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F7F5F0] pt-16 pb-24 md:pt-24">
      <article className="mx-auto max-w-3xl border border-[#141413]/12 bg-white p-8 sm:p-14">
        <h1 className="font-editorial text-3xl font-medium tracking-[-0.025em] text-[#141413]">
          개인정보처리방침
        </h1>
        <p className="mt-2 text-xs text-[#7C7A74]">시행일: 2026년 12월 13일</p>

        <div className="piwalla-prose mt-10">
          <h2>1. 개인정보의 수집 및 이용</h2>
          <p>
            PiWalla(이하 &ldquo;본 사이트&rdquo;, https://piwalla.com)는 회원가입, 댓글 작성, 별도의 문의 폼 등을
            통해 방문자의 개인정보를 직접 수집하거나 저장하지 않습니다.
          </p>

          <h2>2. 쿠키(Cookie) 및 제3자 광고(Google AdSense)</h2>
          <p>
            본 사이트는 콘텐츠 운영을 위해 Google AdSense 광고 서비스를 사용할 수 있습니다. Google을 포함한
            제3자 공급업체는 사용자의 본 사이트 및 다른 웹사이트 방문 기록을 기반으로 맞춤형 광고를 제공하기 위해
            쿠키를 사용할 수 있습니다.
          </p>
          <ul>
            <li>
              방문자는{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google 광고 설정
              </a>
              에서 맞춤형 광고를 비활성화할 수 있습니다.
            </li>
            <li>브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다.</li>
          </ul>

          <h2>3. 방문 기록 및 접속 로그</h2>
          <p>
            웹 호스팅 인프라(Vercel) 및 표준 웹 분석 도구 수준에서 서비스 안정성과 트래픽 분석을 위해
            비식별 접속 정보(페이지 조회, 브라우저 유형 등)가 자동 처리될 수 있습니다.
          </p>

          <h2>4. 외부 링크</h2>
          <p>
            본 사이트의 콘텐츠에는 외부 웹사이트로 연결되는 링크가 포함될 수 있으며, 외부 사이트의
            개인정보 처리 정책에 대해서는 본 사이트가 책임을 지지 않습니다.
          </p>

          <h2>5. 방침의 변경</h2>
          <p>
            본 개인정보처리방침은 법령이나 서비스 정책 변경에 따라 수정될 수 있으며, 변경 시 본 페이지를 통해
            공지합니다.
          </p>
        </div>
      </article>
    </div>
  );
}
