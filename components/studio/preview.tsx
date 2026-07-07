"use client";

import React, { useState } from "react";
import { 
  Monitor, 
  Square, 
  Smartphone, 
  Maximize2, 
  Minimize2,
  Grid3X3,
  EyeOff,
  Eye,
  RefreshCw,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import { cn } from "../../lib/utils";

interface PreviewProps {
  children: React.ReactNode;
  onRefresh?: () => void;
  isAnimated: boolean;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function Preview({
  children,
  onRefresh,
  isAnimated,
  isPlaying,
  setIsPlaying,
}: PreviewProps) {
  const [viewportSize, setViewportSize] = useState<"desktop" | "square" | "mobile" | "fluid">("fluid");
  const [showCheckerboard, setShowCheckerboard] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const viewports = [
    { id: "fluid" as const, label: "Responsive", icon: Monitor, style: { width: "100%", height: "100%" } },
    { id: "desktop" as const, label: "1920x1080", icon: Monitor, style: { width: "800px", height: "450px" } },
    { id: "square" as const, label: "1:1 Square", icon: Square, style: { width: "450px", height: "450px" } },
    { id: "mobile" as const, label: "9:16 Mobile", icon: Smartphone, style: { width: "320px", height: "568px" } },
  ];

  const handleZoomIn = () => setZoom(z => Math.min(150, z + 10));
  const handleZoomOut = () => setZoom(z => Math.max(50, z - 10));

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={cn(
      "flex-1 flex flex-col min-w-0 bg-[#0c0c0e] relative overflow-hidden transition-all duration-300",
      isFullscreen ? "fixed inset-0 z-50 bg-[#030303]" : "h-screen"
    )}>
      {/* Top Toolbar */}
      <div className="h-14 border-b border-zinc-800/60 bg-[#09090b]/80 backdrop-blur-md px-6 flex items-center justify-between shrink-0 select-none">
        {/* Aspect Ratio Selector */}
        <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800/80">
          {viewports.map((vp) => {
            const Icon = vp.icon;
            const isActive = viewportSize === vp.id;
            return (
              <button
                key={vp.id}
                onClick={() => setViewportSize(vp.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all duration-150",
                  isActive 
                    ? "bg-zinc-800 text-white shadow-inner" 
                    : "text-zinc-400 hover:text-zinc-200"
                )}
                title={vp.label}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{vp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Viewport controls */}
        <div className="flex items-center gap-2">
          {/* Zoom controls (Only when not fluid) */}
          {viewportSize !== "fluid" && (
            <div className="flex items-center gap-1 border-r border-zinc-800/60 pr-2">
              <button 
                onClick={handleZoomOut} 
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono text-zinc-400 w-10 text-center select-none">{zoom}%</span>
              <button 
                onClick={handleZoomIn} 
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Checkerboard toggle */}
          <button
            onClick={() => setShowCheckerboard(!showCheckerboard)}
            className={cn(
              "p-2 rounded-xl border transition-all duration-150",
              showCheckerboard 
                ? "bg-zinc-800/80 border-zinc-700 text-white" 
                : "bg-zinc-950 border-zinc-800/80 text-zinc-400 hover:text-zinc-200"
            )}
            title="Toggle Checkerboard (Transparency)"
          >
            {showCheckerboard ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>

          {/* Animation Play/Pause */}
          {isAnimated && (
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn(
                "px-3 py-1.5 rounded-xl border text-[10px] font-semibold transition-all duration-150 flex items-center gap-1.5",
                isPlaying 
                  ? "bg-indigo-500/10 border-indigo-500/25 text-indigo-400" 
                  : "bg-zinc-950 border-zinc-800/80 text-zinc-400 hover:text-zinc-200"
              )}
            >
              <span className={cn(
                "w-1.5 h-1.5 rounded-full bg-current",
                isPlaying && "animate-ping"
              )} />
              {isPlaying ? "Playing" : "Paused"}
            </button>
          )}

          {/* Re-seed button */}
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-2 rounded-xl bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 transition-all duration-150"
              title="Generate New Seed"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}

          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 transition-all duration-150"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Preview"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Preview Container */}
      <div className="flex-1 flex items-center justify-center p-6 relative overflow-auto select-none">
        {/* Background checkerboard layer (if enabled) */}
        {showCheckerboard && (
          <div className="absolute inset-0 bg-checkerboard opacity-40 pointer-events-none" />
        )}

        {/* Viewport Frame */}
        <div 
          className={cn(
            "relative transition-all duration-300 shadow-2xl rounded-2xl overflow-hidden border border-zinc-800/80 flex items-center justify-center bg-zinc-950/20",
            viewportSize === "fluid" ? "w-full h-full" : ""
          )}
          style={
            viewportSize !== "fluid"
              ? { transform: `scale(${zoom / 100})`, transformOrigin: "center" }
              : undefined
          }
        >
          {/* Active Canvas / Content */}
          <div 
            className="relative select-none overflow-hidden rounded-2xl"
            style={viewports.find(v => v.id === viewportSize)?.style}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
