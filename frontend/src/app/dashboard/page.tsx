"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { getLanguageIcon, getDifficultyColor, formatRelativeDate } from "@/lib/utils";
import {
  BookOpen,
  CheckCircle2,
  Trophy,
  TrendingUp,
  ArrowRight,
  Clock,
  Flame,
  Zap,
  Timer,
  Play,
  Square,
  Target,
} from "lucide-react";

// ── XP / Level helpers ───────────────────────────────────────────────────
// These are display-only helpers. The authoritative XP value always comes
// from the server (user.xp) to prevent client/server divergence.

function getLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

function xpForNextLevel(currentLevel: number): number {
  return currentLevel ** 2 * 100;
}

function getLevelTitle(level: number): string {
  if (level < 3) return "Beginner";
  if (level < 6) return "Learner";
  if (level < 10) return "Developer";
  if (level < 15) return "Engineer";
  if (level < 20) return "Expert";
  return "Master";
}

// ── Study Timer (Pomodoro) ───────────────────────────────────────────────
function StudyTimer() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    if (!running) return;
    const iv = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, [running]);

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const start = async () => {
    try {
      const res = await api.startStudySession();
      setSessionId(res.id);
      setSeconds(0);
      setRunning(true);
    } catch { setRunning(true); setSeconds(0); }
  };

  const stop = async () => {
    setRunning(false);
    if (sessionId) {
      try { await api.endStudySession(sessionId); } catch {}
      setSessionId(null);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
          <Timer className="h-5 w-5 text-purple-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">Study Timer</p>
          <p className="text-xs text-surface-500">Track your focus time</p>
        </div>
      </div>
      <p className="text-3xl font-mono font-bold text-white text-center my-4">{fmt(seconds)}</p>
      <div className="flex justify-center">
        {running ? (
          <button onClick={stop} className="flex items-center gap-2 btn-primary bg-red-600 hover:bg-red-500 px-4 py-2 text-sm">
            <Square className="h-4 w-4" /> Stop
          </button>
        ) : (
          <button onClick={start} className="flex items-center gap-2 btn-primary px-4 py-2 text-sm">
            <Play className="h-4 w-4" /> Start Session
          </button>
        )}
      </div>
    </div>
  );
}

// ── Daily Challenge Widget ───────────────────────────────────────────────
function DailyChallengeWidget() {
  const [challenge, setChallenge] = useState<any>(null);

  useEffect(() => {
    api.getDailyChallenge().then(setChallenge).catch(() => {});
  }, []);

  if (!challenge) return null;

  // Build the deep-link to the actual lesson if we have enough info
  const challengeHref =
    challenge.languageSlug && challenge.lessonId
      ? `/languages/${challenge.languageSlug}/lessons/${challenge.lessonId}`
      : challenge.languageSlug
      ? `/languages/${challenge.languageSlug}`
      : `/languages`;

  return (
    <div className="card border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
          <Target className="h-5 w-5 text-amber-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">Daily Challenge</p>
          <p className="text-xs text-surface-500">{challenge.language}</p>
        </div>
      </div>
      <p className="text-surface-300 text-sm mb-3">{challenge.title}</p>
      <Link href={challengeHref} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
        Take the challenge <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useLocale();
  const [languages, setLanguages] = useState<any[]>([]);
  const [progress, setProgress] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getLanguages(), api.getProgress()])
      .then(([langs, prog]) => {
        setLanguages(langs);
        setProgress(prog);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalLessons = languages.reduce((s, l) => s + l.totalLessons, 0);
  const completedLessons = languages.reduce((s, l) => s + l.completedLessons, 0);
  const overallProgress =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Use server-authoritative XP / level / streak from the authenticated user
  // object — these are kept accurate by the backend regardless of which
  // actions awarded XP (lessons, achievements, exams, etc.).
  const xp = user?.xp ?? 0;
  const streak = user?.streak ?? 0;
  const level = getLevel(xp);
  const currentLevelXP = (level - 1) ** 2 * 100;
  const nextLevelXP = xpForNextLevel(level);
  const xpIntoLevel = xp - currentLevelXP;
  const xpNeeded = nextLevelXP - currentLevelXP;
  const levelPct = xpNeeded > 0 ? Math.round((xpIntoLevel / xpNeeded) * 100) : 0;

  return (
    <AppShell>
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
        </div>
      ) : (
        <div className="space-y-8">
          {/* Welcome Header */}
          <div>
            <h1 className="text-2xl font-bold text-white">
              {t("dashboard.welcome")}, {user?.username}
            </h1>
            <p className="text-surface-400 mt-1">
              {t("dashboard.subtitle")}
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Overall progress */}
            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/10">
                  <TrendingUp className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{overallProgress}%</p>
                  <p className="text-xs text-surface-400">{t("languages.progress")}</p>
                </div>
              </div>
              <div className="progress-bar mt-3">
                <div className="progress-fill bg-brand-500" style={{ width: `${overallProgress}%` }} />
              </div>
            </div>

            {/* Lessons completed */}
            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                  <BookOpen className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{completedLessons}</p>
                  <p className="text-xs text-surface-400">{t("dashboard.lessonsCompleted")}</p>
                </div>
              </div>
            </div>

            {/* Streak */}
            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                  <Flame className={`h-5 w-5 ${streak > 0 ? "text-orange-400" : "text-surface-600"}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{streak}</p>
                  <p className="text-xs text-surface-400">
                    {streak === 1 ? "Day Streak" : "Day Streak"}
                    {streak >= 7 ? " 🔥" : ""}
                  </p>
                </div>
              </div>
              {streak > 0 && (
                <p className="text-xs text-surface-500 mt-2">
                  {streak >= 30 ? "Incredible streak!" : streak >= 7 ? "Keep it up!" : "Study every day!"}
                </p>
              )}
            </div>

            {/* XP & Level */}
            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10">
                  <Zap className="h-5 w-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {xp.toLocaleString()} XP
                  </p>
                  <p className="text-xs text-surface-400">
                    Level {level} &middot; {getLevelTitle(level)}
                  </p>
                </div>
              </div>
              <div className="progress-bar mt-3" title={`${xpIntoLevel} / ${xpNeeded} XP to Level ${level + 1}`}>
                <div
                  className="h-full rounded-full bg-yellow-500 transition-all"
                  style={{ width: `${levelPct}%` }}
                />
              </div>
              <p className="text-xs text-surface-600 mt-1">
                {xpIntoLevel}/{xpNeeded} XP → Level {level + 1}
              </p>
            </div>
          </div>

          {/* Daily Challenge + Study Timer Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DailyChallengeWidget />
            <StudyTimer />
          </div>

          {/* Language Cards */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">{t("nav.languages")}</h2>
              <Link href="/languages" className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
                {t("dashboard.viewAll")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {languages.map((lang) => (
                <Link key={lang.slug} href={`/languages/${lang.slug}`} className="card-hover group">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{getLanguageIcon(lang.slug)}</span>
                    <span className={`badge ${getDifficultyColor(lang.difficulty)}`}>
                      {lang.difficulty}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-brand-400 transition-colors">
                    {lang.name}
                  </h3>
                  <p className="text-xs text-surface-400 mb-4 line-clamp-2">{lang.description}</p>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${lang.progress}%`, backgroundColor: lang.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-surface-500">
                      {lang.completedLessons}/{lang.totalLessons} {t("languages.lessons")}
                    </span>
                    <span className="text-xs font-medium" style={{ color: lang.color }}>
                      {lang.progress}%
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">{t("dashboard.recentActivity")}</h2>
            {progress?.recentActivity?.length > 0 ? (
              <div className="card divide-y divide-surface-800">
                {progress.recentActivity.map((activity: any, i: number) => (
                  <div key={i} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-surface-200 truncate">
                        Completed &quot;{activity.lessonTitle}&quot;
                      </p>
                      <p className="text-xs text-surface-500">{activity.languageName}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-yellow-500">+50 XP</span>
                      <div className="flex items-center gap-1 text-xs text-surface-500">
                        <Clock className="h-3 w-3" />
                        {formatRelativeDate(activity.completedAt)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card text-center py-10">
                <BookOpen className="h-10 w-10 text-surface-600 mx-auto mb-3" />
                <p className="text-surface-400 text-sm">{t("dashboard.noActivity")}</p>
                <Link href="/languages" className="btn-primary mt-4 inline-flex">
                  {t("nav.languages")}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}



