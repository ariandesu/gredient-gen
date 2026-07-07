"use client";

import React, { useState } from "react";
import { 
  Sliders, 
  Sparkles, 
  Box, 
  Tv, 
  Wind, 
  CloudLightning, 
  Layers, 
  Heart, 
  Github,
  Flame,
  Moon,
  Palette,
  Atom,
  Crown
} from "lucide-react";
import { ToolType, Preset } from "../../types";
import { PRESETS } from "../../lib/presets";
import { cn } from "../../lib/utils";

// Create cn helper if lib/utils.ts doesn't exist yet, but we will write it.
// Let's implement sidebar navigation and presets selector

interface SidebarProps {
  activeTool: ToolType;
  setActiveTool: (tool: ToolType) => void;
  onApplyPreset: (preset: Preset) => void;
}

export default function Sidebar({
  activeTool,
  setActiveTool,
  onApplyPreset,
}: SidebarProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const tools = [
    { id: "gradient" as ToolType, label: "Gradient Studio", icon: Sliders, desc: "Linear, Radial & Conic gradients" },
    { id: "mesh" as ToolType, label: "Mesh Gradient", icon: Sparkles, desc: "WWDC style draggable fluid blobs" },
    { id: "noise" as ToolType, label: "Noise & Grain", icon: Tv, desc: "Retro textured grain overlays" },
    { id: "glass" as ToolType, label: "Glassmorphism", icon: Box, desc: "Frosted glass container generator" },
    { id: "aurora" as ToolType, label: "Aurora Waves", icon: Wind, desc: "Animated moving colorful waves" },
    { id: "blob" as ToolType, label: "SVG Blob Maker", icon: CloudLightning, desc: "Smooth organic animated SVGs" },
  ];

  const categories = [
    { id: "all", label: "All Presets", icon: Palette },
    { id: "sunset", label: "Sunset", icon: Flame },
    { id: "cyberpunk", label: "Cyberpunk", icon: Atom },
    { id: "neon", label: "Neon", icon: Crown },
    { id: "luxury", label: "Luxury", icon: Moon },
    { id: "pastel", label: "Pastel", icon: Layers },
  ];

  const filteredPresets = selectedCategory === "all"
    ? PRESETS
    : PRESETS.filter(p => p.category === selectedCategory);

  return (
    <aside className="w-80 h-screen border-r border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-xl flex flex-col z-20 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-zinc-800/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-pink flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-white/10">
            <span className="font-extrabold text-white text-lg tracking-tighter">G</span>
          </div>
          <div>
            <h1 className="font-bold text-white tracking-tight leading-none text-base">GradientForge</h1>
            <span className="text-[10px] font-medium text-zinc-500 tracking-wider uppercase">SaaS Studio v1.0</span>
          </div>
        </div>
      </div>

      {/* Main Tools Navigation */}
      <div className="p-4 flex flex-col gap-1 border-b border-zinc-800/40">
        <span className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Tools Suite</span>
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={cn(
                "group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 relative overflow-hidden",
                isActive 
                  ? "bg-zinc-800/50 text-white shadow-inner ring-1 ring-zinc-700/50" 
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/20"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-3 bottom-3 w-1 rounded-r-md bg-gradient-to-b from-brand-indigo to-brand-purple" />
              )}
              <Icon className={cn(
                "w-5 h-5 shrink-0 transition-transform group-hover:scale-105 duration-200", 
                isActive ? "text-brand-indigo" : "text-zinc-500 group-hover:text-zinc-400"
              )} />
              <div>
                <p className="text-xs font-semibold tracking-wide">{tool.label}</p>
                <p className="text-[9px] text-zinc-500 font-medium truncate max-w-[180px]">{tool.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Preset Library Section */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="p-4 pb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Preset Library</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
            {filteredPresets.length}
          </span>
        </div>

        {/* Categories Carousel / Tabs */}
        <div className="px-4 pb-3 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            const isCatActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap border transition-all duration-200",
                  isCatActive
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100 shadow"
                    : "bg-zinc-900 text-zinc-400 border-zinc-800/80 hover:border-zinc-700 hover:text-zinc-200"
                )}
              >
                <CatIcon className="w-3 h-3" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Presets List */}
        <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-2">
          {filteredPresets.length === 0 ? (
            <div className="py-8 text-center text-zinc-600 text-[11px] font-medium border border-dashed border-zinc-800/80 rounded-xl">
              No presets in this category
            </div>
          ) : (
            filteredPresets.map((preset) => {
              // Custom representation of the preset gradient for card thumbnail
              const gradientStops = preset.gradient.stops.map(s => `${s.color} ${s.position}%`).join(", ");
              const thumbnailStyle = `linear-gradient(${preset.gradient.angle}deg, ${gradientStops})`;

              return (
                <button
                  key={preset.name}
                  onClick={() => onApplyPreset(preset)}
                  className="group w-full flex items-center gap-3 p-2 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/30 border border-zinc-800/40 hover:border-zinc-700/60 transition-all duration-200 text-left"
                >
                  <div 
                    className="w-10 h-10 rounded-lg shrink-0 border border-white/5 shadow-inner" 
                    style={{ background: thumbnailStyle }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-zinc-200 group-hover:text-white truncate">
                      {preset.name}
                    </p>
                    <span className="inline-block text-[9px] px-1.5 py-0.25 rounded-md bg-zinc-800 text-zinc-500 font-mono capitalize">
                      {preset.category}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-zinc-800/60 bg-zinc-950/40 flex items-center justify-between text-[11px] text-zinc-500 font-medium">
        <div className="flex items-center gap-1">
          <Heart className="w-3.5 h-3.5 text-brand-pink fill-brand-pink/20 animate-pulse" />
          <span>Free & Open Source</span>
        </div>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noreferrer"
          className="text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1"
        >
          <Github className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </aside>
  );
}
