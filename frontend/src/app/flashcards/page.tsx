"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { Brain, Plus, Trash2, ChevronRight, RotateCcw } from "lucide-react";

export default function FlashcardsPage() {
  const [flashcards, setFlashcards] = useState<any[]>([]);
  const [dueCards, setDueCards] = useState<any[]>([]);
  const [languages, setLanguages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"list" | "review" | "create">("list");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [newCard, setNewCard] = useState({ languageId: "", front: "", back: "" });

  useEffect(() => {
    Promise.all([api.getFlashcards(), api.getDueFlashcards(), api.getLanguages()])
      .then(([all, due, langs]) => {
        setFlashcards(all);
        setDueCards(due);
        setLanguages(langs);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async () => {
    if (!newCard.languageId || !newCard.front || !newCard.back) return;
    try {
      const card = await api.createFlashcard(newCard.languageId, newCard.front, newCard.back);
      setFlashcards([card, ...flashcards]);
      setNewCard({ languageId: "", front: "", back: "" });
      setMode("list");
    } catch (err) { console.error(err); }
  };

  const handleReview = async (rating: number) => {
    const card = dueCards[currentIndex];
    try {
      await api.reviewFlashcard(card.id, rating);
      setShowAnswer(false);
      if (currentIndex < dueCards.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setMode("list");
        const due = await api.getDueFlashcards();
        setDueCards(due);
        setCurrentIndex(0);
      }
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteFlashcard(id);
      setFlashcards(flashcards.filter((f) => f.id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Flashcards</h1>
            <p className="text-surface-400 mt-1">Spaced repetition for lasting memory</p>
          </div>
          <div className="flex gap-3">
            {dueCards.length > 0 && mode !== "review" && (
              <button onClick={() => { setMode("review"); setCurrentIndex(0); setShowAnswer(false); }}
                className="btn-primary flex items-center gap-2">
                <RotateCcw className="h-4 w-4" /> Review ({dueCards.length} due)
              </button>
            )}
            <button onClick={() => setMode("create")} className="btn-secondary flex items-center gap-2">
              <Plus className="h-4 w-4" /> New Card
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          </div>
        ) : mode === "create" ? (
          <div className="card max-w-lg space-y-4">
            <h2 className="text-lg font-semibold text-white">Create Flashcard</h2>
            <select value={newCard.languageId} onChange={(e) => setNewCard({ ...newCard, languageId: e.target.value })}
              className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white">
              <option value="">Select Language</option>
              {languages.map((l: any) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
            <input placeholder="Front (question)" value={newCard.front}
              onChange={(e) => setNewCard({ ...newCard, front: e.target.value })}
              className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white" />
            <textarea placeholder="Back (answer)" value={newCard.back}
              onChange={(e) => setNewCard({ ...newCard, back: e.target.value })} rows={3}
              className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white" />
            <div className="flex gap-3">
              <button onClick={handleCreate} className="btn-primary">Create</button>
              <button onClick={() => setMode("list")} className="btn-secondary">Cancel</button>
            </div>
          </div>
        ) : mode === "review" && dueCards.length > 0 ? (
          <div className="max-w-lg mx-auto">
            <p className="text-surface-400 text-sm mb-4 text-center">
              Card {currentIndex + 1} of {dueCards.length}
            </p>
            <div className="card text-center min-h-[250px] flex flex-col items-center justify-center cursor-pointer"
              onClick={() => setShowAnswer(true)}>
              <p className="text-lg font-medium text-white">{dueCards[currentIndex].front}</p>
              {showAnswer ? (
                <div className="mt-6 pt-6 border-t border-surface-700 w-full">
                  <p className="text-brand-400 text-lg">{dueCards[currentIndex].back}</p>
                  <div className="flex gap-2 mt-6 justify-center">
                    {[1, 2, 3, 4, 5].map((r) => (
                      <button key={r} onClick={(e) => { e.stopPropagation(); handleReview(r); }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          r <= 2 ? "bg-red-500/20 text-red-400 hover:bg-red-500/30" :
                          r === 3 ? "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30" :
                          "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                        }`}>
                        {r === 1 ? "Forgot" : r === 2 ? "Hard" : r === 3 ? "OK" : r === 4 ? "Good" : "Perfect"}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-surface-500 text-sm mt-4">Click to reveal answer</p>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {flashcards.length === 0 ? (
              <div className="card text-center py-12">
                <Brain className="h-12 w-12 text-surface-600 mx-auto mb-4" />
                <p className="text-surface-400">No flashcards yet. Create your first one!</p>
              </div>
            ) : (
              flashcards.map((card) => (
                <div key={card.id} className="card flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{card.front}</p>
                    <p className="text-surface-400 text-sm truncate">{card.back}</p>
                    {card.language && (
                      <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
                        style={{ backgroundColor: card.language.color + "20", color: card.language.color }}>
                        {card.language.name}
                      </span>
                    )}
                  </div>
                  <button onClick={() => handleDelete(card.id)} className="p-2 text-surface-500 hover:text-red-400">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
