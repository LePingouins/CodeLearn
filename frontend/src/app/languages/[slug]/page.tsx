"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { getLanguageIcon, getDifficultyColor } from "@/lib/utils";
import {
  CheckCircle2,
  Circle,
  BookOpen,
  Code2,
  ArrowLeft,
  Target,
  Sparkles,
  Lightbulb,
  Star,
} from "lucide-react";

export default function LanguageDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [language, setLanguage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getLanguage(slug)
      .then(setLanguage)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
        </div>
      </AppShell>
    );
  }

  if (!language) {
    return (
      <AppShell>
        <div className="text-center py-20">
          <p className="text-surface-400">Language not found.</p>
          <Link href="/languages" className="btn-primary mt-4 inline-flex">
            Back to Languages
          </Link>
        </div>
      </AppShell>
    );
  }

  const totalLessons = language.modules.reduce(
    (s: number, m: any) => s + m.lessons.length,
    0
  );
  const completedLessons = language.modules.reduce(
    (s: number, m: any) => s + m.lessons.filter((l: any) => l.completed).length,
    0
  );
  const progress =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Back link */}
        <Link
          href="/languages"
          className="inline-flex items-center gap-2 text-sm text-surface-400 hover:text-surface-200 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> All Languages
        </Link>

        {/* Hero */}
        <div
          className="card relative overflow-hidden"
          style={{
            borderColor: language.color + "30",
          }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              background: `linear-gradient(135deg, ${language.color} 0%, transparent 60%)`,
            }}
          />
          <div className="relative flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">
                  {getLanguageIcon(language.slug)}
                </span>
                <div>
                  <h1 className="text-3xl font-bold text-white">
                    {language.name}
                  </h1>
                  <span
                    className={`badge ${getDifficultyColor(language.difficulty)} mt-1`}
                  >
                    {language.difficulty}
                  </span>
                </div>
              </div>
              <p className="text-surface-300 mb-6">{language.description}</p>

              {/* Progress */}
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="progress-bar h-3">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: language.color,
                      }}
                    />
                  </div>
                </div>
                <span
                  className="text-lg font-bold"
                  style={{ color: language.color }}
                >
                  {progress}%
                </span>
              </div>
              <p className="text-sm text-surface-500 mt-1">
                {completedLessons} of {totalLessons} lessons completed
              </p>
            </div>

            <div className="md:w-80 space-y-4">
              {/* Use Cases */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-surface-300 mb-2">
                  <Target className="h-4 w-4" /> Common Use Cases
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {language.useCases.map((uc: string) => (
                    <span
                      key={uc}
                      className="badge bg-surface-800 text-surface-400"
                    >
                      {uc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-surface-300 mb-2">
                  <Star className="h-4 w-4" /> Key Strengths
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {language.strengths.map((s: string) => (
                    <span
                      key={s}
                      className="badge bg-emerald-500/10 text-emerald-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modules & Lessons */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-brand-400" />
            Learning Roadmap
          </h2>

          <div className="space-y-6">
            {language.modules.map((mod: any) => (
              <div key={mod.id} className="card">
                <h3 className="text-lg font-semibold text-white mb-1">
                  {mod.title}
                </h3>
                {mod.description && (
                  <p className="text-sm text-surface-400 mb-4">
                    {mod.description}
                  </p>
                )}

                <div className="space-y-1">
                  {mod.lessons.map((lesson: any, idx: number) => (
                    <Link
                      key={lesson.id}
                      href={`/languages/${slug}/lessons/${lesson.id}`}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-800 group"
                    >
                      <div className="flex-shrink-0">
                        {lesson.completed ? (
                          <CheckCircle2
                            className="h-5 w-5"
                            style={{ color: language.color }}
                          />
                        ) : (
                          <Circle className="h-5 w-5 text-surface-600 group-hover:text-surface-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${
                            lesson.completed
                              ? "text-surface-300"
                              : "text-surface-200 group-hover:text-white"
                          }`}
                        >
                          {idx + 1}. {lesson.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {lesson.exerciseCount > 0 && (
                          <span className="flex items-center gap-1 text-xs text-surface-500">
                            <Code2 className="h-3 w-3" />
                            {lesson.exerciseCount}
                          </span>
                        )}
                        <span className="badge bg-surface-800 text-surface-500">
                          {lesson.type}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
