"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { getLanguageIcon, formatRelativeDate } from "@/lib/utils";
import {
  Plus,
  Trash2,
  Save,
  StickyNote,
  Search,
  FolderOpen,
  Check,
} from "lucide-react";

const RichEditor = dynamic(() => import("@/components/notes/RichEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-surface-700 border-t-brand-500" />
    </div>
  ),
});

export default function NotesPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [languages, setLanguages] = useState<any[]>([]);
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showNewNote, setShowNewNote] = useState(false);
  const [newLanguageId, setNewLanguageId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterLang, setFilterLang] = useState("");

  useEffect(() => {
    Promise.all([api.getNotes(), api.getLanguages()])
      .then(([n, l]) => {
        setNotes(n);
        setLanguages(l);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const selectNote = (note: any) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content || "");
    setShowNewNote(false);
    setSaved(false);
  };

  const handleContentChange = useCallback((html: string) => {
    setContent(html);
    setSaved(false);
  }, []);

  const handleSave = async () => {
    if (!selectedNote) return;
    setSaving(true);
    try {
      const updated = await api.updateNote(selectedNote.id, title, content);
      setNotes((prev) =>
        prev.map((n) => (n.id === updated.id ? { ...n, ...updated } : n))
      );
      setSelectedNote({ ...selectedNote, ...updated });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error(err);
    }
    setSaving(false);
  };

  const handleCreate = async () => {
    if (!newLanguageId) return;
    setSaving(true);
    try {
      const note = await api.createNote(
        newLanguageId,
        "Untitled Note",
        "<p>Start writing…</p>"
      );
      const refreshed = await api.getNotes();
      setNotes(refreshed);
      const newNote = refreshed.find((n: any) => n.id === note.id);
      if (newNote) selectNote(newNote);
      setShowNewNote(false);
    } catch (err) {
      console.error(err);
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (selectedNote?.id === id) {
        setSelectedNote(null);
        setTitle("");
        setContent("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      !searchQuery ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = !filterLang || n.language?.slug === filterLang;
    return matchesSearch && matchesLang;
  });

  const groupedNotes: Record<string, any[]> = {};
  for (const note of filteredNotes) {
    const key = note.language?.name || "General";
    if (!groupedNotes[key]) groupedNotes[key] = [];
    groupedNotes[key].push(note);
  }

  return (
    <AppShell>
      <div className="flex gap-6 h-[calc(100vh-8rem)]">
        {/* Sidebar */}
        <div className="w-80 flex-shrink-0 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold text-white">Notes</h1>
            <button
              onClick={() => setShowNewNote(!showNewNote)}
              className="btn-primary text-xs px-3 py-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              New
            </button>
          </div>

          {showNewNote && (
            <div className="card mb-3 space-y-3">
              <select
                className="input text-sm"
                value={newLanguageId}
                onChange={(e) => setNewLanguageId(e.target.value)}
              >
                <option value="">Select language</option>
                {languages.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
              <button
                onClick={handleCreate}
                className="btn-primary w-full text-xs"
                disabled={!newLanguageId || saving}
              >
                Create Note
              </button>
            </div>
          )}

          {/* Search & filter */}
          <div className="space-y-2 mb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-surface-500" />
              <input
                type="text"
                placeholder="Search notes..."
                className="input text-sm pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="input text-sm"
              value={filterLang}
              onChange={(e) => setFilterLang(e.target.value)}
            >
              <option value="">All languages</option>
              {languages.map((l) => (
                <option key={l.slug} value={l.slug}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4">
            {loading ? (
              <div className="flex justify-center py-10">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-surface-700 border-t-brand-500" />
              </div>
            ) : Object.keys(groupedNotes).length === 0 ? (
              <div className="text-center py-10">
                <StickyNote className="h-8 w-8 text-surface-600 mx-auto mb-2" />
                <p className="text-sm text-surface-500">No notes yet</p>
              </div>
            ) : (
              Object.entries(groupedNotes).map(([langName, langNotes]) => (
                <div key={langName}>
                  <div className="flex items-center gap-2 mb-1.5 px-2">
                    <FolderOpen className="h-3.5 w-3.5 text-surface-500" />
                    <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">
                      {langName}
                    </span>
                    <span className="text-xs text-surface-600">
                      ({langNotes.length})
                    </span>
                  </div>
                  {langNotes.map((note) => (
                    <div
                      key={note.id}
                      onClick={() => selectNote(note)}
                      className={`rounded-lg px-3 py-2.5 cursor-pointer transition-colors group mb-0.5 ${
                        selectedNote?.id === note.id
                          ? "bg-brand-600/10 border border-brand-500/30"
                          : "hover:bg-surface-800 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-surface-200 truncate">
                          {note.title}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(note.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 text-surface-500 hover:text-red-400 transition-all"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-xs text-surface-500">
                        {formatRelativeDate(note.updatedAt)}
                      </span>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          {selectedNote ? (
            <>
              <div className="flex items-center gap-3 mb-3">
                <input
                  type="text"
                  className="input text-lg font-semibold flex-1"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Note title"
                />
                <button
                  onClick={handleSave}
                  className={`btn-primary ${saved ? "bg-emerald-600 hover:bg-emerald-500" : ""}`}
                  disabled={saving}
                >
                  {saved ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  {saving ? "Saving..." : saved ? "Saved" : "Save"}
                </button>
              </div>
              <RichEditor
                key={selectedNote.id}
                initialContent={content}
                onChange={handleContentChange}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <StickyNote className="h-12 w-12 text-surface-600 mx-auto mb-3" />
                <p className="text-surface-400">
                  Select a note or create a new one
                </p>
                <p className="text-surface-500 text-sm mt-1">
                  Use the toolbar to format your notes with headings, colors, and more
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
