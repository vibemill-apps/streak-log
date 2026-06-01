"use client";

import { streakData, formatDate } from "@/lib/data";
import { useState } from "react";

export default function Timeline() {
  const [expanded, setExpanded] = useState(false);
  const points = streakData.streakHistory;
  const maxCount = Math.max(...points.map((p) => p.count));

  return (
    <div className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-700">
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-sm font-mono uppercase tracking-widest text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
      >
        {expanded ? "Collapse timeline" : "Show streak timeline →"}
      </button>

      {expanded && (
        <div className="mt-6 space-y-4">
          <h3 className="text-sm font-sans font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
            Weekly check-in count
          </h3>
          <div className="flex items-end gap-2">
            {points.map((p) => (
              <div key={p.date} className="flex flex-col items-center flex-1">
                <span className="text-xs font-mono text-stone-400 mb-1">
                  {p.count}
                </span>
                <div
                  className="w-full bg-emerald-500/60 dark:bg-emerald-400/40 rounded-t"
                  style={{
                    height: `${(p.count / maxCount) * 120}px`,
                    minHeight: p.count > 0 ? "8px" : "0px",
                  }}
                />
                <span className="text-[10px] font-mono text-stone-400 mt-1 rotate-45 origin-left">
                  {formatDate(p.date)}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-stone-400 italic mt-2">
            Each bar represents the number of check-ins logged that week.
            The current streak has held above 40 check-ins per week since late March.
          </p>
        </div>
      )}
    </div>
  );
}
