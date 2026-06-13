import { createClient } from "@supabase/supabase-js";
import { DepartmentDonut, ExperienceBar, GoalPie, DailyLine } from "./Charts";

interface Signup {
  id: string;
  created_at: string;
  name: string;
  email: string;
  department: string;
  position: string;
  ai_experience: string;
  learning_goal: string;
  dietary_restrictions: string | null;
}

async function getSignups(): Promise<Signup[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  const supabase = createClient(url, key);
  const { data } = await supabase
    .from("signups")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

function getTopValue(data: Signup[], key: keyof Signup): string {
  if (data.length === 0) return "-";
  const counts: Record<string, number> = {};
  data.forEach((row) => {
    const val = row[key] as string;
    counts[val] = (counts[val] ?? 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function getTodayCount(data: Signup[]): number {
  const nowSeoul = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
  const todayStr = nowSeoul.toISOString().slice(0, 10);
  return data.filter((row) => {
    const seoulDate = new Date(row.created_at).toLocaleString("en-US", { timeZone: "Asia/Seoul" });
    return new Date(seoulDate).toISOString().slice(0, 10) === todayStr;
  }).length;
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function DashboardPage() {
  const signups = await getSignups();

  const totalCount = signups.length;
  const todayCount = getTodayCount(signups);
  const topDept = getTopValue(signups, "department");
  const topExp = getTopValue(signups, "ai_experience");

  const summaryCards = [
    { label: "총 신청 인원", value: `${totalCount}명` },
    { label: "오늘 신청 인원", value: `${todayCount}명` },
    { label: "가장 많은 소속 팀", value: topDept },
    { label: "가장 많은 AI 경험", value: topExp },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0f0f1a", color: "#ffffff" }}>
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* 헤더 */}
        <div className="mb-10">
          <h1 className="text-2xl md:text-3xl font-bold">
            AI 바이브코딩 마스터클래스 신청 현황
          </h1>
          <p className="text-white/40 text-sm mt-1">새로고침하면 최신 데이터가 반영됩니다.</p>
        </div>

        {/* 요약 카드 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="rounded-xl p-5 shadow"
              style={{ background: "#1a1a2e" }}
            >
              <p className="text-white/50 text-xs mb-2">{card.label}</p>
              <p className="text-xl font-bold truncate">{card.value}</p>
            </div>
          ))}
        </div>

        {/* 차트 섹션 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <ChartCard title="소속 팀별 신청 분포">
            <DepartmentDonut data={signups} />
          </ChartCard>
          <ChartCard title="AI 도구 사용 경험 분포">
            <ExperienceBar data={signups} />
          </ChartCard>
          <ChartCard title="가장 배우고 싶은 것">
            <GoalPie data={signups} />
          </ChartCard>
          <ChartCard title="일별 신청 추이 (최근 7일)">
            <DailyLine data={signups} />
          </ChartCard>
        </div>

        {/* 신청자 테이블 */}
        <div className="rounded-xl shadow overflow-hidden" style={{ background: "#1a1a2e" }}>
          <div className="px-6 py-4 border-b border-white/10">
            <h2 className="font-semibold">신청자 목록</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-white/50 text-left">
                  {["이름", "이메일", "소속 팀", "직급", "AI 경험", "배우고 싶은 것", "식이 제한", "신청일시"].map(
                    (h) => (
                      <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {signups.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-white/30">
                      신청 데이터가 없습니다.
                    </td>
                  </tr>
                ) : (
                  signups.map((row) => (
                    <tr key={row.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap">{row.name}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-white/60">{row.email}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.department}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.position}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.ai_experience}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.learning_goal}</td>
                      <td
                        className="px-4 py-3 whitespace-nowrap"
                        style={
                          row.dietary_restrictions
                            ? { background: "rgba(234,179,8,0.2)", color: "#fde047" }
                            : {}
                        }
                      >
                        {row.dietary_restrictions || "-"}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-white/50">
                        {formatDateTime(row.created_at)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-6 shadow" style={{ background: "#1a1a2e" }}>
      <h3 className="text-sm font-medium text-white/60 mb-4">{title}</h3>
      <div className="flex items-center justify-center">{children}</div>
    </div>
  );
}
