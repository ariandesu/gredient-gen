"use client";

import React from "react";
import { Download, RotateCcw, Share2 } from "lucide-react";
import { ToolType } from "../../types";
import { cn } from "../../lib/utils";

interface ControlsProps {
  activeTool: ToolType;
  children: React.ReactNode;
  onExportClick: () => void;
  onReset: () => void;
}

export default function Controls({
  activeTool,
  children,
  onExportClick,
  onReset,
}: ControlsProps) {
  const toolTitles: Record<ToolType, string> = {
    gradient: "Gradient Designer",
    mesh: "Mesh Workbench",
    glass: "Glass Lab",
    noise: "Grain Texture Generator",
    aurora: "Aurora Animation Controller",
    blob: "Organic SVG Blobs",
  };

  return (
    <aside className="w-80 h-screen border-l border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-xl flex flex-col z-20 shrink-0 select-none">
      {/* Header */}
      <div className="p-6 border-b border-zinc-800/60 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-bold text-zinc-400 tracking-wider uppercase">Settings</h2>
          <h1 className="font-bold text-white tracking-tight text-sm truncate max-w-[180px]">
            {toolTitles[activeTool]}
          </h1>
        </div>
        <button
          onClick={onReset}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-450 hover:text-white transition-all duration-150"
          title="Reset Active Tool Settings"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Control sliders/inputs - Scrollable area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {children}
      </div>

      {/* Footer export button */}
      <div className="p-6 border-t border-zinc-800/60 bg-zinc-950/40 flex flex-col gap-2">
        <button
          onClick={onExportClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:opacity-95 text-white text-xs font-bold tracking-wide shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all duration-150"
        >
          <Download className="w-4 h-4" />
          Export Styles
        </button>
      </div>
    </aside>
  );
}
