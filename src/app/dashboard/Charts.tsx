"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";
import { Doughnut, Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler
);

const ORANGE_PALETTE = [
  "#ff6b35",
  "#ff8c5a",
  "#ffad80",
  "#e55a2b",
  "#c44a21",
  "#ff6b35cc",
  "#ff8c5acc",
  "#ffd0b5",
];

const BASE_CHART_OPTIONS = {
  plugins: {
    legend: {
      labels: { color: "rgba(255,255,255,0.75)", font: { size: 12 } },
    },
  },
};

const EMPTY_DATA = {
  labels: ["데이터 없음"],
  datasets: [{ data: [1], backgroundColor: ["rgba(255,255,255,0.1)"] }],
};

const DEPARTMENTS = ["프로덕트", "마케팅", "세일즈", "컨설팅", "개발", "디자인", "경영지원", "기타"];
const AI_LEVELS = ["처음이에요", "ChatGPT 정도 써봤어요", "Claude도 써봤어요", "Claude Code까지 써봤어요"];
const GOALS = ["업무 자동화", "데이터 분석", "웹서비스 만들기", "AI 도구 전반", "기타"];

interface SignupRow {
  department: string;
  ai_experience: string;
  learning_goal: string;
  created_at: string;
}

function countByKey(data: SignupRow[], key: keyof SignupRow, categories: string[]) {
  const counts: Record<string, number> = {};
  categories.forEach((c) => (counts[c] = 0));
  data.forEach((row) => {
    const val = row[key] as string;
    if (categories.includes(val)) counts[val]++;
    else counts["기타"] = (counts["기타"] ?? 0) + 1;
  });
  return categories.map((c) => counts[c] ?? 0);
}

export function DepartmentDonut({ data }: { data: SignupRow[] }) {
  const counts = countByKey(data, "department", DEPARTMENTS);
  const hasData = counts.some((c) => c > 0);
  const chartData = hasData
    ? { labels: DEPARTMENTS, datasets: [{ data: counts, backgroundColor: ORANGE_PALETTE }] }
    : EMPTY_DATA;

  return (
    <Doughnut
      data={chartData}
      options={{ ...BASE_CHART_OPTIONS, maintainAspectRatio: true }}
    />
  );
}

export function ExperienceBar({ data }: { data: SignupRow[] }) {
  const counts = countByKey(data, "ai_experience", AI_LEVELS);
  const hasData = counts.some((c) => c > 0);

  const chartData = hasData
    ? {
        labels: AI_LEVELS,
        datasets: [{ label: "인원", data: counts, backgroundColor: "#ff6b35", borderRadius: 4 }],
      }
    : { labels: ["데이터 없음"], datasets: [{ label: "인원", data: [0], backgroundColor: "rgba(255,255,255,0.1)" }] };

  return (
    <Bar
      data={chartData}
      options={{
        ...BASE_CHART_OPTIONS,
        indexAxis: "y" as const,
        maintainAspectRatio: true,
        scales: {
          x: { ticks: { color: "rgba(255,255,255,0.6)", stepSize: 1 }, grid: { color: "rgba(255,255,255,0.05)" } },
          y: { ticks: { color: "rgba(255,255,255,0.75)" }, grid: { display: false } },
        },
      }}
    />
  );
}

export function GoalPie({ data }: { data: SignupRow[] }) {
  const counts = countByKey(data, "learning_goal", GOALS);
  const hasData = counts.some((c) => c > 0);
  const chartData = hasData
    ? { labels: GOALS, datasets: [{ data: counts, backgroundColor: ORANGE_PALETTE }] }
    : EMPTY_DATA;

  return (
    <Pie
      data={chartData}
      options={{ ...BASE_CHART_OPTIONS, maintainAspectRatio: true }}
    />
  );
}

function getKSTDateStr(date: Date): string {
  return date.toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
}

export function DailyLine({ data }: { data: { created_at: string }[] }) {
  // 최근 7일 날짜 생성 (Asia/Seoul 기준)
  const labels: string[] = [];
  const counts: number[] = [];

  const todayKST = getKSTDateStr(new Date()); // "2026-06-13"
  const [ty, tm, td] = todayKST.split("-").map(Number);

  for (let i = 6; i >= 0; i--) {
    const d = new Date(ty, tm - 1, td - i);
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const year = d.getFullYear();
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    labels.push(`${month}/${day}`);

    const count = data.filter(
      (row) => getKSTDateStr(new Date(row.created_at)) === dateStr
    ).length;
    counts.push(count);
  }

  const chartData = {
    labels,
    datasets: [
      {
        label: "신청 인원",
        data: counts,
        borderColor: "#ff6b35",
        backgroundColor: "rgba(255,107,53,0.15)",
        fill: true,
        tension: 0.3,
        pointBackgroundColor: "#ff6b35",
      },
    ],
  };

  return (
    <Line
      data={chartData}
      options={{
        ...BASE_CHART_OPTIONS,
        maintainAspectRatio: true,
        scales: {
          x: { ticks: { color: "rgba(255,255,255,0.6)" }, grid: { color: "rgba(255,255,255,0.05)" } },
          y: {
            ticks: { color: "rgba(255,255,255,0.6)", stepSize: 1 },
            grid: { color: "rgba(255,255,255,0.05)" },
            min: 0,
          },
        },
      }}
    />
  );
}
