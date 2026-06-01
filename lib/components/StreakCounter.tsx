"use client";

import { streakData } from "@/lib/data";

export default function StreakCounter() {
  const fraction = streakData.currentStreak / streakData.longestStreak;

  return (
    <div className="flex flex-col items-center">
      <span className="text-7xl md:text-8xl font-bold tracking-tight text-emerald-700 dark:text-emerald-300 tabular-nums">
        {streakData.currentStreak}
      </span>
      <span className="text-sm font-mono uppercase tracking-widest text-stone-400 mt-1">
        day streak
      </span>
      <div className="mt-3 w-48 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${Math.min(fraction * 100, 100)}%` }}
        />
      </div>
      <p className="text-xs text-stone-400 mt-1 font-mono">
        {streakData.currentStreak} / {streakData.longestStreak} personal best
      </p>
    </div>
  );
}
