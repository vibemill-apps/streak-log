export interface CheckIn {
  date: string; // YYYY-MM-DD
  type: string; // writing, music, sketches, code
  description: string;
  proofUrl?: string;
}

exinterface AccountabilityPartner {
  name: string;
  avatarInitials: string;
  joined: string; // YYYY-MM-DD
}

exinterface StreakData {
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
  streakHistory: { date: string; count: number }[];
}

exinterface Comment {
  id: string;
  partnerName: string;
  message: string;
  createdAt: string;
}

exconst streakData: StreakData = {
  currentStreak: 47,
  longestStreak: 68,
  totalCheckIns: 312,
  streakHistory: [
    { date: "2025-03-01", count: 28 },
    { date: "2025-03-08", count: 33 },
    { date: "2025-03-15", count: 29 },
    { date: "2025-03-22", count: 36 },
    { date: "2025-04-01", count: 40 },
    { date: "2025-04-08", count: 42 },
    { date: "2025-04-15", count: 45 },
    { date: "2025-04-22", count: 47 },
  ],
};

exconst recentCheckIns: CheckIn[] = [
  {
    date: "2025-04-22",
    type: "writing",
    description: "Completed first draft of Chapter 12 — the scene where Elias confronts the archivist.",
    proofUrl: "/uploads/ch12-draft.png",
  },
  {
    date: "2025-04-21",
    type: "music",
    description: "Laid down scratch track for the B-section bridge. Needs a second pass on the bassline.",
    proofUrl: "/uploads/bridge-scratch.mp3",
  },
  {
    date: "2025-04-20",
    type: "sketches",
    description: "Three gesture studies of hands holding objects — fountain pen, coffee cup, smartphone.",
    proofUrl: "/uploads/hand-gestures.jpg",
  },
  {
    date: "2025-04-19",
    type: "code",
    description: "Implemented adjacency-list graph traversal in Rust. Tests pass for DFS and BFS.",
    proofUrl: "/uploads/graph-traversal.png",
  },
];

exconst partners: AccountabilityPartner[] = [
  { name: "Mira Chen", avatarInitials: "MC", joined: "2025-02-14" },
  { name: "James Okonkwo", avatarInitials: "JO", joined: "2025-03-01" },
  { name: "Sofia Reyes", avatarInitials: "SR", joined: "2025-03-22" },
];

exconst comments: Comment[] = [
  {
    id: "c1",
    partnerName: "Mira Chen",
    message: "That Chapter 12 draft is your best yet. The pacing on page 3 is chef-kiss. Keep going!",
    createdAt: "2025-04-22T18:30:00Z",
  },
  {
    id: "c2",
    partnerName: "James Okonkwo",
    message: "Heard the bridge scratch — what if you dropped the bassline out entirely on the second repeat? Let the vocals breathe.",
    createdAt: "2025-04-22T07:15:00Z",
  },
  {
    id: "c3",
    partnerName: "Sofia Reyes",
    message: "Those hand studies are getting so good. Next session: try foreshortening from a low angle.",
    createdAt: "2025-04-20T22:04:00Z",
  },
];

exfunction formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

exfunction formatRelative(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return `${diffDays} days ago`;
}
// fix later
// hmm
