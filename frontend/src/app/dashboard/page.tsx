"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { getLanguageIcon, getDifficultyColor, formatRelativeDate } from "@/lib/utils";
import {
  BookOpen,
  CheckCircle2,
  Trophy,
  TrendingUp,
  ArrowRight,
  Clock,
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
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
              Welcome back, {user?.username}
            </h1>
            <p className="text-surface-400 mt-1">
              Continue your learning journey. You&apos;re making great progress!
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/10">
                  <TrendingUp className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {overallProgress}%
                  </p>
                  <p className="text-xs text-surface-400">Overall Progress</p>
                </div>
              </div>
              <div className="progress-bar mt-3">
                <div
                  className="progress-fill bg-brand-500"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                  <BookOpen className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {completedLessons}
                  </p>
                  <p className="text-xs text-surface-400">
                    Lessons Completed
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                  <CheckCircle2 className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {progress?.completedExercises || 0}
                  </p>
                  <p className="text-xs text-surface-400">
                    Exercises Solved
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                  <Trophy className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {languages.filter((l) => l.progress === 100).length}
                  </p>
                  <p className="text-xs text-surface-400">
                    Languages Mastered
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Language Cards */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">
                Programming Languages
              </h2>
              <Link
                href="/languages"
                className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {languages.map((lang) => (
                <Link
                  key={lang.slug}
                  href={`/languages/${lang.slug}`}
                  className="card-hover group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">
                      {getLanguageIcon(lang.slug)}
                    </span>
                    <span
                      className={`badge ${getDifficultyColor(lang.difficulty)}`}
                    >
                      {lang.difficulty}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-brand-400 transition-colors">
                    {lang.name}
                  </h3>
                  <p className="text-xs text-surface-400 mb-4 line-clamp-2">
                    {lang.description}
                  </p>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${lang.progress}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-surface-500">
                      {lang.completedLessons}/{lang.totalLessons} lessons
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: lang.color }}
                    >
                      {lang.progress}%
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">
              Recent Activity
            </h2>
            {progress?.recentActivity?.length > 0 ? (
              <div className="card divide-y divide-surface-800">
                {progress.recentActivity.map((activity: any, i: number) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-surface-200 truncate">
                        Completed &quot;{activity.lessonTitle}&quot;
                      </p>
                      <p className="text-xs text-surface-500">
                        {activity.languageName}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-surface-500">
                      <Clock className="h-3 w-3" />
                      {formatRelativeDate(activity.completedAt)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card text-center py-10">
                <BookOpen className="h-10 w-10 text-surface-600 mx-auto mb-3" />
                <p className="text-surface-400 text-sm">
                  No activity yet. Start a lesson to track your progress!
                </p>
                <Link href="/languages" className="btn-primary mt-4 inline-flex">
                  Browse Languages
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
