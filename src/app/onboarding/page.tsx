"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { onboardingQuestions } from "@/lib/data/onboarding-questions";
import { tracks } from "@/lib/data/tracks";
import {
  setUser,
  setAssessment,
  setOnboardingAnswers,
  calculateAssessment,
  startTrack,
} from "@/lib/store";
import type { AssessmentAnswer, AssessmentResult, TrackId } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [name, setName] = useState("");

  const totalSteps = onboardingQuestions.length;
  const currentQ = onboardingQuestions[step];
  const isComplete = step >= totalSteps;

  const handleSelect = useCallback(
    (value: string) => {
      const newAnswers = { ...answers, [currentQ.id]: value };
      setAnswers(newAnswers);

      setTimeout(() => {
        if (step < totalSteps - 1) {
          setStep(step + 1);
        } else {
          // Calculate result
          const answerList: AssessmentAnswer[] = Object.entries(newAnswers).map(
            ([questionId, value]) => ({ questionId, value })
          );
          const assessment = calculateAssessment(answerList);
          setResult(assessment);
          setOnboardingAnswers(answerList);
          setAssessment(assessment);
          setStep(totalSteps); // Move to result screen
        }
      }, 300);
    },
    [answers, currentQ, step, totalSteps]
  );

  const handleStart = () => {
    if (!result) return;

    setUser({
      id: crypto.randomUUID(),
      name: name || "창업자",
      email: "",
      founderStage: result.founderStage,
      businessGoal: (answers["goal"] as "side" | "full" | "investment" | "unsure") || "unsure",
      skillProfile:
        (answers["skill"] as "developer" | "designer" | "marketer" | "creator" | "generalist" | "non-tech") ||
        "generalist",
      timeCommitment: parseInt(answers["time"] || "10"),
      industry: answers["industry"] || "other",
      createdAt: new Date().toISOString(),
    });

    startTrack(result.recommendedTrackId as TrackId);
    router.push("/dashboard");
  };

  const recommendedTrack = result
    ? tracks.find((t) => t.id === result.recommendedTrackId)
    : null;

  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col">
        <div className="mx-auto w-full max-w-2xl px-4 py-12 flex-1 flex flex-col">
          {/* Progress bar */}
          {!isComplete && (
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm text-muted mb-2">
                <span>
                  {step + 1} / {totalSteps}
                </span>
                <button
                  onClick={() => step > 0 && setStep(step - 1)}
                  disabled={step === 0}
                  className="text-primary disabled:text-muted disabled:cursor-not-allowed"
                >
                  이전
                </button>
              </div>
              <div className="h-2 rounded-full bg-surface-2">
                <div
                  className="h-2 rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Question */}
          {!isComplete && currentQ && (
            <div className="animate-fade-in flex-1">
              <h1 className="text-2xl font-bold sm:text-3xl mb-2">
                {currentQ.questionKo}
              </h1>
              <p className="text-muted mb-8">{currentQ.question}</p>

              <div className="grid gap-3">
                {currentQ.options?.map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleSelect(opt.value)}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        isSelected
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                          : "border-border bg-surface hover:border-primary/30 hover:bg-primary/5"
                      }`}
                    >
                      <span className="font-medium">{opt.labelKo}</span>
                      <span className="block text-sm text-muted mt-0.5">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Result */}
          {isComplete && result && (
            <div className="animate-slide-up flex-1">
              <div className="text-center mb-8">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl mb-4">
                  {recommendedTrack?.icon}
                </div>
                <h1 className="text-2xl font-bold sm:text-3xl">진단 완료!</h1>
                <p className="mt-2 text-muted">당신에게 맞는 프로그램을 찾았습니다</p>
              </div>

              {/* Stage */}
              <div className="rounded-xl border border-border bg-surface p-6 mb-4">
                <h2 className="font-semibold text-lg mb-4">현재 창업 단계</h2>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm uppercase">
                    {result.founderStage.slice(0, 2)}
                  </span>
                  <div>
                    <p className="font-medium capitalize">{result.founderStage}</p>
                    <p className="text-sm text-muted">{result.firstWeekAction}</p>
                  </div>
                </div>
              </div>

              {/* Score breakdown */}
              <div className="rounded-xl border border-border bg-surface p-6 mb-4">
                <h2 className="font-semibold text-lg mb-4">역량 분석</h2>
                <div className="space-y-3">
                  {Object.entries(result.scoreBreakdown).map(([key, val]) => {
                    const labels: Record<string, string> = {
                      ideaClarity: "아이디어 명확도",
                      customerUnderstanding: "고객 이해도",
                      buildCapability: "제작 역량",
                      salesReadiness: "판매 준비도",
                    };
                    return (
                      <div key={key}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted">{labels[key] || key}</span>
                          <span className="font-medium">{val}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-surface-2">
                          <div
                            className="h-2 rounded-full bg-primary animate-progress"
                            style={{ width: `${val}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Strengths & Risks */}
              <div className="grid gap-4 sm:grid-cols-2 mb-4">
                <div className="rounded-xl border border-border bg-surface p-5">
                  <h3 className="font-semibold mb-3 text-success">강점</h3>
                  <ul className="space-y-2">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-success mt-0.5">+</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5">
                  <h3 className="font-semibold mb-3 text-warning">주의할 점</h3>
                  <ul className="space-y-2">
                    {result.risks.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-warning mt-0.5">!</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended Track */}
              {recommendedTrack && (
                <div className="rounded-xl border-2 border-primary bg-primary/5 p-6 mb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{recommendedTrack.icon}</span>
                    <h2 className="font-bold text-lg">
                      추천 트랙: {recommendedTrack.nameKo}
                    </h2>
                  </div>
                  <p className="text-sm text-muted mb-3">
                    {recommendedTrack.descriptionKo}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted">
                    <span>{recommendedTrack.duration}주 프로그램</span>
                    <span>
                      {recommendedTrack.weeks.reduce(
                        (sum, w) => sum + w.missions.length,
                        0
                      )}
                      개 미션
                    </span>
                  </div>
                </div>
              )}

              {/* Name input + Start */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    이름 (선택)
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="어떻게 불러드릴까요?"
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button
                  onClick={handleStart}
                  className="w-full rounded-xl bg-primary py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark"
                >
                  프로그램 시작하기
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
