"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import ExerciseCard from "@/components/practice/ExerciseCard";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Code2,
  Eye,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const HtmlLivePreview = dynamic(
  () => import("@/components/practice/HtmlLivePreview"),
  { ssr: false }
);

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const lessonId = params.lessonId as string;
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [tab, setTab] = useState<"lesson" | "exercises" | "playground">("lesson");
  const isHtmlCss = slug === "html" || slug === "css";

  useEffect(() => {
    api
      .getLesson(lessonId)
      .then(setLesson)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [lessonId]);

  const handleComplete = async () => {
    setCompleting(true);
    try {
      await api.completeLesson(lessonId);
      setLesson((prev: any) => ({ ...prev, completed: true }));
    } catch (err) {
      console.error(err);
    }
    setCompleting(false);
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
        </div>
      </AppShell>
    );
  }

  if (!lesson) {
    return (
      <AppShell>
        <p className="text-surface-400 text-center py-20">
          Lesson not found.
        </p>
      </AppShell>
    );
  }

  const { module } = lesson;
  const currentIdx = module.lessons.findIndex(
    (l: any) => l.id === lesson.id
  );
  const prevLesson = currentIdx > 0 ? module.lessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx < module.lessons.length - 1
      ? module.lessons[currentIdx + 1]
      : null;

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-surface-500">
          <Link
            href={`/languages/${slug}`}
            className="hover:text-surface-300 transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="h-4 w-4" />
            {module.language.name}
          </Link>
          <span>/</span>
          <span className="text-surface-300">{module.title}</span>
          <span>/</span>
          <span className="text-surface-200">{lesson.title}</span>
        </div>

        {/* Header */}
        <div className="card" style={{ borderColor: module.language.color + "30" }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
              <p className="text-sm text-surface-400 mt-1">
                {module.title} &middot; Lesson {currentIdx + 1} of{" "}
                {module.lessons.length}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {lesson.completed ? (
                <span className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" /> Completed
                </span>
              ) : (
                <button
                  onClick={handleComplete}
                  className="btn-primary"
                  disabled={completing}
                >
                  {completing ? "Saving..." : "Mark Complete"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-surface-800">
          <button
            onClick={() => setTab("lesson")}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === "lesson"
                ? "border-brand-500 text-brand-400"
                : "border-transparent text-surface-400 hover:text-surface-200"
            }`}
          >
            <BookOpen className="h-4 w-4" /> Lesson
          </button>
          {lesson.exercises.length > 0 && (
            <button
              onClick={() => setTab("exercises")}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                tab === "exercises"
                  ? "border-brand-500 text-brand-400"
                  : "border-transparent text-surface-400 hover:text-surface-200"
              }`}
            >
              <Code2 className="h-4 w-4" /> Exercises ({lesson.exercises.length}
              )
            </button>
          )}
          {isHtmlCss && (
            <button
              onClick={() => setTab("playground")}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                tab === "playground"
                  ? "border-brand-500 text-brand-400"
                  : "border-transparent text-surface-400 hover:text-surface-200"
              }`}
            >
              <Eye className="h-4 w-4" /> Playground
            </button>
          )}
        </div>

        {/* Content */}
        {tab === "lesson" ? (
          <div className="card">
            <div className="prose max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {lesson.content}
              </ReactMarkdown>
            </div>
          </div>
        ) : tab === "playground" ? (
          <HtmlLivePreview />
        ) : (
          <div className="space-y-6">
            {lesson.exercises.map((ex: any, idx: number) => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                index={idx + 1}
                languageSlug={slug}
              />
            ))}
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4">
          {prevLesson ? (
            <Link
              href={`/languages/${slug}/lessons/${prevLesson.id}`}
              className="btn-secondary"
            >
              <ArrowLeft className="h-4 w-4" /> {prevLesson.title}
            </Link>
          ) : (
            <div />
          )}
          {nextLesson ? (
            <Link
              href={`/languages/${slug}/lessons/${nextLesson.id}`}
              className="btn-primary"
            >
              {nextLesson.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link href={`/languages/${slug}`} className="btn-primary">
              Back to {module.language.name} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </AppShell>
  );
}
