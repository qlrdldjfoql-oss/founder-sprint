"use client";

import type { Mission, MissionStatus } from "@/lib/types";

interface MissionCardProps {
  mission: Mission;
  status: MissionStatus;
  onClick: () => void;
}

const statusConfig: Record<
  MissionStatus,
  { bg: string; text: string; label: string; icon: string }
> = {
  locked: { bg: "bg-surface-2", text: "text-muted", label: "잠김", icon: "🔒" },
  available: { bg: "bg-white border border-border", text: "text-foreground", label: "시작 가능", icon: "⭐" },
  in_progress: { bg: "bg-primary/5 border border-primary/20", text: "text-foreground", label: "진행 중", icon: "🔥" },
  completed: { bg: "bg-success/5 border border-success/20", text: "text-foreground", label: "완료", icon: "✅" },
};

export default function MissionCard({ mission, status, onClick }: MissionCardProps) {
  const config = statusConfig[status];
  const isClickable = status !== "locked";

  return (
    <button
      onClick={isClickable ? onClick : undefined}
      disabled={!isClickable}
      className={`w-full rounded-xl p-4 text-left transition ${config.bg} ${config.text} ${
        isClickable ? "hover:shadow-md cursor-pointer" : "opacity-60 cursor-not-allowed"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm">{config.icon}</span>
            <span className="text-xs font-medium text-muted uppercase tracking-wide">
              {config.label}
            </span>
            {mission.type === "artifact" && (
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs text-accent font-medium">
                산출물
              </span>
            )}
          </div>
          <h3 className="font-semibold text-base mb-1">{mission.titleKo}</h3>
          <p className="text-sm text-muted line-clamp-2">{mission.descriptionKo}</p>
        </div>
        <div className="flex-shrink-0 text-right">
          <span className="text-xs text-muted">{mission.estimatedMinutes}분</span>
        </div>
      </div>

      {status !== "locked" && (
        <div className="mt-3 flex flex-wrap gap-1">
          {mission.successCriteria.slice(0, 2).map((c, i) => (
            <span
              key={i}
              className="inline-flex items-center rounded-md bg-surface-2 px-2 py-0.5 text-xs text-muted"
            >
              {status === "completed" ? "✓" : "○"} {c}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
