export function getLanguageIcon(slug: string): string {
  const icons: Record<string, string> = {
    html: "🌐",
    css: "🎨",
    javascript: "⚡",
    python: "🐍",
    java: "☕",
    csharp: "🔷",
    cpp: "⚙️",
    ruby: "💎",
    go: "🐹",
    rust: "🦀",
    typescript: "📘",
    sql: "🗃️",
    "ai-prompting": "🤖",
  };
  return icons[slug] || "📝";
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case "beginner":
      return "text-emerald-400 bg-emerald-400/10";
    case "intermediate":
      return "text-amber-400 bg-amber-400/10";
    case "advanced":
      return "text-red-400 bg-red-400/10";
    default:
      return "text-surface-400 bg-surface-400/10";
  }
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatRelativeDate(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const diff = now.getTime() - then.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
}
