"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
  Palette,
  Type,
  Undo2,
  Redo2,
  Quote,
  Code,
} from "lucide-react";

const COLORS = [
  { value: "#ffffff", label: "White" },
  { value: "#94a3b8", label: "Gray" },
  { value: "#f87171", label: "Red" },
  { value: "#fb923c", label: "Orange" },
  { value: "#facc15", label: "Yellow" },
  { value: "#4ade80", label: "Green" },
  { value: "#22d3ee", label: "Cyan" },
  { value: "#818cf8", label: "Indigo" },
  { value: "#c084fc", label: "Purple" },
  { value: "#f472b6", label: "Pink" },
];

const HIGHLIGHT_COLORS = [
  { value: "transparent", label: "None" },
  { value: "#7c3aed44", label: "Purple" },
  { value: "#dc262644", label: "Red" },
  { value: "#ea580c44", label: "Orange" },
  { value: "#ca8a0444", label: "Yellow" },
  { value: "#16a34a44", label: "Green" },
  { value: "#0891b244", label: "Teal" },
  { value: "#2563eb44", label: "Blue" },
];

interface RichEditorProps {
  initialContent: string;
  onChange: (html: string) => void;
}

export default function RichEditor({ initialContent, onChange }: RichEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHighlightPicker, setShowHighlightPicker] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (editorRef.current && !initialized.current) {
      editorRef.current.innerHTML = initialContent || "<p><br></p>";
      initialized.current = true;
    }
  }, [initialContent]);

  const exec = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    onChange(editorRef.current?.innerHTML || "");
  }, [onChange]);

  const handleInput = useCallback(() => {
    onChange(editorRef.current?.innerHTML || "");
  }, [onChange]);

  const ToolBtn = ({
    onClick,
    active,
    title,
    children,
  }: {
    onClick: () => void;
    active?: boolean;
    title: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      title={title}
      className={`p-1.5 rounded transition-colors ${
        active
          ? "bg-brand-600/20 text-brand-400"
          : "text-surface-400 hover:bg-surface-700 hover:text-surface-200"
      }`}
    >
      {children}
    </button>
  );

  const Divider = () => <div className="w-px h-6 bg-surface-700 mx-1" />;

  return (
    <div className="flex flex-col flex-1 rounded-lg border border-surface-700 bg-surface-800 overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-0.5 px-3 py-2 border-b border-surface-700 bg-surface-850">
        <ToolBtn onClick={() => exec("undo")} title="Undo">
          <Undo2 className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("redo")} title="Redo">
          <Redo2 className="h-4 w-4" />
        </ToolBtn>

        <Divider />

        <ToolBtn onClick={() => exec("formatBlock", "<h1>")} title="Heading 1">
          <Heading1 className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("formatBlock", "<h2>")} title="Heading 2">
          <Heading2 className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("formatBlock", "<h3>")} title="Heading 3">
          <Heading3 className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("formatBlock", "<p>")} title="Paragraph">
          <Type className="h-4 w-4" />
        </ToolBtn>

        <Divider />

        <ToolBtn onClick={() => exec("bold")} title="Bold">
          <Bold className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("italic")} title="Italic">
          <Italic className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("underline")} title="Underline">
          <Underline className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("strikeThrough")} title="Strikethrough">
          <Strikethrough className="h-4 w-4" />
        </ToolBtn>

        <Divider />

        {/* Text color picker */}
        <div className="relative">
          <ToolBtn
            onClick={() => {
              setShowColorPicker(!showColorPicker);
              setShowHighlightPicker(false);
            }}
            title="Text Color"
          >
            <Palette className="h-4 w-4" />
          </ToolBtn>
          {showColorPicker && (
            <div className="absolute top-full left-0 mt-1 z-50 p-2 rounded-lg border border-surface-700 bg-surface-800 shadow-xl w-48">
              <p className="text-[10px] uppercase tracking-wider text-surface-500 mb-1.5 px-0.5">Text Color</p>
              <div className="grid grid-cols-5 gap-1.5">
                {COLORS.map((c) => (
                  <button
                    key={c.value}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      exec("foreColor", c.value);
                      setShowColorPicker(false);
                    }}
                    title={c.label}
                    className="w-8 h-8 rounded-md border-2 border-surface-600 hover:border-surface-400 hover:scale-110 transition-all"
                    style={{ backgroundColor: c.value }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Highlight picker */}
        <div className="relative">
          <ToolBtn
            onClick={() => {
              setShowHighlightPicker(!showHighlightPicker);
              setShowColorPicker(false);
            }}
            title="Highlight"
          >
            <Highlighter className="h-4 w-4" />
          </ToolBtn>
          {showHighlightPicker && (
            <div className="absolute top-full left-0 mt-1 z-50 p-2 rounded-lg border border-surface-700 bg-surface-800 shadow-xl w-40">
              <p className="text-[10px] uppercase tracking-wider text-surface-500 mb-1.5 px-0.5">Highlight</p>
              <div className="grid grid-cols-4 gap-1.5">
                {HIGHLIGHT_COLORS.map((c) => (
                  <button
                    key={c.value}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      exec("hiliteColor", c.value);
                      setShowHighlightPicker(false);
                    }}
                    title={c.label}
                    className="w-8 h-8 rounded-md border-2 border-surface-600 hover:border-surface-400 hover:scale-110 transition-all flex items-center justify-center"
                    style={{ backgroundColor: c.value === "transparent" ? "transparent" : c.value }}
                  >
                    {c.value === "transparent" && (
                      <span className="text-sm text-surface-400">✕</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <Divider />

        <ToolBtn onClick={() => exec("insertUnorderedList")} title="Bullet List">
          <List className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("insertOrderedList")} title="Numbered List">
          <ListOrdered className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("formatBlock", "<blockquote>")} title="Quote">
          <Quote className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("formatBlock", "<pre>")} title="Code Block">
          <Code className="h-4 w-4" />
        </ToolBtn>

        <Divider />

        <ToolBtn onClick={() => exec("justifyLeft")} title="Align Left">
          <AlignLeft className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("justifyCenter")} title="Align Center">
          <AlignCenter className="h-4 w-4" />
        </ToolBtn>
        <ToolBtn onClick={() => exec("justifyRight")} title="Align Right">
          <AlignRight className="h-4 w-4" />
        </ToolBtn>

        <Divider />

        <ToolBtn onClick={() => exec("insertHorizontalRule")} title="Horizontal Rule">
          <Minus className="h-4 w-4" />
        </ToolBtn>
      </div>

      {/* Editable Area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        dir="ltr"
        onInput={handleInput}
        onClick={() => {
          setShowColorPicker(false);
          setShowHighlightPicker(false);
        }}
        className="flex-1 overflow-y-auto px-5 py-4 text-surface-200 leading-relaxed focus:outline-none min-h-[200px] prose-editor text-left"
        style={{ direction: "ltr", textAlign: "left" }}
      />
    </div>
  );
}
