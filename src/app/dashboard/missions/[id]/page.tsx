"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getState, updateMission, completeMission, addArtifact } from "@/lib/store";
import { tracks } from "@/lib/data/tracks";
import type { Mission, UserMission, ArtifactType } from "@/lib/types";

export default function MissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [mission, setMission] = useState<Mission | null>(null);
  const [userMission, setUserMission] = useState<UserMission | null>(null);
  const [submission, setSubmission] = useState("");
  const [showTips, setShowTips] = useState(false);
  const [showMistakes, setShowMistakes] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const state = getState();
    if (!state.activeTrack) return;

    for (const track of tracks) {
      for (const week of track.weeks) {
        const found = week.missions.find((m) => m.id === id);
        if (found) {
          setMission(found);
          const um = state.activeTrack.missions[id];
          setUserMission(um || null);
          if (um?.submission) setSubmission(um.submission);
          return;
        }
      }
    }
  }, [id]);

  if (!mission) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-muted">미션을 찾을 수 없습니다.</p>
      </div>
    );
  }

  const status = userMission?.status || "available";
  const isCompleted = status === "completed";

  const handleSave = () => {
    updateMission(id, { status: "in_progress", submission });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleComplete = () => {
    completeMission(id, submission);

    // If artifact type, also create an artifact
    if (mission.artifactType) {
      addArtifact({
        type: mission.artifactType,
        title: mission.titleKo,
        content: submission,
      });
    }

    router.push("/dashboard/missions");
  };

  const typeLabels: Record<string, { label: string; color: string }> = {
    action: { label: "실행", color: "bg-blue-100 text-blue-700" },
    reflection: { label: "회고", color: "bg-amber-100 text-amber-700" },
    artifact: { label: "산출물", color: "bg-pink-100 text-pink-700" },
    interview: { label: "인터뷰", color: "bg-green-100 text-green-700" },
  };
  const typeConfig = typeLabels[mission.type];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-muted">
        <Link href="/dashboard" className="hover:text-primary">
          대시보드
        </Link>
        {" / "}
        <Link href="/dashboard/missions" className="hover:text-primary">
          미션
        </Link>
        {" / "}
        <span className="text-foreground">{mission.titleKo}</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeConfig.color}`}>
            {typeConfig.label}
          </span>
          <span className="text-xs text-muted">{mission.estimatedMinutes}분 예상</span>
          {isCompleted && (
            <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-xs text-success font-medium">
              완료됨
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold">{mission.titleKo}</h1>
        <p className="text-sm text-muted mt-1">{mission.title}</p>
      </div>

      {/* Description */}
      <div className="rounded-xl border border-border bg-surface p-6 mb-6">
        <h2 className="font-semibold mb-3">미션 설명</h2>
        <p className="text-sm leading-relaxed mb-4">{mission.descriptionKo}</p>
        <p className="text-sm text-muted leading-relaxed">{mission.description}</p>
      </div>

      {/* Success Criteria */}
      <div className="rounded-xl border border-border bg-surface p-6 mb-6">
        <h2 className="font-semibold mb-3">성공 기준</h2>
        <ul className="space-y-2">
          {mission.successCriteria.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className={`mt-0.5 ${isCompleted ? "text-success" : "text-muted"}`}>
                {isCompleted ? "✓" : "○"}
              </span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tips & Common Mistakes */}
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div className="rounded-xl border border-border bg-surface p-5">
          <button
            onClick={() => setShowTips(!showTips)}
            className="w-full flex items-center justify-between font-semibold text-sm"
          >
            <span>💡 팁</span>
            <span className="text-muted">{showTips ? "접기" : "펼치기"}</span>
          </button>
          {showTips && (
            <ul className="mt-3 space-y-2">
              {mission.tips.map((t, i) => (
                <li key={i} className="text-sm text-muted flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <button
            onClick={() => setShowMistakes(!showMistakes)}
            className="w-full flex items-center justify-between font-semibold text-sm"
          >
            <span>⚠️ 흔한 실수</span>
            <span className="text-muted">{showMistakes ? "접기" : "펼치기"}</span>
          </button>
          {showMistakes && (
            <ul className="mt-3 space-y-2">
              {mission.commonMistakes.map((m, i) => (
                <li key={i} className="text-sm text-muted flex items-start gap-2">
                  <span className="text-danger">•</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Submission Area */}
      <div className="rounded-xl border border-border bg-surface p-6 mb-6">
        <h2 className="font-semibold mb-3">
          {mission.type === "artifact" ? "산출물 작성" : "실행 기록"}
        </h2>
        <textarea
          value={submission}
          onChange={(e) => setSubmission(e.target.value)}
          placeholder={
            mission.type === "artifact"
              ? "여기에 산출물을 작성하세요..."
              : "실행한 내용과 결과를 기록하세요..."
          }
          rows={10}
          disabled={isCompleted}
          className="w-full rounded-lg border border-border bg-background p-4 text-sm leading-relaxed resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
        />

        {/* AI Help Button */}
        {!isCompleted && (
          <div className="mt-3 flex items-center gap-2">
            <Link
              href={`/dashboard/coach?mission=${mission.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/10"
            >
              🤖 AI 코치에게 도움 요청
            </Link>
            {mission.artifactType && (
              <Link
                href={`/dashboard/artifacts/generate?type=${mission.artifactType}`}
                className="inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent/10"
              >
                📝 AI로 초안 생성
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      {!isCompleted && (
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="rounded-xl border border-border px-6 py-3 text-sm font-medium transition hover:bg-surface-2"
          >
            {saved ? "✓ 저장됨" : "임시 저장"}
          </button>
          <button
            onClick={handleComplete}
            disabled={!submission.trim()}
            className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            미션 완료
          </button>
        </div>
      )}

      {/* Completed feedback */}
      {isCompleted && userMission?.aiFeedback && (
        <div className="rounded-xl border border-success/20 bg-success/5 p-6">
          <h2 className="font-semibold mb-2 text-success">AI 피드백</h2>
          <p className="text-sm leading-relaxed">{userMission.aiFeedback}</p>
        </div>
      )}
    </div>
  );
}
