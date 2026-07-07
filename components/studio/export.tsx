"use client";

import React, { useState } from "react";
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  Code,
  FileCode,
  FileImage,
  Sparkles
} from "lucide-react";
import { cn } from "../../lib/utils";

interface ExportProps {
  isOpen: boolean;
  onClose: () => void;
  cssCode: string;
  tailwindCode: string;
  svgCode: string;
  jsonCode: string;
  onDownloadImage: (format: "png" | "jpg") => void;
}

export default function Export({
  isOpen,
  onClose,
  cssCode,
  tailwindCode,
  svgCode,
  jsonCode,
  onDownloadImage,
}: ExportProps) {
  const [activeTab, setActiveTab] = useState<"css" | "tailwind" | "svg" | "json">("css");
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const tabs = [
    { id: "css" as const, label: "CSS", icon: Code, code: cssCode },
    { id: "tailwind" as const, label: "Tailwind v4", icon: Sparkles, code: tailwindCode },
    { id: "svg" as const, label: "SVG Code", icon: FileCode, code: svgCode },
    { id: "json" as const, label: "Studio JSON", icon: FileCode, code: jsonCode },
  ];

  const currentCode = tabs.find((t) => t.id === activeTab)?.code || "";

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Backdrop */}
      <div 
        className="absolute inset-0 bg-[#030303]/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#09090b] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800/80 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">Export Assets</h2>
            <p className="text-[11px] text-zinc-500 font-medium">Download high resolution images or copy source codes.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Export Images Panel */}
        <div className="px-6 py-4 bg-zinc-950/40 border-b border-zinc-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-zinc-350">
            <FileImage className="w-4 h-4 text-brand-purple" />
            <span className="text-xs font-semibold text-zinc-300">High-Res Render (PNG/JPG)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onDownloadImage("png")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white text-[11px] font-semibold transition-all duration-150"
            >
              <Download className="w-3.5 h-3.5" />
              Download PNG
            </button>
            <button
              onClick={() => onDownloadImage("jpg")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white text-[11px] font-semibold transition-all duration-150"
            >
              <Download className="w-3.5 h-3.5" />
              Download JPG
            </button>
          </div>
        </div>

        {/* Tabs Select */}
        <div className="flex border-b border-zinc-800/40 bg-zinc-950/20 px-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setCopied(false);
                }}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-3.5 text-[11px] font-semibold border-b-2 transition-all duration-150 relative",
                  isActive
                    ? "border-brand-indigo text-white font-bold"
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Code Preview Area */}
        <div className="flex-1 min-h-0 flex flex-col p-6 bg-zinc-950/60 relative">
          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className={cn(
              "absolute right-10 top-10 flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-semibold border transition-all duration-150 shadow-lg",
              copied
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white"
            )}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : "Copy Code"}
          </button>

          {/* Rendered Code */}
          <div className="flex-1 overflow-auto rounded-xl border border-zinc-800/80 bg-[#030303] p-5 font-mono text-[11px] text-zinc-300 leading-relaxed max-h-[260px] select-all scrollbar-thin">
            <pre className="whitespace-pre-wrap break-all">{currentCode}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
