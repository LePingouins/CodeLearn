"use client";

import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="h-64 rounded-lg bg-surface-800 border border-surface-700 flex items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-surface-600 border-t-brand-500" />
    </div>
  ),
});

const languageMap: Record<string, string> = {
  javascript: "javascript",
  python: "python",
  java: "java",
  cpp: "cpp",
  csharp: "csharp",
  html: "html",
  css: "css",
};

interface Props {
  value: string;
  onChange: (value: string) => void;
  language: string;
  height?: string;
}

export default function CodeEditor({
  value,
  onChange,
  language,
  height = "280px",
}: Props) {
  return (
    <div className="rounded-lg overflow-hidden border border-surface-700">
      <div className="flex items-center justify-between px-4 py-2 bg-surface-800 border-b border-surface-700">
        <span className="text-xs font-medium text-surface-400 uppercase tracking-wider">
          {language}
        </span>
        <span className="text-xs text-surface-500">
          {value.split("\n").length} lines
        </span>
      </div>
      <MonacoEditor
        height={height}
        language={languageMap[language] || language}
        value={value}
        onChange={(v) => onChange(v || "")}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          lineNumbers: "on",
          roundedSelection: true,
          scrollBeyondLastLine: false,
          padding: { top: 12, bottom: 12 },
          automaticLayout: true,
          tabSize: 2,
          wordWrap: "on",
          suggest: {
            showKeywords: true,
          },
        }}
      />
    </div>
  );
}
