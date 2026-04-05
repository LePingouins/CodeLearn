"use client";

import { useState, useMemo } from "react";
import { Eye, Code, Columns, Maximize2, Minimize2 } from "lucide-react";

interface HtmlPreviewProps {
  initialHtml?: string;
  initialCss?: string;
}

export default function HtmlLivePreview({ initialHtml, initialCss }: HtmlPreviewProps) {
  const [html, setHtml] = useState(
    initialHtml ||
      '<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      font-family: Arial, sans-serif;\n      padding: 20px;\n      background: #ffffff;\n      color: #1a1a2e;\n    }\n    h1 { color: #6366f1; }\n  </style>\n</head>\n<body>\n  <h1>Hello World!</h1>\n  <p>Edit this code and see the preview update in real time.</p>\n</body>\n</html>'
  );
  const [css, setCss] = useState(initialCss || "");
  const [view, setView] = useState<"split" | "code" | "preview">("split");
  const [fullscreen, setFullscreen] = useState(false);

  const srcdoc = useMemo(() => {
    let content = html;
    if (css && !html.includes("<style>")) {
      content = html.replace("</head>", `<style>${css}</style></head>`);
    }
    return content;
  }, [html, css]);

  const containerClass = fullscreen
    ? "fixed inset-0 z-50 bg-surface-900 flex flex-col"
    : "flex flex-col rounded-xl border border-surface-700 overflow-hidden bg-surface-900";

  return (
    <div className={containerClass} style={fullscreen ? {} : { height: "500px" }}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-surface-700 bg-surface-850">
        <div className="flex items-center gap-1">
          <span className="text-sm font-medium text-surface-300 mr-3">Live Preview</span>
          <button
            onClick={() => setView("code")}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              view === "code"
                ? "bg-brand-600/20 text-brand-400"
                : "text-surface-400 hover:text-surface-200"
            }`}
          >
            <Code className="h-3.5 w-3.5 inline mr-1" />
            Code
          </button>
          <button
            onClick={() => setView("split")}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              view === "split"
                ? "bg-brand-600/20 text-brand-400"
                : "text-surface-400 hover:text-surface-200"
            }`}
          >
            <Columns className="h-3.5 w-3.5 inline mr-1" />
            Split
          </button>
          <button
            onClick={() => setView("preview")}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              view === "preview"
                ? "bg-brand-600/20 text-brand-400"
                : "text-surface-400 hover:text-surface-200"
            }`}
          >
            <Eye className="h-3.5 w-3.5 inline mr-1" />
            Preview
          </button>
        </div>
        <button
          onClick={() => setFullscreen(!fullscreen)}
          className="p-1.5 rounded text-surface-400 hover:text-surface-200 hover:bg-surface-700 transition-colors"
        >
          {fullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex min-h-0">
        {/* Code Editor */}
        {(view === "code" || view === "split") && (
          <div
            className={`flex flex-col ${
              view === "split" ? "w-1/2 border-r border-surface-700" : "w-full"
            }`}
          >
            <div className="px-3 py-1.5 border-b border-surface-800 bg-surface-850">
              <span className="text-xs text-surface-500">HTML</span>
            </div>
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="flex-1 bg-surface-950 text-surface-200 font-mono text-sm p-4 resize-none focus:outline-none leading-relaxed"
              spellCheck={false}
            />
          </div>
        )}

        {/* Preview */}
        {(view === "preview" || view === "split") && (
          <div
            className={`flex flex-col ${
              view === "split" ? "w-1/2" : "w-full"
            }`}
          >
            <div className="px-3 py-1.5 border-b border-surface-800 bg-surface-850">
              <span className="text-xs text-surface-500">Preview</span>
            </div>
            <div className="flex-1 bg-white">
              <iframe
                title="HTML Preview"
                srcDoc={srcdoc}
                sandbox="allow-scripts"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
