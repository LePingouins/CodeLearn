"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { getLanguageIcon, formatDate } from "@/lib/utils";
import {
  User,
  Calendar,
  BookOpen,
  Code2,
  Trophy,
  StickyNote,
  TrendingUp,
} from "lucide-react";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProfile()
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-surface-700 border-t-brand-500" />
        </div>
      </AppShell>
    );
  }

  if (!profile) {
    return (
      <AppShell>
        <p className="text-surface-400 text-center py-20">
          Failed to load profile.
        </p>
      </AppShell>
    );
  }

  const overallPercent = profile.totalLessons
    ? Math.round((profile.completedLessons / profile.totalLessons) * 100)
    : 0;

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="card flex items-center gap-6">
          <div className="h-20 w-20 rounded-full bg-brand-600/20 flex items-center justify-center text-brand-400 text-2xl font-bold">
            {profile.username?.[0]?.toUpperCase() ?? "U"}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {profile.username}
            </h1>
            <p className="text-surface-400">{profile.email}</p>
            <div className="flex items-center gap-1.5 mt-1 text-sm text-surface-500">
              <Calendar className="h-3.5 w-3.5" />
              Joined {formatDate(profile.createdAt)}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: "Overall Progress",
              value: `${overallPercent}%`,
              Icon: TrendingUp,
            },
            {
              label: "Lessons Completed",
              value: `${profile.completedLessons}/${profile.totalLessons}`,
              Icon: BookOpen,
            },
            {
              label: "Exercises Solved",
              value: profile.totalExercisesSolved,
              Icon: Code2,
            },
            {
              label: "Notes Written",
              value: profile.totalNotes,
              Icon: StickyNote,
            },
          ].map((stat) => (
            <div key={stat.label} className="card text-center">
              <stat.Icon className="h-5 w-5 text-brand-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-surface-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Per-language progress */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Language Progress
          </h2>
          <div className="space-y-3">
            {profile.languages?.map((lang: any) => {
              const pct = lang.totalLessons
                ? Math.round((lang.completed / lang.totalLessons) * 100)
                : 0;
              return (
                <div key={lang.id} className="card flex items-center gap-4">
                  <span className="text-2xl">{getLanguageIcon(lang.slug)}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-surface-200">
                        {lang.name}
                      </p>
                      <p className="text-xs text-surface-500">
                        {lang.completed}/{lang.totalLessons} lessons
                      </p>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="h-full rounded-full bg-brand-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-brand-400 w-12 text-right">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        {profile.recentActivity?.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">
              Recent Activity
            </h2>
            <div className="card divide-y divide-surface-800">
              {profile.recentActivity.map((a: any, i: number) => (
                <div key={i} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Trophy className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-surface-200 truncate">
                      Completed <span className="font-medium">{a.lesson?.title}</span>
                    </p>
                    <p className="text-xs text-surface-500">
                      {a.lesson?.module?.language?.name}
                    </p>
                  </div>
                  <span className="text-xs text-surface-500">
                    {formatDate(a.completedAt)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
