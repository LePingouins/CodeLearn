"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import CodeEditor from "@/components/practice/CodeEditor";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Play,
  Send,
  RotateCcw,
} from "lucide-react";

interface Props {
  exercise: any;
  index: number;
  languageSlug: string;
}

export default function ExerciseCard({ exercise, index, languageSlug }: Props) {
  const [answer, setAnswer] = useState("");
  const [code, setCode] = useState(exercise.starterCode || "");
  const [result, setResult] = useState<{
    correct?: boolean;
    output?: string;
    error?: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [running, setRunning] = useState(false);

  const alreadySolved = exercise.submissions?.some(
    (s: any) => s.correct
  );

  const handleSubmitAnswer = async () => {
    setSubmitting(true);
    setResult(null);
    try {
      const res = await api.submitExercise(exercise.id, answer);
      setResult({ correct: res.correct, output: res.output });
    } catch (err: any) {
      setResult({ correct: false, output: err.message });
    }
    setSubmitting(false);
  };

  const handleRunCode = async () => {
    setRunning(true);
    setResult(null);
    try {
      const res = await api.executeCode(
        code,
        exercise.language || languageSlug,
        exercise.id
      );
      setResult({
        correct: res.correct,
        output: res.output,
        error: res.error,
      });
    } catch (err: any) {
      setResult({ correct: false, error: err.message });
    }
    setRunning(false);
  };

  const handleReset = () => {
    setCode(exercise.starterCode || "");
    setAnswer("");
    setResult(null);
  };

  const typeLabel: Record<string, string> = {
    quiz: "Multiple Choice",
    code: "Coding Exercise",
    "fill-blank": "Fill in the Blank",
    "output-predict": "Predict the Output",
  };

  const typeColor: Record<string, string> = {
    quiz: "bg-blue-500/10 text-blue-400",
    code: "bg-emerald-500/10 text-emerald-400",
    "fill-blank": "bg-amber-500/10 text-amber-400",
    "output-predict": "bg-purple-500/10 text-purple-400",
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-800 text-xs font-semibold text-surface-300">
            {index}
          </span>
          <span className={`badge ${typeColor[exercise.type] || ""}`}>
            {typeLabel[exercise.type] || exercise.type}
          </span>
          {alreadySolved && (
            <span className="badge bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="h-3 w-3 mr-1" /> Solved
            </span>
          )}
        </div>
        <button onClick={handleReset} className="btn-ghost text-xs">
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Prompt */}
      <div className="text-sm text-surface-200 mb-4 whitespace-pre-wrap">
        {exercise.prompt}
      </div>

      {/* Quiz */}
      {exercise.type === "quiz" && exercise.options && (
        <div className="space-y-2 mb-4">
          {(JSON.parse(exercise.options) as string[]).map((opt) => (
            <label
              key={opt}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                answer === opt
                  ? "border-brand-500 bg-brand-500/10"
                  : "border-surface-700 bg-surface-800 hover:border-surface-600"
              }`}
            >
              <input
                type="radio"
                name={`exercise-${exercise.id}`}
                value={opt}
                checked={answer === opt}
                onChange={() => setAnswer(opt)}
                className="sr-only"
              />
              <div
                className={`h-4 w-4 rounded-full border-2 flex-shrink-0 ${
                  answer === opt
                    ? "border-brand-500 bg-brand-500"
                    : "border-surface-500"
                }`}
              >
                {answer === opt && (
                  <div className="h-full w-full rounded-full bg-white scale-50" />
                )}
              </div>
              <span className="text-sm text-surface-200">{opt}</span>
            </label>
          ))}
          <button
            onClick={handleSubmitAnswer}
            className="btn-primary mt-2"
            disabled={!answer || submitting}
          >
            <Send className="h-4 w-4" />
            {submitting ? "Checking..." : "Submit Answer"}
          </button>
        </div>
      )}

      {/* Fill in the blank / Output prediction */}
      {(exercise.type === "fill-blank" ||
        exercise.type === "output-predict") && (
        <div className="mb-4">
          <input
            type="text"
            className="input max-w-md font-mono"
            placeholder={
              exercise.type === "fill-blank"
                ? "Type your answer..."
                : "Predict the output..."
            }
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmitAnswer()}
          />
          <button
            onClick={handleSubmitAnswer}
            className="btn-primary mt-3"
            disabled={!answer || submitting}
          >
            <Send className="h-4 w-4" />
            {submitting ? "Checking..." : "Submit Answer"}
          </button>
        </div>
      )}

      {/* Code exercise */}
      {exercise.type === "code" && (
        <div className="mb-4">
          <CodeEditor
            value={code}
            onChange={setCode}
            language={exercise.language || languageSlug}
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleRunCode}
              className="btn-primary"
              disabled={running || !code.trim()}
            >
              <Play className="h-4 w-4" />
              {running ? "Running..." : "Run & Check"}
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div
          className={`mt-4 rounded-lg border p-4 ${
            result.correct
              ? "border-emerald-500/30 bg-emerald-500/5"
              : result.correct === false
              ? "border-red-500/30 bg-red-500/5"
              : "border-surface-700 bg-surface-800"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            {result.correct ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <span className="font-semibold text-emerald-400">
                  Correct!
                </span>
              </>
            ) : result.correct === false ? (
              <>
                <XCircle className="h-5 w-5 text-red-400" />
                <span className="font-semibold text-red-400">Incorrect</span>
              </>
            ) : (
              <>
                <HelpCircle className="h-5 w-5 text-surface-400" />
                <span className="font-semibold text-surface-300">Output</span>
              </>
            )}
          </div>

          {result.output && (
            <pre className="text-sm text-surface-300 font-mono whitespace-pre-wrap bg-surface-900 rounded p-3 mt-2">
              {result.output}
            </pre>
          )}
          {result.error && (
            <pre className="text-sm text-red-400 font-mono whitespace-pre-wrap bg-surface-900 rounded p-3 mt-2">
              {result.error}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
