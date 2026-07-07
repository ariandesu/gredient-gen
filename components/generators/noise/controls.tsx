"use client";

import React from "react";
import { HexColorPicker } from "react-colorful";
import { NoiseSettings } from "../../../types";
import { cn } from "../../../lib/utils";
import ColorInput from "../../ui/color-input";

interface NoiseControlsProps {
  settings: NoiseSettings;
  onChange: (settings: NoiseSettings) => void;
}

export default function NoiseControls({ settings, onChange }: NoiseControlsProps) {
  const { bgColor, noiseOpacity, isColorNoise } = settings;

  const updateSetting = (key: keyof NoiseSettings, value: any) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Background Color */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Base Texture Color</label>
        
        <div className="flex flex-col items-center justify-center py-1">
          <div className="w-full relative rounded-xl overflow-hidden border border-zinc-800">
            <HexColorPicker
              color={bgColor}
              onChange={(color) => updateSetting("bgColor", color)}
              className="w-full! h-28!"
            />
          </div>
        </div>

         <ColorInput
           value={bgColor}
           onChange={(color) => updateSetting("bgColor", color)}
         />
      </div>

      {/* Grain controls */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Grain Settings</span>

        {/* Opacity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Grain Opacity</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{Math.round(noiseOpacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            value={noiseOpacity * 100}
            onChange={(e) => updateSetting("noiseOpacity", parseInt(e.target.value) / 100)}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Color Noise vs Monochrome */}
        <div className="space-y-2">
          <label className="text-[9px] font-bold text-zinc-500 uppercase block">Grain Type</label>
          <div className="grid grid-cols-2 gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-850">
            <button
              onClick={() => updateSetting("isColorNoise", false)}
              className={cn(
                "py-1 rounded-lg text-[10px] font-semibold transition-all duration-150",
                !isColorNoise ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              Monochrome
            </button>
            <button
              onClick={() => updateSetting("isColorNoise", true)}
              className={cn(
                "py-1 rounded-lg text-[10px] font-semibold transition-all duration-150",
                isColorNoise ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              Color Noise
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
