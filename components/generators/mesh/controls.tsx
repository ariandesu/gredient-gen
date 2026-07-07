"use client";

import React, { useState, useEffect } from "react";
import { HexColorPicker } from "react-colorful";
import { Trash2, Plus, RefreshCw } from "lucide-react";
import { MeshSettings, MeshNode } from "../../../types";
import { generateRandomHex } from "../../../lib/colors";
import { cn } from "../../../lib/utils";
import ColorInput from "../../ui/color-input";

interface MeshControlsProps {
  settings: MeshSettings;
  onChange: (settings: MeshSettings) => void;
  selectedNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
}

export default function MeshControls({
  settings,
  onChange,
  selectedNodeId,
  setSelectedNodeId,
}: MeshControlsProps) {
  const { backgroundColor, nodes } = settings;
  const [showBgPicker, setShowBgPicker] = useState<boolean>(false);

  // Set default selected node
  useEffect(() => {
    if (nodes.length > 0 && (!selectedNodeId || !nodes.some(n => n.id === selectedNodeId))) {
      setSelectedNodeId(nodes[0].id);
    }
  }, [nodes, selectedNodeId, setSelectedNodeId]);

  const activeNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const updateNode = (id: string, updates: Partial<MeshNode>) => {
    const updatedNodes = nodes.map(node =>
      node.id === id ? { ...node, ...updates } : node
    );
    onChange({ ...settings, nodes: updatedNodes });
  };

  const addNode = () => {
    if (nodes.length >= 8) return; // Cap at 8 nodes
    const newNode: MeshNode = {
      id: Math.random().toString(36).substring(2, 9),
      color: generateRandomHex(),
      x: Math.round(20 + Math.random() * 60),
      y: Math.round(20 + Math.random() * 60),
      size: Math.round(30 + Math.random() * 30),
    };
    onChange({ ...settings, nodes: [...nodes, newNode] });
    setSelectedNodeId(newNode.id);
  };

  const deleteNode = (id: string) => {
    if (nodes.length <= 2) return;
    const updatedNodes = nodes.filter(n => n.id !== id);
    onChange({ ...settings, nodes: updatedNodes });
    setSelectedNodeId(updatedNodes[0].id);
  };

  const randomizePoints = () => {
    const randomized = nodes.map(node => ({
      ...node,
      color: generateRandomHex(),
      x: Math.round(10 + Math.random() * 80),
      y: Math.round(10 + Math.random() * 80),
      size: Math.round(25 + Math.random() * 35),
    }));
    onChange({ ...settings, nodes: randomized });
  };

  return (
    <div className="space-y-6">
      {/* Background Color */}
      <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-3">
        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Base Color</label>
        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={() => setShowBgPicker(!showBgPicker)}
            className={cn(
              "w-8 h-8 rounded-lg border shrink-0 transition-all duration-150 focus:outline-none hover:scale-105 active:scale-95",
              showBgPicker ? "ring-2 ring-indigo-500 border-indigo-400" : "border-white/10"
            )}
            style={{ backgroundColor }}
            title="Toggle Color Picker"
          />
          <ColorInput
            value={backgroundColor}
            onChange={(color) => onChange({ ...settings, backgroundColor: color })}
            className="flex-1 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-white focus:outline-none focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo"
          />
        </div>

        {showBgPicker && (
          <div className="pt-2 border-t border-zinc-900/60 animate-in fade-in duration-200">
            <div className="w-full relative rounded-xl overflow-hidden border border-zinc-800">
              <HexColorPicker
                color={backgroundColor}
                onChange={(color) => onChange({ ...settings, backgroundColor: color })}
                className="w-full! h-28!"
              />
            </div>
          </div>
        )}
      </div>

      {/* Nodes List / Add Node */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Blobs ({nodes.length}/8)</label>
          <div className="flex items-center gap-1.5">
            <button
              onClick={randomizePoints}
              className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
              title="Randomize Positions & Colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={addNode}
              disabled={nodes.length >= 8}
              className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white disabled:opacity-40 transition-colors"
              title="Add Blob"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Nodes quick selector grid */}
        <div className="grid grid-cols-4 gap-1.5">
          {nodes.map((node, index) => {
            const isSel = node.id === selectedNodeId;
            return (
              <button
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={cn(
                  "p-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-150",
                  isSel 
                    ? "bg-zinc-800 border-zinc-700 text-white shadow-inner" 
                    : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-zinc-200 hover:border-zinc-850"
                )}
              >
                <div 
                  className="w-3 h-3 rounded-full border border-white/5" 
                  style={{ backgroundColor: node.color }}
                />
                <span className="text-[9px] font-semibold">#{index + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Editor Panel */}
      {activeNode && (
        <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900/60 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Blob Config</span>
            <button
              onClick={() => deleteNode(activeNode.id)}
              disabled={nodes.length <= 2}
              className="p-1 rounded hover:bg-zinc-800 hover:text-brand-pink text-zinc-650 disabled:opacity-40 transition-colors"
              title="Delete Blob"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Color Picker widget */}
          <div className="flex flex-col items-center justify-center py-1">
            <div className="w-full relative rounded-xl overflow-hidden border border-zinc-800">
              <HexColorPicker
                color={activeNode.color}
                onChange={(color) => updateNode(activeNode.id, { color })}
                className="w-full! h-28!"
              />
            </div>
          </div>

          {/* Color values */}
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-zinc-500 uppercase">Hex Color</label>
            <ColorInput
              value={activeNode.color}
              onChange={(color) => updateNode(activeNode.id, { color })}
            />
          </div>

          {/* Size slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[9px] font-bold text-zinc-500 uppercase">Spread (Size)</label>
              <span className="text-[10px] font-mono text-zinc-300 font-semibold">{activeNode.size}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={activeNode.size}
              onChange={(e) => updateNode(activeNode.id, { size: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 bg-zinc-700 hover:bg-zinc-650 h-1.5 rounded-lg appearance-none cursor-pointer transition-colors duration-150"
            />
          </div>

          {/* X & Y position display */}
          <div className="grid grid-cols-2 gap-2 text-center text-zinc-400">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-900/60 font-mono text-[10px]">
              X Pos: {activeNode.x}%
            </div>
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-900/60 font-mono text-[10px]">
              Y Pos: {activeNode.y}%
            </div>
          </div>
          <span className="block text-[8px] text-center text-zinc-500 italic">Drag blobs on the center preview canvas to reposition</span>
        </div>
      )}
    </div>
  );
}
