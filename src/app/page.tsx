import RegistrationForm from "./RegistrationForm";

export default function Home() {
  return (
    <main className="flex-1">
      {/* 히어로 섹션 */}
      <section className="bg-navy-900 py-16 md:py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-orange/10 border border-orange/30 rounded-full px-4 py-1.5 text-orange text-sm font-medium mb-6">
            사내 AI 바이브코딩 강의
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            AI 바이브코딩
            <br />
            마스터클래스
          </h1>
          <p className="text-lg md:text-xl text-white/70 mt-4">
            코딩 없이 AI로 업무 도구를 만드는 법
          </p>
        </div>
      </section>

      {/* 강의 소개 */}
      <section className="bg-navy-800 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg md:text-xl leading-relaxed text-white/85">
            AI에게 말로 지시하면 앱이 만들어집니다.
            <br className="hidden md:block" />
            코딩 경험이 전혀 없어도 괜찮아요.
            <br className="hidden md:block" />
            4시간이면 여러분만의 업무 도구를 직접 만들 수 있습니다.
          </p>
        </div>
      </section>

      {/* 행사 정보 */}
      <section className="bg-navy-900 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            행사 정보
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoCard
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              }
              label="일시"
              value="2026년 4월 2일"
              sub="오후 1시 ~ 5시 (4시간)"
            />
            <InfoCard
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              }
              label="장소"
              value="본사 대회의실"
            />
            <InfoCard
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              }
              label="대상"
              value="전 직원"
              sub="개발/비개발 무관"
            />
            <InfoCard
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              }
              label="준비물"
              value="개인 노트북"
            />
          </div>
          <div className="mt-8 text-center">
            <p className="text-white/50 text-sm">
              강사: AI커피챗 (외부 초청 강사)
            </p>
          </div>
        </div>
      </section>

      {/* 신청 폼 */}
      <section id="register" className="bg-navy-800 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            신청하기
          </h2>
          <RegistrationForm />
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-navy-900 py-6 px-4 text-center">
        <p className="text-white/30 text-xs">Powered by Listeningmind ☕</p>
      </footer>
    </main>
  );
}

function InfoCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="bg-navy-700/50 border border-white/10 rounded-xl p-6 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange/10 text-orange mb-4">
        {icon}
      </div>
      <p className="text-white/50 text-sm mb-1">{label}</p>
      <p className="font-semibold text-lg">{value}</p>
      {sub && <p className="text-white/50 text-sm mt-1">{sub}</p>}
    </div>
  );
}
