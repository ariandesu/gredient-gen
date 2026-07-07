"use client";

import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { RefreshCw, Play, Pause } from "lucide-react";
import { BlobSettings } from "../../../types";
import { cn } from "../../../lib/utils";
import ColorInput from "../../ui/color-input";

interface BlobControlsProps {
  settings: BlobSettings;
  onChange: (settings: BlobSettings) => void;
}

export default function BlobControls({ settings, onChange }: BlobControlsProps) {
  const { color1, color2, isGradient, gradientAngle, complexity, contrast, seed, animate, speed } = settings;
  const [activeColorTab, setActiveColorTab] = useState<"c1" | "c2">("c1");

  const updateSetting = (key: keyof BlobSettings, value: any) => {
    onChange({ ...settings, [key]: value });
  };

  const generateNewSeed = () => {
    updateSetting("seed", Math.round(Math.random() * 10000));
  };

  return (
    <div className="space-y-6">
      {/* Fill Type Selector */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Fill Style</label>
        <div className="grid grid-cols-2 gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-900">
          <button
            onClick={() => updateSetting("isGradient", false)}
            className={cn(
              "py-1 rounded-lg text-[10px] font-semibold transition-all duration-150",
              !isGradient ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            Solid Color
          </button>
          <button
            onClick={() => updateSetting("isGradient", true)}
            className={cn(
              "py-1 rounded-lg text-[10px] font-semibold transition-all duration-150",
              isGradient ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            Gradient Fill
          </button>
        </div>
      </div>

      {/* Colors Config */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Colors</span>
          {isGradient && (
            <div className="flex gap-1.5">
              <button
                onClick={() => setActiveColorTab("c1")}
                className={cn(
                  "px-2 py-0.5 rounded text-[9px] font-bold transition-colors",
                  activeColorTab === "c1" ? "bg-indigo-500/15 text-indigo-400" : "text-zinc-550 hover:text-zinc-350"
                )}
              >
                Color 1
              </button>
              <button
                onClick={() => setActiveColorTab("c2")}
                className={cn(
                  "px-2 py-0.5 rounded text-[9px] font-bold transition-colors",
                  activeColorTab === "c2" ? "bg-indigo-500/15 text-indigo-400" : "text-zinc-550 hover:text-zinc-350"
                )}
              >
                Color 2
              </button>
            </div>
          )}
        </div>

        {/* Selected Color Picker */}
        <div className="flex flex-col items-center justify-center py-1">
          <div className="w-full relative rounded-xl overflow-hidden border border-zinc-800">
            <HexColorPicker
              color={!isGradient || activeColorTab === "c1" ? color1 : color2}
              onChange={(color) => {
                if (!isGradient || activeColorTab === "c1") {
                  updateSetting("color1", color);
                } else {
                  updateSetting("color2", color);
                }
              }}
              className="w-full! h-28!"
            />
          </div>
        </div>

        {/* Hex input */}
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-zinc-500 uppercase">Hex</label>
          <ColorInput
            value={!isGradient || activeColorTab === "c1" ? color1 : color2}
            onChange={(color) => {
              if (!isGradient || activeColorTab === "c1") {
                updateSetting("color1", color);
              } else {
                updateSetting("color2", color);
              }
            }}
          />
        </div>

        {/* Angle Slider (for gradient) */}
        {isGradient && (
          <div className="space-y-2 pt-2 border-t border-zinc-900">
            <div className="flex items-center justify-between">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">Gradient Angle</label>
              <span className="text-[10px] font-mono text-zinc-300 font-semibold">{gradientAngle}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={gradientAngle}
              onChange={(e) => updateSetting("gradientAngle", parseInt(e.target.value))}
              className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
            />
          </div>
        )}
      </div>

      {/* Shape / Geometry settings */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Shape Geometry</span>

        {/* Seed */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-zinc-500 uppercase">Seed: {seed}</span>
          <button
            onClick={generateNewSeed}
            className="p-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            New Shape
          </button>
        </div>

        {/* Complexity (nodes count) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Complexity (Points)</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{complexity}</span>
          </div>
          <input
            type="range"
            min="3"
            max="12"
            value={complexity}
            onChange={(e) => updateSetting("complexity", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Contrast / Spikiness */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Organic Contrast</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{Math.round(contrast * 100)}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            value={contrast * 100}
            onChange={(e) => updateSetting("contrast", parseInt(e.target.value) / 100)}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>
      </div>

      {/* Animation parameters */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Animation Settings</span>

        {/* Speed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Morphing Speed</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{speed}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={speed}
            onChange={(e) => updateSetting("speed", parseInt(e.target.value))}
            disabled={!animate}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer disabled:opacity-30 transition-colors duration-150"
          />
        </div>
      </div>
    </div>
  );
}
