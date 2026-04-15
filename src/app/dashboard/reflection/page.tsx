"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getState, addReflection, advanceWeek } from "@/lib/store";
import { tracks } from "@/lib/data/tracks";
import { stageOKRs, progressClassifier } from "@/lib/data/yc-frameworks";
import type {
  Reflection,
  ReflectionMetrics,
  UserTrack,
  Track,
} from "@/lib/types";

export default function ReflectionPage() {
  const [activeTrack, setActiveTrack] = useState<UserTrack | null>(null);
  const [pastReflections, setPastReflections] = useState<Reflection[]>([]);
  const [view, setView] = useState<"form" | "history">("form");

  // YC Weekly Update fields
  const [stage, setStage] = useState<string>("customer-discovery");
  const [weeklyGoal, setWeeklyGoal] = useState("");
  const [goalAchieved, setGoalAchieved] = useState<"hit" | "partial" | "miss">(
    "partial"
  );
  const [tasksAndImpact, setTasksAndImpact] = useState("");
  const [biggestBlocker, setBiggestBlocker] = useState("");
  const [learnings, setLearnings] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [wins, setWins] = useState("");

  // Metrics
  const [interviewsDone, setInterviewsDone] = useState(0);
  const [messagesSent, setMessagesSent] = useState(0);
  const [landingPageReady, setLandingPageReady] = useState(false);
  const [firstSaleAttempted, setFirstSaleAttempted] = useState(false);
  const [revenue, setRevenue] = useState(0);
  const [fakeProgressHours, setFakeProgressHours] = useState(0);

  const [submitted, setSubmitted] = useState(false);
  const [aiFeedback, setAiFeedback] = useState("");

  useEffect(() => {
    const state = getState();
    setActiveTrack(state.activeTrack);
    setPastReflections(state.activeTrack?.reflections || []);
  }, []);

  if (!activeTrack) return null;

  const track = tracks.find((t) => t.id === activeTrack.trackId) as Track;
  const currentWeek = track.weeks.find(
    (w) => w.number === activeTrack.currentWeek
  );
  const alreadyReflected = pastReflections.some(
    (r) => r.week === activeTrack.currentWeek
  );
  const currentOKR = stageOKRs.find((s) => s.stage === stage) || stageOKRs[0];

  const generateFeedback = (
    metrics: ReflectionMetrics,
    fields: {
      stage: string;
      weeklyGoal: string;
      goalAchieved: "hit" | "partial" | "miss";
      blocker: string;
      tasksAndImpact: string;
      fakeHours: number;
    }
  ): string => {
    const okr = stageOKRs.find((s) => s.stage === fields.stage) || stageOKRs[0];
    const parts: string[] = [];

    // 1. Goal reflection
    parts.push(`**단계: ${okr.stageKo}** — 주 KPI는 \`${okr.primaryKPI}\``);
    if (fields.goalAchieved === "hit") {
      parts.push(
        `✅ 목표 달성! 다음 주는 이번 주 실행을 10% 더 밀어서 복제 가능한 시스템으로 만드세요.`
      );
    } else if (fields.goalAchieved === "partial") {
      parts.push(
        `🟡 부분 달성. 목표를 절반으로 나눠 다음 주에 "반드시 달성 가능한" 크기로 재설정하세요.`
      );
    } else {
      parts.push(
        `🔴 미달성. YC 코칭 원칙: "못 한 이유"가 아니라 "다음 주에 바꿀 한 가지"만 뽑으세요.`
      );
    }

    // 2. Tasks & Impact (expected vs actual)
    if (fields.tasksAndImpact.trim()) {
      parts.push(
        `\n**임팩트 학습**: 예상 vs 실제 차이가 바로 학습입니다. 이 차이를 다음 실험 가설로 변환하세요.`
      );
    }

    // 3. Fake progress check
    if (fields.fakeHours >= 5) {
      parts.push(
        `\n⚠️ **가짜 진척 경고**: 이번 주 ${fields.fakeHours}시간을 행사/서류/네트워킹에 썼습니다. YC는 이것을 "fake progress"로 분류합니다. 다음 주는 이 시간을 고객 대화 또는 제품 반복에 재분배하세요.`
      );
    }

    // 4. Danger signs
    const dangerHits = okr.dangerSigns.filter((d) => {
      const keywords = d.split(/[^가-힣a-zA-Z]/).filter((k) => k.length > 2);
      return keywords.some(
        (k) => fields.blocker.includes(k) || fields.tasksAndImpact.includes(k)
      );
    });
    if (dangerHits.length > 0) {
      parts.push(
        `\n⚠️ **${okr.stageKo} 단계 위험 신호 감지:**\n${dangerHits.map((d) => `- ${d}`).join("\n")}`
      );
    }

    // 5. Stage-specific metric feedback
    if (fields.stage === "customer-discovery") {
      if (metrics.interviewsDone >= 10) {
        parts.push(
          `\n인터뷰 ${metrics.interviewsDone}회 — 단계 졸업 조건을 충족합니다. 반복 문제 3개를 식별했는지 확인하세요.`
        );
      } else if (metrics.interviewsDone >= 5) {
        parts.push(
          `\n인터뷰 ${metrics.interviewsDone}회. 10회까지 ${10 - metrics.interviewsDone}회 남았습니다. 패턴 노트를 유지하세요.`
        );
      } else {
        parts.push(
          `\n인터뷰 ${metrics.interviewsDone}회는 고객발견 단계에서 부족합니다. 다음 주 최우선: 인터뷰 5회 추가.`
        );
      }
    }
    if (fields.stage === "mvp-build" && !metrics.firstSaleAttempted) {
      parts.push(
        `\nMVP 단계인데 첫 판매/첫 사용자 온보딩 시도가 없습니다. "프레스 런치"가 아니라 "첫 고객 런치"가 먼저입니다.`
      );
    }
    if (fields.stage === "pmf-search" && metrics.revenue === 0) {
      parts.push(
        `\nPMF 탐색 단계에서 매출 0원. 지불 의사를 가장 빠르게 검증할 수 있는 1개 실험을 다음 주에 실행하세요.`
      );
    }

    // 6. Blocker coaching
    if (fields.blocker.includes("시간") || fields.blocker.includes("바쁘")) {
      parts.push(
        `\n시간 병목: 주당 목표를 절반으로 축소. 적게 꾸준히 > 몰아서 폭주.`
      );
    }
    if (fields.blocker.includes("고객") || fields.blocker.includes("응답")) {
      parts.push(
        `\n고객 접근 병목: 메시지를 "제품 설명"이 아니라 "그들의 문제 한 문장"으로 시작하세요. 응답률이 2-3배 올라갑니다.`
      );
    }

    // 7. Weekly check question
    parts.push(
      `\n---\n**이번 주 YC 체크 질문**: ${okr.weeklyCheckQuestion}\n\n**다음 주 질문에 답할 한 가지 실험만 설계하세요.**`
    );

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

    const feedback = generateFeedback(metrics, {
      stage,
      weeklyGoal,
      goalAchieved,
      blocker: biggestBlocker,
      tasksAndImpact,
      fakeHours: fakeProgressHours,
    });
    setAiFeedback(feedback);

    const reflection: Reflection = {
      week: activeTrack.currentWeek,
      wins,
      blockers: biggestBlocker,
      learnings,
      nextAction,
      metrics,
      aiFeedback: feedback,
      submittedAt: new Date().toISOString(),
      weeklyGoal,
      goalAchieved,
      biggestBlocker,
      tasksAndImpact,
      stage,
      fakeProgressHours,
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
        <h1 className="text-2xl font-bold">주간 업데이트 (YC 포맷)</h1>
        <p className="text-muted mt-1">
          Adora Cheung이 정리한 YC Startup School 공식 주간 업데이트 구조로
          기록합니다.
        </p>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setView("form")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            view === "form"
              ? "bg-primary text-white"
              : "bg-surface-2 text-muted hover:text-foreground"
          }`}
        >
          이번 주 업데이트
        </button>
        <button
          onClick={() => setView("history")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            view === "history"
              ? "bg-primary text-white"
              : "bg-surface-2 text-muted hover:text-foreground"
          }`}
        >
          지난 기록 ({pastReflections.length})
        </button>
      </div>

      {view === "history" && (
        <div className="space-y-6">
          {pastReflections.length === 0 && (
            <div className="text-center py-12 text-muted">
              <p>아직 작성한 업데이트가 없습니다.</p>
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
                  <div>
                    <h3 className="font-bold">Week {r.week}</h3>
                    {r.stage && (
                      <p className="text-xs text-muted mt-0.5">
                        단계:{" "}
                        {stageOKRs.find((s) => s.stage === r.stage)?.stageKo ||
                          r.stage}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-muted">
                    {new Date(r.submittedAt).toLocaleDateString("ko-KR")}
                  </span>
                </div>
                {r.weeklyGoal && (
                  <div className="mb-3">
                    <p className="text-xs text-muted mb-1">KPI 목표</p>
                    <p className="text-sm font-medium">
                      {r.weeklyGoal}{" "}
                      <span
                        className={`ml-2 text-xs px-2 py-0.5 rounded ${
                          r.goalAchieved === "hit"
                            ? "bg-success/10 text-success"
                            : r.goalAchieved === "partial"
                              ? "bg-warning/10 text-warning"
                              : "bg-danger/10 text-danger"
                        }`}
                      >
                        {r.goalAchieved === "hit"
                          ? "달성"
                          : r.goalAchieved === "partial"
                            ? "부분"
                            : "미달성"}
                      </span>
                    </p>
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2 text-sm mb-3">
                  {r.tasksAndImpact && (
                    <div>
                      <p className="text-xs text-primary mb-1">활동 & 임팩트</p>
                      <p>{r.tasksAndImpact}</p>
                    </div>
                  )}
                  {r.biggestBlocker && (
                    <div>
                      <p className="text-xs text-danger mb-1">병목</p>
                      <p>{r.biggestBlocker}</p>
                    </div>
                  )}
                  {r.learnings && (
                    <div>
                      <p className="text-xs text-primary mb-1">학습</p>
                      <p>{r.learnings}</p>
                    </div>
                  )}
                  {r.nextAction && (
                    <div>
                      <p className="text-xs text-warning mb-1">다음 주 변경</p>
                      <p>{r.nextAction}</p>
                    </div>
                  )}
                </div>
                {r.aiFeedback && (
                  <div className="rounded-lg bg-primary/5 border border-primary/10 p-4 mt-3">
                    <p className="text-xs font-medium text-primary mb-2">
                      AI 코치 피드백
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
              이번 주차(Week {activeTrack.currentWeek}) 업데이트를 이미
              작성했습니다. 추가 작성 시 새로 저장됩니다.
            </div>
          )}

          {currentWeek && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">
                Week {currentWeek.number}: {currentWeek.titleKo}
              </p>
              <p className="text-sm mt-1">{currentWeek.objectiveKo}</p>
            </div>
          )}

          {/* Stage selector */}
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-semibold mb-1">현재 단계</h2>
            <p className="text-xs text-muted mb-3">
              단계에 맞는 KPI와 위험 신호를 AI가 자동 매칭합니다.
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {stageOKRs.map((s) => (
                <button
                  key={s.stage}
                  onClick={() => setStage(s.stage)}
                  className={`rounded-lg border p-3 text-left text-sm transition ${
                    stage === s.stage
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <p className="font-medium">{s.stageKo}</p>
                  <p className="text-xs text-muted mt-0.5">{s.primaryKPI}</p>
                </button>
              ))}
            </div>

            {/* OKR hint */}
            <div className="mt-4 rounded-lg bg-surface-2 p-3 text-xs">
              <p className="font-medium mb-1">
                {currentOKR.stageKo} 목표: {currentOKR.objective}
              </p>
              <ul className="space-y-0.5 text-muted">
                {currentOKR.keyResults.map((kr, i) => (
                  <li key={i}>• {kr}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* YC 6-field weekly update */}
          <div className="rounded-xl border border-border bg-surface p-6 space-y-5">
            <h2 className="font-semibold">주간 업데이트 (6개 항목)</h2>

            <div>
              <label className="block text-sm font-medium mb-1">
                1. 이번 주 KPI 목표
              </label>
              <input
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(e.target.value)}
                placeholder={`예: ${currentOKR.keyResults[0]}`}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                2. 달성했나요?
              </label>
              <div className="flex gap-2">
                {(["hit", "partial", "miss"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setGoalAchieved(v)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                      goalAchieved === v
                        ? v === "hit"
                          ? "border-success bg-success/10 text-success"
                          : v === "partial"
                            ? "border-warning bg-warning/10 text-warning"
                            : "border-danger bg-danger/10 text-danger"
                        : "border-border text-muted"
                    }`}
                  >
                    {v === "hit" ? "달성" : v === "partial" ? "부분 달성" : "미달성"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-danger">
                3. 가장 큰 장애물
              </label>
              <textarea
                value={biggestBlocker}
                onChange={(e) => setBiggestBlocker(e.target.value)}
                placeholder="진행을 막은 가장 큰 것 하나만"
                rows={2}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-primary">
                4. 무엇을 했고 — 예상 임팩트 vs 실제 임팩트
              </label>
              <textarea
                value={tasksAndImpact}
                onChange={(e) => setTasksAndImpact(e.target.value)}
                placeholder="예: DM 20개 발송 → 예상 5개 응답, 실제 2개"
                rows={3}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <p className="text-xs text-muted mt-1">
                활동량이 아니라 임팩트로 학습합니다.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-primary">
                5. 이번 주 가장 큰 배움
              </label>
              <textarea
                value={learnings}
                onChange={(e) => setLearnings(e.target.value)}
                placeholder="가설이 어떻게 바뀌었나요?"
                rows={3}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-warning">
                6. 다음 주 무엇을 바꿀 것인가? (한 가지만)
              </label>
              <textarea
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="하나만"
                rows={2}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-success">
                추가: 잘한 점 (작은 성과라도)
              </label>
              <textarea
                value={wins}
                onChange={(e) => setWins(e.target.value)}
                placeholder="실제로 실행한 것"
                rows={2}
                className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Metrics */}
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-semibold mb-4">실행 지표</h2>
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
              <div>
                <label className="block text-sm font-medium mb-1">
                  ⚠️ 가짜 진척 시간 (행사/서류/네트워킹, 시간)
                </label>
                <input
                  type="number"
                  min={0}
                  value={fakeProgressHours}
                  onChange={(e) =>
                    setFakeProgressHours(parseInt(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-3 pt-1 sm:col-span-2">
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

          {/* Real vs Fake progress classifier */}
          <details className="rounded-xl border border-border bg-surface p-5 text-sm">
            <summary className="cursor-pointer font-medium">
              📊 진짜 진척 vs 가짜 진척 (펼쳐보기)
            </summary>
            <div className="grid gap-4 sm:grid-cols-2 mt-4">
              <div>
                <p className="text-xs font-medium text-success mb-2">
                  ✓ 진짜 진척
                </p>
                <ul className="space-y-1 text-xs text-muted">
                  {progressClassifier.realProgress.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium text-danger mb-2">
                  ✗ 가짜 진척
                </p>
                <ul className="space-y-1 text-xs text-muted">
                  {progressClassifier.fakeProgress.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>

          <button
            onClick={handleSubmit}
            disabled={!weeklyGoal.trim() && !biggestBlocker.trim()}
            className="w-full rounded-xl bg-primary py-3.5 text-base font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            주간 업데이트 제출 & AI 코치 피드백 받기
          </button>
        </div>
      )}

      {view === "form" && submitted && (
        <div className="animate-slide-up space-y-6">
          <div className="rounded-xl border border-success/20 bg-success/5 p-6 text-center">
            <div className="text-3xl mb-3">✅</div>
            <h2 className="font-bold text-lg mb-1">
              Week {activeTrack.currentWeek} 업데이트 저장 완료
            </h2>
            <p className="text-sm text-muted">
              AI가 단계 OKR과 위험 신호를 분석했습니다.
            </p>
          </div>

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
