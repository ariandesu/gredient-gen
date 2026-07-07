"use client";

import React from "react";
import { AuroraSettings } from "../../../types";

interface AuroraPreviewProps {
  settings: AuroraSettings;
  isPlaying: boolean;
}

export default function AuroraPreview({ settings, isPlaying }: AuroraPreviewProps) {
  const { colors, speed, blur } = settings;

  // Map speed to animation duration (e.g., speed 1 = 30s, speed 10 = 3s)
  const duration = Math.max(3, 35 - speed * 3);

  // Dynamic CSS code for moving blobs keyframes
  const animationStyles = `
    @keyframes aurora-blob-1 {
      0% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30%, 20%) scale(1.2); }
      66% { transform: translate(-10%, 40%) scale(0.8); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    @keyframes aurora-blob-2 {
      0% { transform: translate(0px, 0px) scale(1.1); }
      50% { transform: translate(-40%, 30%) scale(0.9); }
      100% { transform: translate(0px, 0px) scale(1.1); }
    }
    @keyframes aurora-blob-3 {
      0% { transform: translate(0px, 0px) scale(0.9); }
      33% { transform: translate(20%, -30%) scale(1.15); }
      66% { transform: translate(-20%, -10%) scale(0.85); }
      100% { transform: translate(0px, 0px) scale(0.9); }
    }
    @keyframes aurora-blob-4 {
      0% { transform: translate(0px, 0px) scale(1.2); }
      50% { transform: translate(-30%, -20%) scale(0.8); }
      100% { transform: translate(0px, 0px) scale(1.2); }
    }
  `;

  const blobStyle = (animName: string, color: string): React.CSSProperties => ({
    backgroundColor: color,
    animation: isPlaying ? `${animName} ${duration}s ease-in-out infinite` : "none",
    animationPlayState: isPlaying ? "running" : "paused",
  });

  return (
    <div className="w-full h-full min-h-[300px] bg-[#030303] relative overflow-hidden select-none">
      {/* Inline styles for keyframe definitions */}
      <style dangerouslySetInnerHTML={{ __html: animationStyles }} />

      {/* Blurred overlay wrapper */}
      <div 
        className="absolute inset-0 transition-all duration-300"
        style={{ filter: `blur(${blur}px)` }}
      >
        {/* Blob 1 */}
        {colors[0] && (
          <div 
            className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-60 mix-blend-screen"
            style={blobStyle("aurora-blob-1", colors[0])}
          />
        )}
        {/* Blob 2 */}
        {colors[1] && (
          <div 
            className="absolute top-[-5%] right-[-10%] w-[60%] h-[60%] rounded-full opacity-55 mix-blend-screen"
            style={blobStyle("aurora-blob-2", colors[1])}
          />
        )}
        {/* Blob 3 */}
        {colors[2] && (
          <div 
            className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-60 mix-blend-screen"
            style={blobStyle("aurora-blob-3", colors[2])}
          />
        )}
        {/* Blob 4 */}
        {colors[3] && (
          <div 
            className="absolute bottom-[-5%] right-[-10%] w-[60%] h-[60%] rounded-full opacity-50 mix-blend-screen"
            style={blobStyle("aurora-blob-4", colors[3])}
          />
        )}
      </div>
    </div>
  );
}
