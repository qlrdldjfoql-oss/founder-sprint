"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getState } from "@/lib/store";
import { tracks } from "@/lib/data/tracks";
import ProgressBar from "@/components/ProgressBar";
import type { Track, UserTrack } from "@/lib/types";

export default function MissionsPage() {
  const [activeTrack, setActiveTrack] = useState<UserTrack | null>(null);

  useEffect(() => {
    setActiveTrack(getState().activeTrack);
  }, []);

  if (!activeTrack) return null;

  const track = tracks.find((t) => t.id === activeTrack.trackId) as Track;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span>{track.icon}</span> {track.nameKo}
        </h1>
        <p className="text-muted mt-1">{track.descriptionKo}</p>
      </div>

      <div className="space-y-8">
        {track.weeks.map((week) => {
          const isCurrent = week.number === activeTrack.currentWeek;
          const isPast = week.number < activeTrack.currentWeek;
          const isFuture = week.number > activeTrack.currentWeek;

          const weekMissionCount = week.missions.length;
          const completedInWeek = week.missions.filter(
            (m) => activeTrack.missions[m.id]?.status === "completed"
          ).length;

          return (
            <div
              key={week.number}
              className={`rounded-xl border p-6 transition ${
                isCurrent
                  ? "border-primary/30 bg-primary/5"
                  : isPast
                  ? "border-success/20 bg-success/5"
                  : "border-border bg-surface opacity-60"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {isCurrent && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-white font-medium">
                        현재 주차
                      </span>
                    )}
                    {isPast && (
                      <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs text-success font-medium">
                        완료
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold">
                    Week {week.number}: {week.titleKo}
                  </h2>
                  <p className="text-sm text-muted mt-1">{week.objectiveKo}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium">
                    {completedInWeek}/{weekMissionCount}
                  </span>
                </div>
              </div>

              <ProgressBar
                value={completedInWeek}
                max={weekMissionCount}
                size="sm"
                showPercentage={false}
                color={isPast ? "bg-success" : "bg-primary"}
              />

              <div className="mt-4 space-y-2">
                {week.missions.map((mission) => {
                  const userMission = activeTrack.missions[mission.id];
                  const status = isFuture
                    ? "locked"
                    : userMission?.status || "available";
                  const statusConfig: Record<string, { icon: string; color: string }> = {
                    completed: { icon: "✅", color: "text-success" },
                    in_progress: { icon: "🔥", color: "text-primary" },
                    available: { icon: "⭐", color: "text-foreground" },
                    locked: { icon: "🔒", color: "text-muted" },
                  };
                  const cfg = statusConfig[status];

                  return (
                    <Link
                      key={mission.id}
                      href={
                        status === "locked"
                          ? "#"
                          : `/dashboard/missions/${mission.id}`
                      }
                      className={`flex items-center gap-3 rounded-lg border border-border p-3 transition ${
                        status === "locked"
                          ? "cursor-not-allowed opacity-50"
                          : "hover:border-primary/30 hover:bg-white"
                      }`}
                      onClick={(e) => status === "locked" && e.preventDefault()}
                    >
                      <span>{cfg.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium text-sm ${cfg.color}`}>
                          {mission.titleKo}
                        </p>
                        <p className="text-xs text-muted truncate">
                          {mission.descriptionKo}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {mission.type === "artifact" && (
                          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs text-accent">
                            산출물
                          </span>
                        )}
                        <span className="text-xs text-muted">
                          {mission.estimatedMinutes}분
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
