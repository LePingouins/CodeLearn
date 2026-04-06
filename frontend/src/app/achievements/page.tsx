"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { Trophy } from "lucide-react";

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.checkAchievements()
      .then(() => api.getAchievements())
      .then(setAchievements)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const earned = achievements.filter((a) => a.earned);
  const locked = achievements.filter((a) => !a.earned);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Achievements</h1>
          <p className="text-surface-400 mt-1">
            {earned.length} / {achievements.length} unlocked
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          </div>
        ) : (
          <>
            {earned.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-3">Unlocked</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {earned.map((a) => (
                    <div key={a.id} className="card border-brand-500/30 bg-brand-500/5">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{a.icon}</span>
                        <div>
                          <h3 className="text-white font-medium">{a.title}</h3>
                          <p className="text-surface-400 text-xs">{a.description}</p>
                          {a.xpReward > 0 && <p className="text-yellow-400 text-xs mt-1">+{a.xpReward} XP</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {locked.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-3">Locked</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {locked.map((a) => (
                    <div key={a.id} className="card opacity-50">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl grayscale">{a.icon}</span>
                        <div>
                          <h3 className="text-surface-400 font-medium">{a.title}</h3>
                          <p className="text-surface-500 text-xs">{a.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {achievements.length === 0 && (
              <div className="card text-center py-12">
                <Trophy className="h-12 w-12 text-surface-600 mx-auto mb-4" />
                <p className="text-surface-400">Achievements will appear here as you learn!</p>
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
