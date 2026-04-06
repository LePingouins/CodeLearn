"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { getLanguageIcon, getDifficultyColor } from "@/lib/utils";
import { Search } from "lucide-react";

export default function LanguagesPage() {
  const [languages, setLanguages] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | "beginner" | "intermediate" | "advanced">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getLanguages()
      .then(setLanguages)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = languages.filter(
    (l) =>
      (difficulty === "all" || l.difficulty.toLowerCase() === difficulty) &&
      (l.name.toLowerCase().includes(search.toLowerCase()) ||
       l.description.toLowerCase().includes(search.toLowerCase()))
  );

  const difficultyOptions: { value: "all" | "beginner" | "intermediate" | "advanced"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Programming Languages
            </h1>
            <p className="text-surface-400 mt-1">
              Choose a language and start learning
            </p>
          </div>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-500" />
            <input
              type="text"
              className="input pl-10"
              placeholder="Search languages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Difficulty filter chips */}
        <div className="flex flex-wrap gap-2">
          {difficultyOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setDifficulty(opt.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                difficulty === opt.value
                  ? "bg-brand-600 text-white"
                  : "bg-surface-800 text-surface-400 hover:bg-surface-700 hover:text-surface-200"
              }`}
            >
              {opt.label}
              {opt.value !== "all" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({languages.filter(l => opt.value === "all" || l.difficulty.toLowerCase() === opt.value).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((lang) => (
              <Link
                key={lang.slug}
                href={`/languages/${lang.slug}`}
                className="card-hover group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl">{getLanguageIcon(lang.slug)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-brand-400 transition-colors">
                        {lang.name}
                      </h3>
                      <span
                        className={`badge ${getDifficultyColor(lang.difficulty)}`}
                      >
                        {lang.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-surface-400 line-clamp-2">
                      {lang.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {lang.useCases.slice(0, 3).map((uc: string) => (
                    <span
                      key={uc}
                      className="badge bg-surface-800 text-surface-400"
                    >
                      {uc}
                    </span>
                  ))}
                </div>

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
                    className="text-xs font-semibold"
                    style={{ color: lang.color }}
                  >
                    {lang.progress}%
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
