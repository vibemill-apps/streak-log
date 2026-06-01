"use client";

import { partners, comments, formatRelative } from "@/lib/data";
import { useState } from "react";

export default function AccountabilityFeed() {
  const [showAllComments, setShowAllComments] = useState(false);
  const visibleComments = showAllComments ? comments : comments.slice(0, 2);

  return (
    <div className="mt-10 pt-6 border-t border-stone-200 dark:border-stone-700">
      <h2 className="text-sm font-sans font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-4">
        Accountability Feed
      </h2>

      {/* Partners */}
      <div className="flex flex-wrap gap-3 mb-6">
        {partners.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 rounded-full px-3 py-1.5 text-sm"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-200 dark:bg-emerald-700 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
              {p.avatarInitials}
            </span>
            <span className="text-stone-700 dark:text-stone-300">{p.name}</span>
          </div>
        ))}
      </div>

      {/* Comments */}
      <div className="space-y-4">
        {visibleComments.map((c) => (
          <div
            key={c.id}
            className="pl-4 border-l-2 border-emerald-300 dark:border-emerald-600"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold text-stone-700 dark:text-stone-200">
                {c.partnerName}
              </span>
              <span className="text-xs text-stone-400">
                {formatRelative(c.createdAt)}
              </span>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
              &ldquo;{c.message}&rdquo;
            </p>
          </div>
        ))}
      </div>

      {comments.length > 2 && !showAllComments && (
        <button
          onClick={() => setShowAllComments(true)}
          className="mt-4 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          View all {comments.length} comments
        </button>
      )}

      {showAllComments && comments.length > 2 && (
        <button
          onClick={() => setShowAllComments(false)}
          className="mt-4 text-sm text-stone-400 hover:underline"
        >
          Show fewer
        </button>
      )}
    </div>
  );
}
