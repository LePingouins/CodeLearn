"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { Clock, CheckCircle2, XCircle, ArrowRight } from "lucide-react";

export default function ExamDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [exam, setExam] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.getExam(id as string).then(setExam).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!started || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timer); handleSubmit(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started]);

  const handleStart = async () => {
    try {
      await api.startExam(id as string);
      setStarted(true);
      setTimeLeft(exam.timeLimit * 60);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const answerList = (exam.questions || []).map((q: any) => ({
        exerciseId: q.exercise.id,
        answer: answers[q.exercise.id] || "",
      }));
      const res = await api.submitExam(id as string, answerList);
      setResult(res);
      setStarted(false);
    } catch (err) { console.error(err); }
    setSubmitting(false);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  if (loading) return (
    <AppShell>
      <div className="flex justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
      </div>
    </AppShell>
  );

  if (!exam) return <AppShell><p className="text-surface-400">Exam not found.</p></AppShell>;

  if (result) return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="card text-center py-8">
          {result.passed ? (
            <CheckCircle2 className="h-16 w-16 text-emerald-400 mx-auto mb-4" />
          ) : (
            <XCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          )}
          <h2 className="text-2xl font-bold text-white mb-2">
            {result.passed ? "Congratulations! You Passed!" : "Not Quite — Try Again!"}
          </h2>
          <p className="text-3xl font-bold text-brand-400">{Math.round(result.score)}%</p>
          <p className="text-surface-400 mt-2">
            {result.earnedPoints} / {result.totalPoints} points
          </p>
          {result.passed && !exam.isPractice && (
            <p className="text-emerald-400 mt-4 text-sm">🎉 A certificate has been issued!</p>
          )}
        </div>
        {result.answers && (
          <div className="space-y-3">
            {result.answers.map((a: any, i: number) => (
              <div key={i} className={`card flex items-center gap-3 ${a.correct ? "border-emerald-500/30" : "border-red-500/30"}`}>
                {a.correct ? <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" /> : <XCircle className="h-5 w-5 text-red-400 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-surface-300">Q{i + 1}: Your answer: {a.answer || "(no answer)"}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => router.push("/exams")} className="btn-primary w-full">Back to Exams</button>
      </div>
    </AppShell>
  );

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-6">
        {!started ? (
          <div className="card text-center py-12">
            <h1 className="text-2xl font-bold text-white mb-2">{exam.title}</h1>
            {exam.description && <p className="text-surface-400 mb-4">{exam.description}</p>}
            <div className="flex justify-center gap-6 text-surface-400 text-sm mb-8">
              <span><Clock className="inline h-4 w-4 mr-1" />{exam.timeLimit} minutes</span>
              <span>{exam.questions?.length || 0} questions</span>
              <span>Pass: {exam.passThreshold}%</span>
            </div>
            {exam.isPractice && (
              <p className="text-yellow-400 text-sm mb-4">This is a practice exam — no certificate will be issued.</p>
            )}
            <button onClick={handleStart} className="btn-primary text-lg px-8 py-3">Start Exam</button>
          </div>
        ) : (
          <>
            <div className="sticky top-0 z-10 bg-surface-950 py-3 flex items-center justify-between">
              <h1 className="text-lg font-bold text-white">{exam.title}</h1>
              <div className={`flex items-center gap-2 text-lg font-mono font-bold ${timeLeft < 60 ? "text-red-400" : "text-brand-400"}`}>
                <Clock className="h-5 w-5" /> {formatTime(timeLeft)}
              </div>
            </div>
            <div className="space-y-6">
              {(exam.questions || []).map((q: any, i: number) => (
                <div key={q.id} className="card">
                  <p className="text-sm text-surface-500 mb-2">Question {i + 1} ({q.points} pt{q.points > 1 ? "s" : ""})</p>
                  <p className="text-white font-medium mb-4 whitespace-pre-wrap">{q.exercise.prompt}</p>
                  {q.exercise.type === "quiz" && q.exercise.options ? (
                    <div className="space-y-2">
                      {(JSON.parse(q.exercise.options) as string[]).map((opt: string) => (
                        <label key={opt} className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                          answers[q.exercise.id] === opt ? "border-brand-500 bg-brand-500/10" : "border-surface-700 hover:border-surface-600"
                        }`}>
                          <input type="radio" name={`q-${q.exercise.id}`} value={opt}
                            checked={answers[q.exercise.id] === opt}
                            onChange={() => setAnswers({ ...answers, [q.exercise.id]: opt })}
                            className="hidden" />
                          <span className="text-surface-300">{opt}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input type="text" placeholder="Your answer..."
                      value={answers[q.exercise.id] || ""}
                      onChange={(e) => setAnswers({ ...answers, [q.exercise.id]: e.target.value })}
                      className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white" />
                  )}
                </div>
              ))}
            </div>
            <button onClick={handleSubmit} disabled={submitting}
              className="btn-primary w-full text-lg py-3 mt-4">
              {submitting ? "Submitting..." : "Submit Exam"}
            </button>
          </>
        )}
      </div>
    </AppShell>
  );
}
