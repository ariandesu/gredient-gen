"use client";

import React, { useRef } from "react";
import { MeshSettings, MeshNode } from "../../../types";
import { getMeshCss } from "../../../lib/export-helpers";
import { cn } from "../../../lib/utils";

interface MeshPreviewProps {
  settings: MeshSettings;
  onChange: (settings: MeshSettings) => void;
  selectedNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  interactive?: boolean;
}

export default function MeshPreview({
  settings,
  onChange,
  selectedNodeId,
  setSelectedNodeId,
  interactive = true,
}: MeshPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { backgroundColor, nodes } = settings;

  const meshStyle = {
    backgroundColor,
    backgroundImage: nodes
      .map(
        node => `radial-gradient(at ${node.x}% ${node.y}%, ${node.color} 0px, transparent ${node.size}%)`
      )
      .join(", "),
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, nodeId: string) => {
    if (!interactive) return;
    e.preventDefault();
    e.stopPropagation();
    setSelectedNodeId(nodeId);

    const container = containerRef.current;
    if (!container) return;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      const y = ((moveEvent.clientY - rect.top) / rect.height) * 100;

      const clampedX = Math.round(Math.max(0, Math.min(100, x)));
      const clampedY = Math.round(Math.max(0, Math.min(100, y)));

      const updatedNodes = nodes.map(node =>
        node.id === nodeId ? { ...node, x: clampedX, y: clampedY } : node
      );
      onChange({ ...settings, nodes: updatedNodes });
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-full min-h-[200px] relative overflow-hidden select-none"
      style={meshStyle}
    >
      {/* Node Drag Handles Overlay */}
      {interactive && nodes.map((node) => {
        const isActive = node.id === selectedNodeId;
        return (
          <div
            key={node.id}
            onPointerDown={(e) => handlePointerDown(e, node.id)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 cursor-move group z-10",
              isActive ? "z-20" : ""
            )}
          >
            {/* Draggable Circle Pin */}
            <div className={cn(
              "w-6 h-6 rounded-full border border-white/50 shadow-lg flex items-center justify-center transition-all duration-150 relative bg-zinc-950/80 active:scale-95",
              isActive 
                ? "ring-2 ring-indigo-500 border-indigo-400 scale-110" 
                : "hover:scale-105 hover:border-white"
            )}>
              {/* Inner Node Color representation */}
              <div 
                className="w-3.5 h-3.5 rounded-full border border-zinc-800" 
                style={{ backgroundColor: node.color }}
              />
              {/* Tooltip on Hover */}
              <span className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-zinc-950/90 border border-zinc-800 text-[9px] text-zinc-400 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none font-mono whitespace-nowrap">
                {node.x}%, {node.y}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
