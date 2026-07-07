"use client";

import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { Sparkles } from "lucide-react";
import { AuroraSettings } from "../../../types";
import { generateRandomHex } from "../../../lib/colors";
import { cn } from "../../../lib/utils";
import ColorInput from "../../ui/color-input";

interface AuroraControlsProps {
  settings: AuroraSettings;
  onChange: (settings: AuroraSettings) => void;
}

export default function AuroraControls({ settings, onChange }: AuroraControlsProps) {
  const { colors, speed, blur } = settings;
  const [selectedColorIdx, setSelectedColorIdx] = useState<number | null>(0);

  const updateSetting = (key: keyof AuroraSettings, value: any) => {
    onChange({ ...settings, [key]: value });
  };

  const updateColor = (index: number, newColor: string) => {
    const updatedColors = [...colors];
    updatedColors[index] = newColor;
    updateSetting("colors", updatedColors);
  };

  const randomizeColors = () => {
    const randomized = colors.map(() => generateRandomHex());
    updateSetting("colors", randomized);
  };

  return (
    <div className="space-y-6">
      {/* Colors List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Aurora Wave Colors</label>
          <button
            onClick={randomizeColors}
            className="p-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-brand-purple" />
            Randomize
          </button>
        </div>

        {/* Color buttons selection grid */}
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color, index) => {
            const isSel = selectedColorIdx === index;
            return (
              <button
                key={index}
                onClick={() => setSelectedColorIdx(index)}
                className={cn(
                  "p-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-150",
                  isSel 
                    ? "bg-zinc-800 border-zinc-700 text-white shadow-inner" 
                    : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-zinc-200"
                )}
              >
                <div 
                  className="w-4 h-4 rounded-full border border-white/5" 
                  style={{ backgroundColor: color }}
                />
                <span className="text-[8px] font-mono font-bold">W{index + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Color Picker */}
      {selectedColorIdx !== null && colors[selectedColorIdx] !== undefined && (
        <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">
            Wave {selectedColorIdx + 1} Color
          </span>

          <div className="flex flex-col items-center justify-center py-1">
            <div className="w-full relative rounded-xl overflow-hidden border border-zinc-800">
              <HexColorPicker
                color={colors[selectedColorIdx]}
                onChange={(color) => updateColor(selectedColorIdx, color)}
                className="w-full! h-28!"
              />
            </div>
          </div>

          <ColorInput
            value={colors[selectedColorIdx]}
            onChange={(color) => updateColor(selectedColorIdx!, color)}
          />
        </div>
      )}

      {/* Aurora Settings (Speed, Blur) */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Animation Settings</span>

        {/* Speed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Movement Speed</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{speed}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={speed}
            onChange={(e) => updateSetting("speed", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Blur */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Gaussian Blur</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{blur}px</span>
          </div>
          <input
            type="range"
            min="10"
            max="120"
            value={blur}
            onChange={(e) => updateSetting("blur", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>
      </div>
    </div>
  );
}
