"use client";

import React, { useRef, useEffect } from "react";
import { HexColorPicker } from "react-colorful";
import { 
  Trash2, 
  ArrowLeftRight, 
  Plus, 
  Circle, 
  Grid,
  Move
} from "lucide-react";
import { GradientSettings, ColorStop, GradientType } from "../../../types";
import { generateRandomHex, hexToRgb, rgbToHex } from "../../../lib/colors";
import { cn } from "../../../lib/utils";
import ColorInput from "../../ui/color-input";

interface GradientControlsProps {
  settings: GradientSettings;
  onChange: (settings: GradientSettings) => void;
  selectedStopId: string | null;
  setSelectedStopId: (id: string | null) => void;
}

export default function GradientControls({
  settings,
  onChange,
  selectedStopId,
  setSelectedStopId,
}: GradientControlsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { type, angle, stops, repeating, shape, xPosition, yPosition } = settings;

  // Set initial selected stop if none is selected
  useEffect(() => {
    if (stops.length > 0 && (!selectedStopId || !stops.some(s => s.id === selectedStopId))) {
      setSelectedStopId(stops[0].id);
    }
  }, [stops, selectedStopId, setSelectedStopId]);

  const activeStop = stops.find(s => s.id === selectedStopId) || stops[0];

  // Update a single stop's properties
  const updateStop = (id: string, updates: Partial<ColorStop>) => {
    const updatedStops = stops.map(stop => 
      stop.id === id ? { ...stop, ...updates } : stop
    );
    // Sort stops by position to ensure correct gradient ordering
    updatedStops.sort((a, b) => a.position - b.position);
    onChange({ ...settings, stops: updatedStops });
  };

  // Add a new stop at a position
  const addStop = (position: number, color = "#a855f7") => {
    const newStop: ColorStop = {
      id: Math.random().toString(36).substring(2, 9),
      color,
      position: Math.round(position),
      opacity: 1
    };
    const updatedStops = [...stops, newStop].sort((a, b) => a.position - b.position);
    onChange({ ...settings, stops: updatedStops });
    setSelectedStopId(newStop.id);
  };

  // Delete selected stop (minimum of 2 stops)
  const deleteStop = (id: string) => {
    if (stops.length <= 2) return;
    const updatedStops = stops.filter(s => s.id !== id);
    onChange({ ...settings, stops: updatedStops });
    setSelectedStopId(updatedStops[0].id);
  };

  // Reverse stops positions
  const reverseStops = () => {
    const reversedStops = stops.map(stop => ({
      ...stop,
      position: 100 - stop.position
    })).sort((a, b) => a.position - b.position);
    onChange({ ...settings, stops: reversedStops });
  };

  // Dragging logic for handles
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>, stopId: string) => {
    e.preventDefault();
    setSelectedStopId(stopId);
    
    const track = trackRef.current;
    if (!track) return;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const rect = track.getBoundingClientRect();
      const x = moveEvent.clientX - rect.left;
      let percent = (x / rect.width) * 100;
      percent = Math.max(0, Math.min(100, percent));
      updateStop(stopId, { position: Math.round(percent) });
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // Click on track to add stop
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current && e.target !== trackRef.current?.firstChild) return;
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = Math.round((x / rect.width) * 100);

    // Color interpolation helper
    addStop(percent, generateRandomHex());
  };

  // Generate CSS preview style for the track itself
  const trackGradientStyle = (() => {
    const stopString = stops.map(s => `${s.color} ${s.position}%`).join(", ");
    return `linear-gradient(to right, ${stopString})`;
  })();

  return (
    <div className="space-y-6">
      {/* Gradient Type */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Gradient Type</label>
        <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-900">
          {(["linear", "radial", "conic"] as GradientType[]).map((t) => (
            <button
              key={t}
              onClick={() => onChange({ ...settings, type: t })}
              className={cn(
                "py-1.5 rounded-lg text-[10px] font-semibold capitalize transition-all duration-150",
                type === t 
                  ? "bg-zinc-800 text-white shadow-inner" 
                  : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Angle Dial (For linear type) */}
      {type === "linear" && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Angle</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{angle}°</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="360"
              value={angle}
              onChange={(e) => onChange({ ...settings, angle: parseInt(e.target.value) })}
              className="flex-1 accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
            />
            {/* Direct buttons for quick angles */}
            <div className="flex gap-1">
              {[0, 90, 135, 180].map((quickAngle) => (
                <button
                  key={quickAngle}
                  onClick={() => onChange({ ...settings, angle: quickAngle })}
                  className={cn(
                    "px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold border border-zinc-800 hover:border-zinc-700",
                    angle === quickAngle ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400" : "text-zinc-500 hover:text-zinc-355"
                  )}
                >
                  {quickAngle}°
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Photoshop Bending & Smoothing */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block border-b border-zinc-900 pb-2">Photoshop Warp & Smooth</span>

        {/* Easing (Smoothing) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Gradient Easing (Smooth)</label>
            <span className="text-[10px] font-mono text-zinc-300 font-semibold">{settings.easing || 0}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.easing || 0}
            onChange={(e) => onChange({ ...settings, easing: parseInt(e.target.value) })}
            className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
          />
        </div>

        {/* Skew (Slant Bend) */}
        {type === "linear" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">Spatial Slant (Warp)</label>
              <span className="text-[10px] font-mono text-zinc-300 font-semibold">{settings.skew || 0}°</span>
            </div>
            <input
              type="range"
              min="-45"
              max="45"
              value={settings.skew || 0}
              onChange={(e) => onChange({ ...settings, skew: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
            />
          </div>
        )}
      </div>

      {/* Center Settings (For radial/conic type) */}
      {type !== "linear" && (
        <div className="space-y-4">
          {type === "radial" && (
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Shape</label>
              <div className="grid grid-cols-2 gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-900">
                {(["circle", "ellipse"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => onChange({ ...settings, shape: s })}
                    className={cn(
                      "py-1 rounded-md text-[10px] font-semibold capitalize flex items-center justify-center gap-1.5 transition-all duration-150",
                      shape === s ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
                    )}
                  >
                    <Circle className="w-3 h-3" />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Center Coordinates */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Center Position</label>
              <span className="text-[10px] font-mono text-zinc-400">
                X: {xPosition}%, Y: {yPosition}%
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold text-zinc-600 w-4">X</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={xPosition}
                  onChange={(e) => onChange({ ...settings, xPosition: parseInt(e.target.value) })}
                  className="flex-1 accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold text-zinc-600 w-4">Y</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={yPosition}
                  onChange={(e) => onChange({ ...settings, yPosition: parseInt(e.target.value) })}
                  className="flex-1 accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stop Slider Workspace */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Color Stops</label>
          <div className="flex items-center gap-2">
            <button
              onClick={reverseStops}
              className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
              title="Reverse Stops"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => addStop(Math.random() * 100, generateRandomHex())}
              className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
              title="Add Stop"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Drag Container Track */}
        <div className="relative pt-6 pb-2 px-1 select-none">
          <div
            ref={trackRef}
            onClick={handleTrackClick}
            className="h-6 w-full rounded-lg border border-white/5 relative bg-zinc-950 cursor-crosshair overflow-visible bg-checkerboard"
          >
            {/* Colored track bar */}
            <div 
              className="absolute inset-0 rounded-lg"
              style={{ background: trackGradientStyle }}
            />

            {/* Draggable Stop Points */}
            {stops.map((stop) => {
              const isActive = stop.id === selectedStopId;
              return (
                <button
                  key={stop.id}
                  onPointerDown={(e) => handlePointerDown(e, stop.id)}
                  style={{ left: `${stop.position}%` }}
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-6 rounded-md shadow-lg border border-zinc-900 cursor-ew-resize transition-all duration-75 flex flex-col items-center justify-between py-1 bg-white",
                    isActive 
                      ? "ring-2 ring-brand-indigo scale-110 z-10" 
                      : "hover:scale-105 z-0"
                  )}
                  title={`Stop at ${stop.position}%`}
                >
                  {/* Internal stop indicator dot */}
                  <div 
                    className="w-2 h-2 rounded-full border border-zinc-800 shadow-inner" 
                    style={{ backgroundColor: stop.color, opacity: stop.opacity }}
                  />
                  <div className="w-0.5 h-1.5 bg-zinc-300 rounded" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Stop Details Panel */}
      {activeStop && (
        <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Stop Config</span>
            <button
              onClick={() => deleteStop(activeStop.id)}
              disabled={stops.length <= 2}
              className="p-1 rounded hover:bg-zinc-800 hover:text-brand-pink text-zinc-650 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
              title="Delete Stop"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Color Picker widget */}
          <div className="flex flex-col items-center justify-center py-1">
            <div className="w-full relative rounded-xl overflow-hidden border border-zinc-800">
              <HexColorPicker
                color={activeStop.color}
                onChange={(color) => updateStop(activeStop.id, { color })}
                className="w-full! h-28!"
              />
            </div>
          </div>

          {/* Color input values */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">Hex</label>
              <ColorInput
                value={activeStop.color}
                onChange={(color) => updateStop(activeStop.id, { color })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">RGB</label>
              <div className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                {(() => {
                  const rgb = hexToRgb(activeStop.color);
                  return `${rgb.r}, ${rgb.g}, ${rgb.b}`;
                })()}
              </div>
            </div>
          </div>

          {/* Opacity slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">Opacity</label>
              <span className="text-[10px] font-mono text-zinc-300 font-semibold">{Math.round(activeStop.opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={activeStop.opacity * 100}
              onChange={(e) => updateStop(activeStop.id, { opacity: parseInt(e.target.value) / 100 })}
              className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
            />
          </div>

          {/* Position slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">Position</label>
              <span className="text-[10px] font-mono text-zinc-300 font-semibold">{activeStop.position}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={activeStop.position}
              onChange={(e) => updateStop(activeStop.id, { position: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
            />
          </div>
        </div>
      )}
    </div>
  );
}
