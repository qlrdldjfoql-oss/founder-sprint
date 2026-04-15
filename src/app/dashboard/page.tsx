"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getState, getTrackProgress } from "@/lib/store";
import { tracks } from "@/lib/data/tracks";
import ProgressBar from "@/components/ProgressBar";
import type { Track, UserTrack, User, AssessmentResult } from "@/lib/types";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTrack, setActiveTrack] = useState<UserTrack | null>(null);
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    const state = getState();
    setUser(state.user);
    setActiveTrack(state.activeTrack);
    setAssessment(state.assessment);
  }, []);

  if (!user || !activeTrack) return null;

  const track = tracks.find((t) => t.id === activeTrack.trackId) as Track;
  const progress = getTrackProgress(activeTrack);
  const currentWeek = track.weeks.find((w) => w.number === activeTrack.currentWeek);
  const artifactCount = getState().artifacts.length;

  // Compute mission stats
  const completedMissions = Object.values(activeTrack.missions).filter(
    (m) => m.status === "completed"
  ).length;
  const inProgressMissions = Object.values(activeTrack.missions).filter(
    (m) => m.status === "in_progress"
  ).length;

  // Next available mission
  const nextMission = currentWeek?.missions.find(
    (m) => !activeTrack.missions[m.id] || activeTrack.missions[m.id].status === "available"
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          안녕하세요, {user.name}님
        </h1>
        <p className="text-muted mt-1">
          오늘도 한 걸음 더 실행해봅시다.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard label="전체 진행률" value={`${progress.percentage}%`} icon="📊" />
        <StatCard
          label="완료 미션"
          value={`${completedMissions}/${progress.totalMissions}`}
          icon="✅"
        />
        <StatCard label="진행 중" value={`${inProgressMissions}개`} icon="🔥" />
        <StatCard label="산출물" value={`${artifactCount}개`} icon="📝" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Track */}
          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{track.icon}</span>
              <div>
                <h2 className="font-bold text-lg">{track.nameKo}</h2>
                <p className="text-sm text-muted">{track.descriptionKo}</p>
              </div>
            </div>
            <ProgressBar
              value={progress.completedMissions}
              max={progress.totalMissions}
              label="트랙 진행률"
            />

            {/* Week pills */}
            <div className="mt-4 flex gap-2">
              {track.weeks.map((w) => {
                const isCurrent = w.number === activeTrack.currentWeek;
                const isPast = w.number < activeTrack.currentWeek;
                return (
                  <div
                    key={w.number}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      isCurrent
                        ? "bg-primary text-white"
                        : isPast
                        ? "bg-success/10 text-success"
                        : "bg-surface-2 text-muted"
                    }`}
                  >
                    Week {w.number}
                  </div>
                );
              })}
            </div>
          </div>

          {/* This Week */}
          {currentWeek && (
            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="font-bold text-lg mb-1">
                Week {currentWeek.number}: {currentWeek.titleKo}
              </h2>
              <p className="text-sm text-muted mb-4">{currentWeek.objectiveKo}</p>

              <div className="space-y-3">
                {currentWeek.missions.map((mission) => {
                  const userMission = activeTrack.missions[mission.id];
                  const status = userMission?.status || "available";
                  const statusIcons: Record<string, string> = {
                    completed: "✅",
                    in_progress: "🔥",
                    available: "⭐",
                    locked: "🔒",
                  };
                  const statusLabels: Record<string, string> = {
                    completed: "완료",
                    in_progress: "진행 중",
                    available: "시작 가능",
                    locked: "잠김",
                  };

                  return (
                    <Link
                      key={mission.id}
                      href={`/dashboard/missions/${mission.id}`}
                      className="flex items-center gap-4 rounded-lg border border-border p-4 transition hover:border-primary/30 hover:bg-primary/5"
                    >
                      <span>{statusIcons[status]}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{mission.titleKo}</p>
                        <p className="text-xs text-muted truncate">
                          {mission.descriptionKo}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted">{mission.estimatedMinutes}분</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            status === "completed"
                              ? "bg-success/10 text-success"
                              : status === "in_progress"
                              ? "bg-primary/10 text-primary"
                              : "bg-surface-2 text-muted"
                          }`}
                        >
                          {statusLabels[status]}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4">
                <Link
                  href="/dashboard/missions"
                  className="text-sm text-primary font-medium hover:underline"
                >
                  전체 미션 보기 →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Next Action */}
          {nextMission && (
            <div className="rounded-xl border-2 border-primary bg-primary/5 p-5">
              <h3 className="font-bold text-sm text-primary mb-2">
                다음에 할 일
              </h3>
              <p className="font-medium mb-2">{nextMission.titleKo}</p>
              <p className="text-sm text-muted mb-3 line-clamp-2">
                {nextMission.descriptionKo}
              </p>
              <Link
                href={`/dashboard/missions/${nextMission.id}`}
                className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark"
              >
                시작하기
              </Link>
            </div>
          )}

          {/* Quick Actions */}
          <div className="rounded-xl border border-border bg-surface p-5">
            <h3 className="font-bold text-sm mb-3">빠른 실행</h3>
            <div className="space-y-2">
              <QuickLink href="/dashboard/coach" icon="🤖" label="AI 코치에게 질문" />
              <QuickLink href="/dashboard/frameworks" icon="🧰" label="YC 툴킷 (PSI/실험/검증)" />
              <QuickLink href="/dashboard/artifacts" icon="📝" label="산출물 만들기" />
              <QuickLink href="/dashboard/reflection" icon="🔄" label="주간 업데이트" />
            </div>
          </div>

          {/* Founder Tips */}
          <div className="rounded-xl border border-border bg-surface p-5">
            <h3 className="font-bold text-sm mb-3">오늘의 원칙</h3>
            <div className="space-y-2 text-sm text-muted">
              <p>
                &ldquo;좋은 아이디어보다 좋은 문제가 먼저다.&rdquo;
              </p>
              <p className="text-xs">— YC Startup School</p>
            </div>
          </div>

          {/* Assessment Summary */}
          {assessment && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-bold text-sm mb-3">나의 진단 결과</h3>
              <div className="space-y-2">
                {Object.entries(assessment.scoreBreakdown).map(([key, val]) => {
                  const labels: Record<string, string> = {
                    ideaClarity: "아이디어",
                    customerUnderstanding: "고객 이해",
                    buildCapability: "제작 역량",
                    salesReadiness: "판매 준비",
                  };
                  return (
                    <div key={key}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted">{labels[key]}</span>
                        <span>{val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface-2">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center gap-2 mb-1">
        <span>{icon}</span>
        <span className="text-xs text-muted">{label}</span>
      </div>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

function QuickLink({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg p-2 text-sm transition hover:bg-surface-2"
    >
      <span>{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
