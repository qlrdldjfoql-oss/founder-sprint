"use client";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
  showPercentage?: boolean;
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  size = "md",
  color = "bg-primary",
  showPercentage = true,
}: ProgressBarProps) {
  const percentage = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 0;
  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && <span className="text-muted">{label}</span>}
          {showPercentage && (
            <span className="font-medium tabular-nums">{percentage}%</span>
          )}
        </div>
      )}
      <div className={`w-full rounded-full bg-surface-2 ${heights[size]}`}>
        <div
          className={`${heights[size]} rounded-full ${color} animate-progress transition-all duration-700`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
