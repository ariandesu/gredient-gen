"use client";

import React from "react";
import { GlassSettings } from "../../../types";
import ColorInput from "../../ui/color-input";

interface GlassControlsProps {
  settings: GlassSettings;
  onChange: (settings: GlassSettings) => void;
}

export default function GlassControls({ settings, onChange }: GlassControlsProps) {
  const {
    bgColor,
    opacity,
    blur,
    borderWidth,
    borderColor,
    borderOpacity,
    borderRadius,
    boxShadowIntensity,
    boxShadowColor
  } = settings;

  const updateSetting = (key: keyof GlassSettings, value: any) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Background fill */}
      <div className="space-y-4 p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Glass Fill</span>
        
        {/* Background Color */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Glass Color</label>
            <div className="flex items-center gap-1.5">
              <button 
                onClick={() => updateSetting("bgColor", "#ffffff")}
                className="w-4 h-4 rounded bg-white border border-zinc-800"
              />
              <button 
                onClick={() => updateSetting("bgColor", "#000000")}
                className="w-4 h-4 rounded bg-black border border-zinc-800"
              />
            </div>
          </div>
          <ColorInput
            value={bgColor}
            onChange={(color) => updateSetting("bgColor", color)}
          />
        </div>

        {/* Opacity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Glass Opacity</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{Math.round(opacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={opacity * 100}
            onChange={(e) => updateSetting("opacity", parseInt(e.target.value) / 100)}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Backdrop Blur */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Backdrop Blur</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{blur}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            value={blur}
            onChange={(e) => updateSetting("blur", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>
      </div>

      {/* Border & Corners */}
      <div className="space-y-4 p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Border & Corners</span>

        {/* Border Color */}
        <div className="space-y-2">
          <label className="text-[9px] font-bold text-zinc-500 uppercase block">Border Color</label>
          <ColorInput
            value={borderColor}
            onChange={(color) => updateSetting("borderColor", color)}
          />
        </div>

        {/* Border Width */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Border Width</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{borderWidth}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={borderWidth}
            onChange={(e) => updateSetting("borderWidth", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Border Opacity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Border Opacity</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{Math.round(borderOpacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={borderOpacity * 100}
            onChange={(e) => updateSetting("borderOpacity", parseInt(e.target.value) / 100)}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Corner Radius */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Corner Radius</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{borderRadius}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            value={borderRadius}
            onChange={(e) => updateSetting("borderRadius", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>
      </div>

      {/* Shadow settings */}
      <div className="space-y-4 p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Drop Shadow</span>

        {/* Shadow Color */}
        <div className="space-y-2">
          <label className="text-[9px] font-bold text-zinc-500 uppercase block">Shadow Color</label>
          <ColorInput
            value={boxShadowColor}
            onChange={(color) => updateSetting("boxShadowColor", color)}
          />
        </div>

        {/* Shadow Intensity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Shadow Opacity</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{Math.round(boxShadowIntensity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={boxShadowIntensity * 100}
            onChange={(e) => updateSetting("boxShadowIntensity", parseInt(e.target.value) / 100)}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>
      </div>
    </div>
  );
}
