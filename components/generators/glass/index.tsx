"use client";

import React from "react";
import { GlassSettings } from "../../../types";
import { getGlassCss } from "../../../lib/export-helpers";

interface GlassPreviewProps {
  settings: GlassSettings;
}

export default function GlassPreview({ settings }: GlassPreviewProps) {
  const glassStyle = getGlassCss(settings);

  // Parse style to actual object
  const lines = glassStyle.split("\n");
  const inlineStyles: React.CSSProperties = {};
  
  lines.forEach(line => {
    const parts = line.split(":");
    if (parts.length >= 2) {
      const key = parts[0].trim().replace(/-./g, x => x[1].toUpperCase());
      const val = parts.slice(1).join(":").replace(";", "").trim();
      (inlineStyles as any)[key] = val;
    }
  });

  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-gradient-to-tr from-brand-pink via-brand-purple to-brand-indigo p-12">
      {/* Underlying circular shapes to visualize the backdrop blur better */}
      <div className="absolute w-48 h-48 rounded-full bg-yellow-400 blur-2xl opacity-60 top-1/4 left-1/4 animate-pulse-slow pointer-events-none" />
      <div className="absolute w-56 h-56 rounded-full bg-cyan-400 blur-2xl opacity-50 bottom-1/4 right-1/4 animate-pulse-slow pointer-events-none" />

      {/* The Frosted Glass Card Mockup */}
      <div 
        style={inlineStyles}
        className="w-full max-w-sm h-52 p-6 flex flex-col justify-between select-none relative"
      >
        {/* Credit Card Mockup Layout */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400/80 font-bold">Premium Card</span>
            <span className="text-xs font-bold text-white mt-1">Glassmorphic Studio</span>
          </div>
          {/* NFC Chip */}
          <div className="w-9 h-7 rounded-md bg-yellow-500/20 border border-yellow-500/40 relative overflow-hidden flex items-center justify-center">
            <div className="grid grid-cols-3 gap-0.5 w-6 h-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-yellow-500/30 rounded-xs" />
              ))}
            </div>
          </div>
        </div>

        {/* Card Number */}
        <div className="font-mono text-base tracking-widest text-white/90 my-2 select-all">
          4532  8892  0124  9981
        </div>

        {/* Card Footer */}
        <div className="flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-wider text-zinc-400 font-semibold">Card Holder</span>
            <span className="text-[10px] font-bold text-white uppercase tracking-wide">Faisal Mahir</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[8px] uppercase tracking-wider text-zinc-400 font-semibold">Expires</span>
            <span className="text-[10px] font-bold text-white">09/31</span>
          </div>
        </div>
      </div>
    </div>
  );
}
