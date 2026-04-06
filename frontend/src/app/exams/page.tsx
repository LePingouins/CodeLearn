"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { ClipboardCheck, Clock, Trophy, ChevronRight, Play } from "lucide-react";
import Link from "next/link";

export default function ExamsPage() {
  const [exams, setExams] = useState<any[]>([]);
  const [languages, setLanguages] = useState<any[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getExams(), api.getLanguages()])
      .then(([e, l]) => { setExams(e); setLanguages(l); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter ? exams.filter((e) => e.language?.slug === filter) : exams;

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Exams & Certifications</h1>
          <p className="text-surface-400 mt-1">Test your knowledge and earn certificates</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setFilter("")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${!filter ? "bg-brand-600 text-white" : "bg-surface-800 text-surface-400 hover:text-white"}`}>
            All
          </button>
          {languages.map((l: any) => (
            <button key={l.slug} onClick={() => setFilter(l.slug)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === l.slug ? "bg-brand-600 text-white" : "bg-surface-800 text-surface-400 hover:text-white"}`}>
              {l.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="card text-center py-12">
            <ClipboardCheck className="h-12 w-12 text-surface-600 mx-auto mb-4" />
            <p className="text-surface-400">No exams available yet.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((exam) => (
              <Link key={exam.id} href={`/exams/${exam.id}`}>
                <div className="card hover:border-brand-500/50 transition-colors cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-white">{exam.title}</h3>
                      {exam.language && (
                        <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
                          style={{ backgroundColor: exam.language.color + "20", color: exam.language.color }}>
                          {exam.language.name}
                        </span>
                      )}
                    </div>
                    {exam.isPractice && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400">Practice</span>
                    )}
                  </div>
                  {exam.description && <p className="text-surface-400 text-sm mb-3">{exam.description}</p>}
                  <div className="flex items-center gap-4 text-sm text-surface-500">
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {exam.timeLimit} min</span>
                    <span>{exam._count?.questions || 0} questions</span>
                    <span>Pass: {exam.passThreshold}%</span>
                  </div>
                  {exam.bestAttempt && (
                    <div className={`mt-3 text-sm font-medium ${exam.bestAttempt.passed ? "text-emerald-400" : "text-red-400"}`}>
                      {exam.bestAttempt.passed ? "✓ Passed" : "✗ Not passed"} — Best: {Math.round(exam.bestAttempt.score)}%
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
