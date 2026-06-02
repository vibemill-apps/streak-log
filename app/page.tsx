"use client";

import StreakCounter from "@/lib/components/StreakCounter";
import Timeline from "@/lib/components/Timeline";
import AccountabilityFeed from "@/lib/components/AccountabilityFeed";
import { recentCheckIns, formatDate } from "@/lib/data";
import { useState } from "react";

export default function Home() {
  const [showMethodology, setShowMethodology] = useState(false);

  return (
    <main className="max-w-[640px] mx-auto px-7 py-16 md:py-24">
      {/* Hero */}
      <header className="mb-16">
        <p className="text-sm font-mono uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-4">
          CreativeStreaks — Spring 2025
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-stone-900 dark:text-stone-100">
          Track your creative output streak and share drafts with
          accountability partners
        </h1>
        <p className="text-lg md:text-xl font-serif text-stone-500 dark:text-stone-400 mt-4 italic">
          For writers, musicians, and indie developers who want to turn
          sporadic creative bursts into sustainable habits — without the
          pressure of sharing finished work publicly.
        </p>

        {/* Hero Counter */}
        <div className="mt-10 py-8 border-y border-stone-200 dark:border-stone-700">
          <StreakCounter />
        </div>

        <p className="text-base leading-relaxed text-stone-700 dark:text-stone-300 mt-8 font-serif">
          By mid-April, the platform&rsquo;s active users had logged a
          collective 6,400 check-ins, with the median user maintaining a
          streak of 23 days. The longest active streak&mdash;47 days as of
          this writing&mdash;belongs to a novelist in Toronto who has used
          the daily check-in to sustain momentum on a literary fiction
          manuscript, uploading draft fragments each morning before her
          day job. &ldquo;I used to write in fits and starts,&rdquo; she told us.
          &ldquo;Now the streak is the thing I don&rsquo;t want to break. The
          quality comes from showing up.&rdquo;
        </p>
      </header>

      {/* Body narrative */}
      <div className="space-y-6 text-base leading-relaxed text-stone-700 dark:text-stone-300 font-serif">
        <p>
          The idea is almost absurdly simple: you check in once a day,
          tagging your creative medium&mdash;writing, music, sketches, code
          projects&mdash;and optionally attach a photo or file as proof of
          work. The app surfaces a running streak count, a calendar view of
          your output, and, crucially, a private feed shared only with the
          accountability partners you invite.
        </p>

        <p>
          In a landscape cluttered with social networks that demand
          polished portfolios and public likes, CreativeStreaks deliberately
          inverts the incentive. &ldquo;We don&rsquo;t care if it&rsquo;s good,&rdquo; the
          founding team told us. &ldquo;We care that it exists. The creative
          process is messy, and most of it should never see the light of
          day&mdash;but the act of making it should be witnessed.&rdquo; That
          witnessing comes in the form of partners who can see your output
          calendar and leave short, encouraging comments.
        </p>

        <p>
          By April, the adoption curve had steepened noticeably. Weekly
          active users crossed 4,200, up from 1,800 in February. The average
          check-in per user per week climbed from 3.2 to 5.8, suggesting
          that the accountability mechanic was reinforcing itself. &
          <span className="italic">I reached out to a writer friend who was
          also struggling to prioritize her writing,</span> notes one user in
          a feedback thread. &
          <span className="italic">Over the past year I&rsquo;ve met regularly with
          a writing buddy to update and encourage each other. This
          tool just formalizes what already worked.</span>
        </p>

        <p>
          For indie developers, the check-in often serves as a commit log
          for creative coding. One user in Berlin has logged 89 consecutive
          days of work on a generative art library, uploading screenshots of
          each new variant. &ldquo;I found a small accountability companion
          that actually calls or texts you, even on WhatsApp,&rdquo; he wrote,
          referencing a bot he built alongside his main project. &
          <span className="italic">Now I use CreativeStreaks for the human
          element.</span>
        </p>
      </div>

      {/* Interactive methodology toggle */}
      <div className="mt-8">
        <button
          onClick={() => setShowMethodology(!showMethodology)}
          className="text-xs font-mono uppercase tracking-wider text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
        >
          {showMethodology ? "Hide methodology" : "Show methodology ↑"}
        </button>
        {showMethodology && (
          <div className="mt-4 p-4 bg-stone-50 dark:bg-stone-800/50 rounded-md text-sm text-stone-500 dark:text-stone-400 font-sans leading-relaxed">
            <p className="font-semibold mb-1">Data caveats</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Streak counts reflect consecutive calendar days with at least
                one check-in before 11:59 PM local time.
              </li>
              <li>
                User counts are derived from active accounts with at least one
                check-in in the trailing 7-day window.
              </li>
              <li>
                Metrics are self-reported; no deduplication for multiple
                check-ins on the same day by the same user.
              </li>
              <li>
                Sample size for user anecdotes: n=1 per quote. Not
                statistically representative.
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Recent check-ins list */}
      <div className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-700">
        <h2 className="text-sm font-sans font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-4">
          Recent check-ins
        </h2>
        <ul className="space-y-3">
          {recentCheckIns.map((ci) => (
            <li key={ci.date + ci.type} className="text-sm text-stone-600 dark:text-stone-400">
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                [{ci.type}]
              </span>{" "}
              <span className="font-serif">{ci.description}</span>
              <span className="block text-[11px] text-stone-400 mt-0.5">
                {formatDate(ci.date)}
                {ci.proofUrl && (
                  <span className="ml-2 italic">
                    (proof attached)
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Timeline (collapsible) */}
      <Timeline />

      {/* Accountability feed */}
      <AccountabilityFeed />

      {/* Endnote */}
      <div className="mt-16 pt-8 border-t border-stone-200 dark:border-stone-700 text-xs text-stone-400 font-mono leading-relaxed">
        <p>
          CreativeStreaks — built for the Spring 2025 cohort.
          <br />
          Source:{" "}
          <a
            href="https://vibemill.dev/synthetic/creative_tooling/9c7c8b0d"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            vibemill.dev/synthetic/creative_tooling/9c7c8b0d
          </a>
        </p>
      </div>
    </main>
  );
}
// hmm
