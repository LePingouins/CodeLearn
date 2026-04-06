"use client";

import { useEffect, useState, useCallback, useRef } from "react";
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
  Copy,
  Check,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// ── Copy button for code blocks ─────────────────────────────────────────
function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={copy}
      className="absolute right-2 top-2 rounded-md p-1.5 text-surface-400 hover:bg-surface-700 hover:text-surface-200 transition-colors"
      title={copied ? "Copied!" : "Copy code"}
    >
      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

// ── Bookmark helpers ─────────────────────────────────────────────────────
const BOOKMARKS_KEY = "codelearn_bookmarks";

interface BookmarkEntry {
  lessonId: string;
  lessonTitle: string;
  languageName: string;
  languageSlug: string;
  moduleTitle: string;
  savedAt: string;
}

function getBookmarks(): BookmarkEntry[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveBookmarks(bookmarks: BookmarkEntry[]) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
}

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
  const [bookmarked, setBookmarked] = useState(false);
  const isHtmlCss = slug === "html" || slug === "css";

  useEffect(() => {
    api
      .getLesson(lessonId)
      .then(setLesson)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [lessonId]);

  // Check bookmark status once lesson loads
  useEffect(() => {
    if (!lessonId) return;
    const bms = getBookmarks();
    setBookmarked(bms.some((b) => b.lessonId === lessonId));
  }, [lessonId]);

  const toggleBookmark = useCallback(() => {
    if (!lesson) return;
    const bms = getBookmarks();
    if (bookmarked) {
      saveBookmarks(bms.filter((b) => b.lessonId !== lessonId));
      setBookmarked(false);
    } else {
      const entry: BookmarkEntry = {
        lessonId,
        lessonTitle: lesson.title,
        languageName: lesson.module.language.name,
        languageSlug: slug,
        moduleTitle: lesson.module.title,
        savedAt: new Date().toISOString(),
      };
      saveBookmarks([entry, ...bms]);
      setBookmarked(true);
    }
  }, [lesson, lessonId, slug, bookmarked]);

  // ── Time tracking ────────────────────────────────────────────────────
  const timeRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    timeRef.current = 0;
    intervalRef.current = setInterval(() => {
      timeRef.current += 30;
      api.trackTime(lessonId, 30).catch(() => {});
    }, 30000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeRef.current > 0) {
        const remaining = timeRef.current % 30;
        if (remaining > 0) api.trackTime(lessonId, remaining).catch(() => {});
      }
    };
  }, [lessonId]);

  const handleComplete = async () => {
    setCompleting(true);
    try {
      const res = await api.completeLesson(lessonId);
      setLesson((prev: any) => ({
        ...prev,
        completed: res.toggled === "completed",
      }));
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
              <button
                onClick={toggleBookmark}
                className={`rounded-lg p-2 transition-colors ${bookmarked ? "text-amber-400 bg-amber-400/10 hover:bg-amber-400/20" : "text-surface-400 hover:bg-surface-700 hover:text-surface-200"}`}
                title={bookmarked ? "Remove bookmark" : "Bookmark this lesson"}
              >
                {bookmarked ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
              </button>
              <button
                onClick={handleComplete}
                className={lesson.completed ? "btn-secondary flex items-center gap-2" : "btn-primary"}
                disabled={completing}
              >
                {completing ? "Saving..." : lesson.completed ? (
                  <><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Completed — Undo</>
                ) : "Mark Complete"}
              </button>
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
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ node, className, children, ...props }: any) {
                    const isBlock = className?.startsWith("language-");
                    const codeText = String(children).replace(/\n$/, "");
                    if (isBlock) {
                      return (
                        <div className="relative group">
                          <CopyButton code={codeText} />
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </div>
                      );
                    }
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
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
