"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getState, addReflection, advanceWeek } from "@/lib/store";
import { tracks } from "@/lib/data/tracks";
import type { Reflection, ReflectionMetrics, UserTrack, Track } from "@/lib/types";

export default function ReflectionPage() {
  const [activeTrack, setActiveTrack] = useState<UserTrack | null>(null);
  const [pastReflections, setPastReflections] = useState<Reflection[]>([]);
  const [view, setView] = useState<"form" | "history">("form");

  // Form state
  const [wins, setWins] = useState("");
  const [blockers, setBlockers] = useState("");
  const [learnings, setLearnings] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [interviewsDone, setInterviewsDone] = useState(0);
  const [messagesSent, setMessagesSent] = useState(0);
  const [landingPageReady, setLandingPageReady] = useState(false);
  const [firstSaleAttempted, setFirstSaleAttempted] = useState(false);
  const [revenue, setRevenue] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [aiFeedback, setAiFeedback] = useState("");

  useEffect(() => {
    const state = getState();
    setActiveTrack(state.activeTrack);
    setPastReflections(state.activeTrack?.reflections || []);
  }, []);

  if (!activeTrack) return null;

  const track = tracks.find((t) => t.id === activeTrack.trackId) as Track;
  const currentWeek = track.weeks.find((w) => w.number === activeTrack.currentWeek);
  const alreadyReflected = pastReflections.some(
    (r) => r.week === activeTrack.currentWeek
  );

  const generateFeedback = (metrics: ReflectionMetrics, wins: string, blockers: string): string => {
    const parts: string[] = [];

    // Positive reinforcement
    if (metrics.interviewsDone >= 5) {
      parts.push("인터뷰 5회 이상 달성! 고객 목소리를 직접 듣고 있다는 건 이미 상위 10% 창업자입니다.");
    } else if (metrics.interviewsDone > 0) {
      parts.push(`인터뷰 ${metrics.interviewsDone}회 진행했습니다. 좋은 시작이지만, 패턴을 찾으려면 최소 5회가 필요합니다.`);
    } else {
      parts.push("아직 인터뷰를 하지 않았습니다. 다음 주 최우선 과제는 최소 3명과 대화하는 것입니다. 완벽한 질문지보다 빠른 실행이 중요합니다.");
    }

    if (metrics.messagesSent >= 20) {
      parts.push(`메시지 ${metrics.messagesSent}개 발송! 좋은 실행력입니다. 응답률을 분석하고 가장 반응이 좋은 메시지 유형을 파악하세요.`);
    } else if (metrics.messagesSent > 0) {
      parts.push(`메시지 ${metrics.messagesSent}개는 아직 부족합니다. 최소 20개를 목표로 하세요. 거절은 데이터입니다.`);
    }

    if (metrics.firstSaleAttempted) {
      parts.push("첫 판매를 시도했다는 것 자체가 큰 성과입니다. 결과와 상관없이, 다음 시도에서 무엇을 바꿀지 생각해보세요.");
    }

    if (metrics.revenue > 0) {
      parts.push(`매출 ${metrics.revenue.toLocaleString()}원 발생! 고객이 실제로 돈을 낸다는 건 문제가 진짜라는 증거입니다.`);
    }

    // Blocker analysis
    if (blockers.includes("시간") || blockers.includes("바쁘")) {
      parts.push("\n시간 부족이 병목이라면, 주당 목표를 절반으로 줄이세요. 적게 하더라도 꾸준히 하는 게 몰아서 하는 것보다 낫습니다.");
    }
    if (blockers.includes("방향") || blockers.includes("모르") || blockers.includes("막막")) {
      parts.push("\n방향이 안 잡힌다면, 지금까지 가장 반응이 좋았던 것 하나에만 집중하세요. 옵션을 줄이면 실행이 빨라집니다.");
    }
    if (blockers.includes("고객") || blockers.includes("응답") || blockers.includes("무시")) {
      parts.push("\n고객 응답이 없다면, 메시지를 바꿔보세요. 당신의 제품이 아니라 그들의 문제로 시작하는 메시지가 응답률이 높습니다.");
    }

    // Next week focus
    parts.push("\n---\n**다음 주 집중 포인트:**");
    if (metrics.interviewsDone < 5) {
      parts.push("1. 고객 인터뷰 최소 3회 추가 진행");
    }
    if (metrics.messagesSent < 20) {
      parts.push("2. 아웃리치 메시지 최소 10개 발송");
    }
    if (!metrics.landingPageReady) {
      parts.push("3. 랜딩페이지 또는 서비스 설명 초안 완성");
    }
    if (metrics.interviewsDone >= 5 && !metrics.firstSaleAttempted) {
      parts.push("1. 첫 판매 시도 — 3명에게 제안서 보내기");
    }

    parts.push("\n기억하세요: **완벽보다 속도, 계획보다 실행.**");

    return parts.join("\n");
  };

  const handleSubmit = () => {
    const metrics: ReflectionMetrics = {
      interviewsDone,
      messagesSent,
      landingPageReady,
      firstSaleAttempted,
      revenue,
    };

    const feedback = generateFeedback(metrics, wins, blockers);
    setAiFeedback(feedback);

    const reflection: Reflection = {
      week: activeTrack.currentWeek,
      wins,
      blockers,
      learnings,
      nextAction,
      metrics,
      aiFeedback: feedback,
      submittedAt: new Date().toISOString(),
    };

    addReflection(reflection);
    setSubmitted(true);
    setPastReflections((prev) => [...prev, reflection]);
  };

  const handleAdvanceWeek = () => {
    advanceWeek();
    window.location.href = "/dashboard";
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">주간 회고</h1>
        <p className="text-muted mt-1">
          이번 주 실행 결과를 기록하면, AI가 다음 주 전략을 제안합니다.
        </p>
      </div>

      {/* Tab */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setView("form")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            view === "form"
              ? "bg-primary text-white"
              : "bg-surface-2 text-muted hover:text-foreground"
          }`}
        >
          이번 주 회고
        </button>
        <button
          onClick={() => setView("history")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            view === "history"
              ? "bg-primary text-white"
              : "bg-surface-2 text-muted hover:text-foreground"
          }`}
        >
          지난 회고 ({pastReflections.length})
        </button>
      </div>

      {view === "history" && (
        <div className="space-y-6">
          {pastReflections.length === 0 && (
            <div className="text-center py-12 text-muted">
              <p>아직 작성한 회고가 없습니다.</p>
            </div>
          )}
          {pastReflections
            .slice()
            .reverse()
            .map((r, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Week {r.week} 회고</h3>
                  <span className="text-xs text-muted">
                    {new Date(r.submittedAt).toLocaleDateString("ko-KR")}
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 mb-4">
                  <div>
                    <p className="text-xs text-success font-medium mb-1">잘한 점</p>
                    <p className="text-sm">{r.wins}</p>
                  </div>
                  <div>
                    <p className="text-xs text-danger font-medium mb-1">병목</p>
                    <p className="text-sm">{r.blockers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-primary font-medium mb-1">배운 점</p>
                    <p className="text-sm">{r.learnings}</p>
                  </div>
                  <div>
                    <p className="text-xs text-warning font-medium mb-1">다음 행동</p>
                    <p className="text-sm">{r.nextAction}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-muted mb-4">
                  <span>인터뷰: {r.metrics.interviewsDone}회</span>
                  <span>메시지: {r.metrics.messagesSent}개</span>
                  <span>
                    랜딩: {r.metrics.landingPageReady ? "완료" : "미완료"}
                  </span>
                  <span>
                    첫 판매: {r.metrics.firstSaleAttempted ? "시도함" : "아직"}
                  </span>
                  {r.metrics.revenue > 0 && (
                    <span>매출: {r.metrics.revenue.toLocaleString()}원</span>
                  )}
                </div>
                {r.aiFeedback && (
                  <div className="rounded-lg bg-primary/5 border border-primary/10 p-4">
                    <p className="text-xs font-medium text-primary mb-2">
                      AI 피드백
                    </p>
                    <div className="text-sm whitespace-pre-wrap leading-relaxed">
                      {r.aiFeedback}
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}

      {view === "form" && !submitted && (
        <div className="space-y-6">
          {alreadyReflected && (
            <div className="rounded-xl border border-warning/30 bg-warning/5 p-4 text-sm">
              이번 주차(Week {activeTrack.currentWeek})의 회고를 이미 작성했습니다.
              추가 회고를 작성하면 새로 저장됩니다.
            </div>
          )}

          {/* Current week info */}
          {currentWeek && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">
                Week {currentWeek.number}: {currentWeek.titleKo}
              </p>
              <p className="text-sm mt-1">{currentWeek.objectiveKo}</p>
            </div>
          )}

          {/* Metrics */}
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-semibold mb-4">이번 주 실행 지표</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">
                  고객 인터뷰 수
                </label>
                <input
                  type="number"
                  min={0}
                  value={interviewsDone}
                  onChange={(e) =>
                    setInterviewsDone(parseInt(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  발송한 메시지 수
                </label>
                <input
                  type="number"
                  min={0}
                  value={messagesSent}
                  onChange={(e) =>
                    setMessagesSent(parseInt(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  매출 (원)
                </label>
                <input
                  type="number"
                  min={0}
                  value={revenue}
                  onChange={(e) => setRevenue(parseInt(e.target.value) || 0)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-3 pt-1">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={landingPageReady}
                    onChange={(e) => setLandingPageReady(e.target.checked)}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  랜딩페이지/서비스 페이지 완성
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={firstSaleAttempted}
                    onChange={(e) => setFirstSaleAttempted(e.target.checked)}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  첫 판매 시도함
                </label>
              </div>
            </div>
          </div>

          {/* Reflection text */}
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <h2 className="font-semibold">회고 내용</h2>

            <div>
              <label className="block text-sm font-medium mb-1 text-success">
                이번 주 잘한 점
              </label>
              <textarea
                value={wins}
                onChange={(e) => setWins(e.target.value)}
                placeholder="실제로 실행한 것, 작은 성과도 좋습니다"
                rows={3}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-danger">
                가장 큰 병목
              </label>
              <textarea
                value={blockers}
                onChange={(e) => setBlockers(e.target.value)}
                placeholder="무엇이 진행을 막았나요?"
                rows={3}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-primary">
                배운 점
              </label>
              <textarea
                value={learnings}
                onChange={(e) => setLearnings(e.target.value)}
                placeholder="예상과 달랐던 것, 새로 알게 된 것"
                rows={3}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-warning">
                다음 주에 바꿀 한 가지
              </label>
              <textarea
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="한 가지만 적으세요"
                rows={2}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!wins.trim() && !blockers.trim()}
            className="w-full rounded-xl bg-primary py-3.5 text-base font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            회고 제출 & AI 피드백 받기
          </button>
        </div>
      )}

      {/* After submission */}
      {view === "form" && submitted && (
        <div className="animate-slide-up space-y-6">
          <div className="rounded-xl border border-success/20 bg-success/5 p-6 text-center">
            <div className="text-3xl mb-3">✅</div>
            <h2 className="font-bold text-lg mb-1">
              Week {activeTrack.currentWeek} 회고 완료!
            </h2>
            <p className="text-sm text-muted">
              AI가 다음 주 전략을 분석했습니다.
            </p>
          </div>

          {/* AI Feedback */}
          {aiFeedback && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
                🤖 AI 코치 피드백
              </h2>
              <div className="text-sm whitespace-pre-wrap leading-relaxed">
                {aiFeedback}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAdvanceWeek}
              className="flex-1 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              다음 주로 이동 →
            </button>
            <Link
              href="/dashboard"
              className="flex-1 rounded-xl border border-border py-3 text-center text-sm font-medium transition hover:bg-surface-2"
            >
              대시보드로 돌아가기
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
