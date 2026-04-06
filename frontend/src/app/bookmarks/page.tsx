"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { getLanguageIcon, formatRelativeDate } from "@/lib/utils";
import { Bookmark, BookmarkX, ArrowRight, BookOpen } from "lucide-react";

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

function saveBookmarks(entries: BookmarkEntry[]) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(entries));
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setBookmarks(getBookmarks());
    setMounted(true);
  }, []);

  const removeBookmark = (lessonId: string) => {
    const updated = bookmarks.filter((b) => b.lessonId !== lessonId);
    saveBookmarks(updated);
    setBookmarks(updated);
  };

  const clearAll = () => {
    saveBookmarks([]);
    setBookmarks([]);
  };

  if (!mounted) return null;

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Bookmark className="h-6 w-6 text-amber-400" />
              Bookmarks
            </h1>
            <p className="text-surface-400 mt-1">
              {bookmarks.length} saved lesson{bookmarks.length !== 1 ? "s" : ""}
            </p>
          </div>
          {bookmarks.length > 0 && (
            <button
              onClick={clearAll}
              className="text-sm text-surface-500 hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <BookmarkX className="h-4 w-4" /> Clear all
            </button>
          )}
        </div>

        {bookmarks.length === 0 ? (
          <div className="card text-center py-20">
            <Bookmark className="h-12 w-12 text-surface-700 mx-auto mb-4" />
            <p className="text-surface-400 text-lg font-medium">No bookmarks yet</p>
            <p className="text-surface-500 text-sm mt-1">
              Click the bookmark icon on any lesson to save it here.
            </p>
            <Link href="/languages" className="btn-primary mt-6 inline-flex">
              Browse Lessons
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarks.map((bm) => (
              <div
                key={bm.lessonId}
                className="card-hover group flex flex-col gap-3"
              >
                {/* Top row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl flex-shrink-0">
                      {getLanguageIcon(bm.languageSlug)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-surface-500 uppercase tracking-wide">
                        {bm.languageName} &middot; {bm.moduleTitle}
                      </p>
                      <h3 className="text-sm font-semibold text-surface-200 group-hover:text-brand-400 transition-colors truncate mt-0.5">
                        {bm.lessonTitle}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => removeBookmark(bm.lessonId)}
                    className="flex-shrink-0 rounded-lg p-1.5 text-amber-400 hover:bg-surface-700 hover:text-red-400 transition-colors"
                    title="Remove bookmark"
                  >
                    <BookmarkX className="h-4 w-4" />
                  </button>
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-surface-600">
                    Saved {formatRelativeDate(bm.savedAt)}
                  </span>
                  <Link
                    href={`/languages/${bm.languageSlug}/lessons/${bm.lessonId}`}
                    className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Open lesson
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
