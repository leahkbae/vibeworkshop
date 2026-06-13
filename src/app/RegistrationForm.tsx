"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/lib/supabase";

const TEAMS = [
  "프로덕트",
  "마케팅",
  "세일즈",
  "컨설팅",
  "개발",
  "디자인",
  "경영지원",
  "기타",
];

const POSITIONS = ["사원", "대리", "과장", "차장", "부장", "임원"];

const AI_EXPERIENCE = [
  "처음이에요",
  "ChatGPT 정도 써봤어요",
  "Claude도 써봤어요",
  "Claude Code까지 써봤어요",
];

const INTERESTS = [
  "업무 자동화",
  "데이터 분석",
  "웹서비스 만들기",
  "AI 도구 전반",
  "기타",
];

interface FormData {
  name: string;
  email: string;
  team: string;
  position: string;
  experience: string;
  interest: string;
  dietary: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  team: "",
  position: "",
  experience: "",
  interest: "",
  dietary: "",
};

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmails, setSubmittedEmails] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<Partial<Record<keyof FormData | "submit", string>>>({});
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = "이름을 입력해주세요.";

    if (!formData.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "올바른 이메일 형식을 입력해주세요.";
    } else if (submittedEmails.has(formData.email.trim().toLowerCase())) {
      newErrors.email = "이미 신청된 이메일입니다.";
    }

    if (!formData.team) newErrors.team = "소속 팀/부서를 선택해주세요.";
    if (!formData.position) newErrors.position = "직급을 선택해주세요.";
    if (!formData.experience) newErrors.experience = "AI 도구 사용 경험을 선택해주세요.";
    if (!formData.interest) newErrors.interest = "배우고 싶은 것을 선택해주세요.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    if (!supabase) {
      setErrors({ submit: "서버 연결 설정이 완료되지 않았습니다. 관리자에게 문의해주세요." });
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("signups").insert({
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      department: formData.team,
      position: formData.position,
      ai_experience: formData.experience,
      learning_goal: formData.interest,
      dietary_restrictions: formData.dietary.trim() || null,
    });

    setLoading(false);

    if (error) {
      if (error.code === "23505") {
        setErrors({ email: "이미 신청된 이메일입니다." });
      } else {
        setErrors({ submit: "신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." });
      }
      return;
    }

    setSubmittedEmails((prev) => new Set(prev).add(formData.email.trim().toLowerCase()));
    setSubmitted(true);
  }

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  if (submitted) {
    return (
      <div className="bg-navy-700/50 border border-white/10 rounded-2xl p-10 text-center shadow-xl">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold mb-3">신청이 완료되었습니다!</h3>
        <p className="text-white/70 text-lg">당일 노트북 꼭 챙겨오세요.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-navy-700/50 border border-white/10 rounded-2xl p-6 md:p-10 shadow-xl space-y-6"
    >
      <Field label="이름" required error={errors.name}>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="홍길동"
          className="form-input"
        />
      </Field>

      <Field label="이메일" required error={errors.email}>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="name@company.com"
          className="form-input"
        />
      </Field>

      <Field label="소속 팀/부서" required error={errors.team}>
        <select
          value={formData.team}
          onChange={(e) => handleChange("team", e.target.value)}
          className="form-input"
        >
          <option value="">선택해주세요</option>
          {TEAMS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="직급" required error={errors.position}>
        <select
          value={formData.position}
          onChange={(e) => handleChange("position", e.target.value)}
          className="form-input"
        >
          <option value="">선택해주세요</option>
          {POSITIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </Field>

      <Field label="AI 도구 사용 경험" required error={errors.experience}>
        <select
          value={formData.experience}
          onChange={(e) => handleChange("experience", e.target.value)}
          className="form-input"
        >
          <option value="">선택해주세요</option>
          {AI_EXPERIENCE.map((exp) => (
            <option key={exp} value={exp}>{exp}</option>
          ))}
        </select>
      </Field>

      <Field label="강의에서 가장 배우고 싶은 것" required error={errors.interest}>
        <select
          value={formData.interest}
          onChange={(e) => handleChange("interest", e.target.value)}
          className="form-input"
        >
          <option value="">선택해주세요</option>
          {INTERESTS.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
      </Field>

      <Field label="식이 제한이나 알레르기">
        <input
          type="text"
          value={formData.dietary}
          onChange={(e) => handleChange("dietary", e.target.value)}
          placeholder="간식 준비 참고용"
          className="form-input"
        />
      </Field>

      {errors.submit && (
        <p className="text-red-400 text-sm text-center">{errors.submit}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange hover:bg-orange-hover text-white font-bold py-3.5 px-6 rounded-xl transition-colors cursor-pointer text-lg disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "신청 중..." : "신청하기"}
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/80 mb-2">
        {label}
        {required && <span className="text-orange ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-sm mt-1.5">{error}</p>}
    </div>
  );
}
