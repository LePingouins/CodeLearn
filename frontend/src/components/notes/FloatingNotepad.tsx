"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, ChangeEvent } from "react";
import {
  StickyNote,
  X,
  Minus,
  Maximize2,
  Plus,
  Save,
  Check,
  GripVertical,
  PanelRight,
  PanelLeft,
  ChevronDown,
  Bold,
  Italic,
  List,
  Code,
} from "lucide-react";
import { api } from "@/lib/api";

interface Position {
  x: number;
  y: number;
}

const DEFAULT_WIDTH = 380;
const DEFAULT_HEIGHT = 520;

export default function FloatingNotepad() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDocked, setIsDocked] = useState(false);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [positionReady, setPositionReady] = useState(false);

  const [notes, setNotes] = useState<any[]>([]);
  const [languages, setLanguages] = useState<any[]>([]);
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showNoteList, setShowNoteList] = useState(false);
  const [showNewNote, setShowNewNote] = useState(false);
  const [newLanguageId, setNewLanguageId] = useState("");
  const [loading, setLoading] = useState(false);

  const editorRef = useRef<HTMLDivElement>(null);
  const editorInitialized = useRef(false);
  const dragState = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startPosX: 0,
    startPosY: 0,
  });
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Refs to hold latest values for stale-closure-safe auto-save
  const titleRef = useRef(title);
  const selectedNoteRef = useRef(selectedNote);
  useEffect(() => { titleRef.current = title; }, [title]);
  useEffect(() => { selectedNoteRef.current = selectedNote; }, [selectedNote]);

  // Set default position after mount (SSR-safe)
  useEffect(() => {
    setPosition({ x: window.innerWidth - DEFAULT_WIDTH - 24, y: 80 });
    setPositionReady(true);
  }, []);

  // Load notes when first opened
  useEffect(() => {
    if (!isOpen || notes.length > 0) return;
    setLoading(true);
    Promise.all([api.getNotes(), api.getLanguages()])
      .then(([n, l]) => {
        setNotes(n);
        setLanguages(l);
        if (n.length > 0) selectNote(n[0]);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync editor DOM when selected note changes
  useEffect(() => {
    if (editorRef.current && selectedNote) {
      editorRef.current.innerHTML = selectedNote.content || "<p><br></p>";
      editorInitialized.current = true;
    }
  }, [selectedNote?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectNote = (note: any) => {
    setSelectedNote(note);
    setTitle(note.title);
    setShowNoteList(false);
    setSaved(false);
    editorInitialized.current = false;
  };

  const autoSave = useCallback(async (html: string) => {
    const note = selectedNoteRef.current;
    const noteTitle = titleRef.current;
    if (!note) return;
    setSaving(true);
    try {
      const updated = await api.updateNote(note.id, noteTitle, html);
      setNotes((prev: any[]) =>
        prev.map((n: any) => (n.id === updated.id ? { ...n, ...updated } : n))
      );
      setSelectedNote((prev: any) => ({ ...prev, ...updated }));
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }, []);

  const scheduleAutoSave = useCallback(() => {
    const html = editorRef.current?.innerHTML || "";
    setSaved(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => autoSave(html), 2000);
  }, [autoSave]);

  const handleSaveNow = () => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    autoSave(editorRef.current?.innerHTML || "");
  };

  const handleCreate = async () => {
    if (!newLanguageId) return;
    setSaving(true);
    try {
      const note = await api.createNote(
        newLanguageId,
        "Quick Note",
        "<p>Start writing…</p>"
      );
      const refreshed = await api.getNotes();
      setNotes(refreshed);
      const newNote = refreshed.find((n: any) => n.id === note.id);
      if (newNote) selectNote(newNote);
      setShowNewNote(false);
      setNewLanguageId("");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // ---- Rich-text toolbar commands ----
  const exec = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    editorRef.current?.focus();
    scheduleAutoSave();
  };

  // ---- Drag handling ----
  const onHeaderMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (isDocked || isMinimized) return;
    // Don't initiate drag on button clicks
    if ((e.target as HTMLElement).closest("button")) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startPosX: position.x,
      startPosY: position.y,
    };
    e.preventDefault();
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!dragState.current.active) return;
      const dx = e.clientX - dragState.current.startX;
      const dy = e.clientY - dragState.current.startY;
      setPosition({
        x: Math.max(0, Math.min(window.innerWidth - DEFAULT_WIDTH, dragState.current.startPosX + dx)),
        y: Math.max(0, Math.min(window.innerHeight - 60, dragState.current.startPosY + dy)),
      });
    };
    const onMouseUp = () => { dragState.current.active = false; };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  // Cleanup timer on unmount
  useEffect(() => () => { if (saveTimer.current) clearTimeout(saveTimer.current); }, []);

  // ---- FAB (closed state) ----
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-2xl hover:bg-brand-500 transition-all hover:scale-105 active:scale-95"
        title="Open Quick Notes"
        aria-label="Open Quick Notes"
      >
        <StickyNote className="h-6 w-6" />
      </button>
    );
  }

  if (!positionReady) return null;

  // Panel positioning style
  const panelStyle: CSSProperties = isDocked
    ? {
        position: "fixed",
        top: 0,
        right: 0,
        bottom: 0,
        width: `${DEFAULT_WIDTH}px`,
        zIndex: 50,
      }
    : {
        position: "fixed",
        top: position.y,
        left: position.x,
        width: `${DEFAULT_WIDTH}px`,
        maxHeight: `${DEFAULT_HEIGHT}px`,
        zIndex: 50,
      };

  return (
    <div
      style={panelStyle}
      className={`flex flex-col bg-surface-900 border border-surface-700 shadow-2xl
        ${isDocked ? "rounded-none border-t-0 border-r-0 border-b-0" : "rounded-xl"}
      `}
    >
      {/* ── Header ── */}
      <div
        onMouseDown={onHeaderMouseDown}
        className={`flex items-center gap-2 px-3 py-2.5 border-b border-surface-700 bg-surface-800
          ${isDocked ? "rounded-none" : "rounded-t-xl"}
          ${!isDocked && !isMinimized ? "cursor-grab active:cursor-grabbing" : "cursor-default"}
        `}
        style={{ userSelect: "none" }}
      >
        {!isDocked && (
          <GripVertical className="h-4 w-4 text-surface-600 flex-shrink-0 pointer-events-none" />
        )}
        <StickyNote className="h-4 w-4 text-brand-400 flex-shrink-0 pointer-events-none" />
        <span className="flex-1 truncate text-sm font-semibold text-surface-200 pointer-events-none">
          {selectedNote ? selectedNote.title : "Quick Notes"}
        </span>

        {/* Controls */}
        <div className="flex items-center gap-0.5" onMouseDown={(e: ReactMouseEvent<HTMLDivElement>) => e.stopPropagation()}>
          <button
            onClick={() => setIsDocked(!isDocked)}
            className="p-1.5 rounded text-surface-400 hover:text-surface-200 hover:bg-surface-700 transition-colors"
            title={isDocked ? "Undock (float)" : "Dock to right side"}
          >
            {isDocked ? (
              <PanelLeft className="h-3.5 w-3.5" />
            ) : (
              <PanelRight className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            onClick={() => setIsMinimized((v: boolean) => !v)}
            className="p-1.5 rounded text-surface-400 hover:text-surface-200 hover:bg-surface-700 transition-colors"
            title={isMinimized ? "Expand" : "Minimize"}
          >
            {isMinimized ? (
              <Maximize2 className="h-3.5 w-3.5" />
            ) : (
              <Minus className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded text-surface-400 hover:text-red-400 hover:bg-surface-700 transition-colors"
            title="Close (notes are saved)"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* ── Body (hidden when minimized) ── */}
      {!isMinimized && (
        <div className="flex flex-col flex-1 overflow-hidden min-h-0">

          {/* Note selector bar */}
          <div className="flex items-center gap-1 px-3 py-1.5 border-b border-surface-700/60 bg-surface-900">
            <button
              onClick={() => { setShowNoteList((v: boolean) => !v); setShowNewNote(false); }}
              className="flex flex-1 items-center gap-1.5 text-left truncate rounded px-1 py-1 text-xs text-surface-400 hover:text-surface-200 hover:bg-surface-800 transition-colors"
            >
              <span className="truncate">
                {selectedNote ? selectedNote.title : "Select a note…"}
              </span>
              <ChevronDown className={`h-3 w-3 flex-shrink-0 transition-transform ${showNoteList ? "rotate-180" : ""}`} />
            </button>
            <button
              onClick={() => { setShowNewNote((v: boolean) => !v); setShowNoteList(false); }}
              className="p-1.5 rounded text-surface-400 hover:text-brand-400 hover:bg-surface-800 transition-colors"
              title="New note"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Note list dropdown */}
          {showNoteList && (
            <div className="max-h-44 overflow-y-auto border-b border-surface-700/60 bg-surface-950">
              {loading ? (
                <p className="px-3 py-4 text-xs text-surface-500 text-center">Loading…</p>
              ) : notes.length === 0 ? (
                <p className="px-3 py-4 text-xs text-surface-500 text-center">No notes yet. Create one!</p>
              ) : (
                notes.map((note: any) => (
                  <button
                    key={note.id}
                    onClick={() => selectNote(note)}
                    className={`w-full text-left px-3 py-2.5 text-xs transition-colors border-b border-surface-800 last:border-0 ${
                      selectedNote?.id === note.id
                        ? "bg-brand-600/15 text-brand-300"
                        : "text-surface-300 hover:bg-surface-800"
                    }`}
                  >
                    <p className="font-medium truncate">{note.title}</p>
                    <p className="text-surface-500 truncate mt-0.5">{note.language?.name}</p>
                  </button>
                ))
              )}
            </div>
          )}

          {/* New note form */}
          {showNewNote && (
            <div className="flex items-center gap-2 px-3 py-2 border-b border-surface-700/60 bg-surface-800">
              <select
                value={newLanguageId}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => setNewLanguageId(e.target.value)}
                className="flex-1 text-xs bg-surface-900 border border-surface-700 text-surface-200 rounded px-2 py-1.5 focus:outline-none focus:border-brand-500"
              >
                <option value="">Choose language…</option>
                {languages.map((l: any) => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
              <button
                onClick={handleCreate}
                disabled={!newLanguageId || saving}
                className="text-xs px-3 py-1.5 rounded bg-brand-600 text-white disabled:opacity-40 hover:bg-brand-500 transition-colors whitespace-nowrap"
              >
                Create
              </button>
            </div>
          )}

          {/* Title input */}
          {selectedNote && (
            <input
              type="text"
              value={title}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setTitle(e.target.value);
                setSaved(false);
                if (saveTimer.current) clearTimeout(saveTimer.current);
                saveTimer.current = setTimeout(
                  () => autoSave(editorRef.current?.innerHTML || ""),
                  2000
                );
              }}
              className="px-3 py-2 text-sm font-semibold bg-transparent border-b border-surface-700/60 text-surface-100 placeholder-surface-600 outline-none focus:border-brand-500/50 transition-colors"
              placeholder="Note title…"
            />
          )}

          {/* Mini formatting toolbar */}
          {selectedNote && (
            <div className="flex items-center gap-0.5 px-2 py-1 border-b border-surface-700/60 bg-surface-800/60">
              <button
                type="button"
                onMouseDown={(e: ReactMouseEvent<HTMLButtonElement>) => { e.preventDefault(); exec("bold"); }}
                title="Bold"
                className="p-1.5 rounded text-surface-400 hover:bg-surface-700 hover:text-surface-200 transition-colors"
              >
                <Bold className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onMouseDown={(e: ReactMouseEvent<HTMLButtonElement>) => { e.preventDefault(); exec("italic"); }}
                title="Italic"
                className="p-1.5 rounded text-surface-400 hover:bg-surface-700 hover:text-surface-200 transition-colors"
              >
                <Italic className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onMouseDown={(e: ReactMouseEvent<HTMLButtonElement>) => { e.preventDefault(); exec("insertUnorderedList"); }}
                title="Bullet list"
                className="p-1.5 rounded text-surface-400 hover:bg-surface-700 hover:text-surface-200 transition-colors"
              >
                <List className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onMouseDown={(e: ReactMouseEvent<HTMLButtonElement>) => { e.preventDefault(); exec("formatBlock", "<pre>"); }}
                title="Code block"
                className="p-1.5 rounded text-surface-400 hover:bg-surface-700 hover:text-surface-200 transition-colors"
              >
                <Code className="h-3.5 w-3.5" />
              </button>
              <div className="flex-1" />
              <span className="text-[10px] text-surface-600 pr-1 select-none">
                {saving ? "Saving…" : saved ? "✓ Saved" : "auto-save 2s"}
              </span>
            </div>
          )}

          {/* Content editor */}
          {selectedNote ? (
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={scheduleAutoSave}
              className="prose-editor flex-1 overflow-y-auto px-3 py-3 text-sm text-surface-200 outline-none"
              style={{
                lineHeight: "1.65",
                minHeight: isDocked ? "calc(100vh - 220px)" : "180px",
                maxHeight: isDocked ? "none" : "260px",
              }}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center px-4">
              <p className="text-xs text-surface-500 text-center">
                Select a note or create a new one to start writing
              </p>
            </div>
          )}

          {/* Footer */}
          {selectedNote && (
            <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-surface-700/60 bg-surface-800">
              <span className="text-[11px] text-surface-500 truncate">
                {selectedNote.language?.name && (
                  <span className="text-surface-600">{selectedNote.language.name} · </span>
                )}
                {saving ? (
                  <span className="text-brand-400">Saving…</span>
                ) : saved ? (
                  <span className="text-green-400">Saved ✓</span>
                ) : (
                  "Unsaved changes"
                )}
              </span>
              <button
                onClick={handleSaveNow}
                disabled={saving}
                className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-brand-600/20 text-brand-400 hover:bg-brand-600/30 disabled:opacity-40 transition-colors whitespace-nowrap"
              >
                {saved ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Save className="h-3 w-3" />
                )}
                {saved ? "Saved" : "Save now"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
