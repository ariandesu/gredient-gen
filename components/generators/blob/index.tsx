"use client";

import React, { useMemo } from "react";
import { BlobSettings } from "../../../types";

interface BlobPreviewProps {
  settings: BlobSettings;
  isPlaying: boolean;
}

export default function BlobPreview({ settings, isPlaying }: BlobPreviewProps) {
  const { color1, color2, isGradient, gradientAngle, complexity, contrast, seed, animate, speed } = settings;

  // Generate SVG path points
  const pathD = useMemo(() => {
    const N = complexity;
    const step = (2 * Math.PI) / N;
    const points: { x: number; y: number }[] = [];
    const center = 200;
    const baseRadius = 130;

    // Pseudo-random generator based on seed
    const pseudoRandom = (val: number) => {
      const x = Math.sin(val + seed) * 10000;
      return x - Math.floor(x);
    };

    for (let i = 0; i < N; i++) {
      const angle = i * step;
      // Irregularity factor
      const variance = pseudoRandom(i + 1.2) * contrast * 70;
      const r = baseRadius + variance;
      const x = center + Math.cos(angle) * r;
      const y = center + Math.sin(angle) * r;
      points.push({ x, y });
    }

    // Connect points using cubic bezier curves for organic smoothing
    let d = `M ${points[0].x} ${points[0].y}`;
    const len = points.length;

    for (let i = 0; i < len; i++) {
      const p0 = points[(i - 1 + len) % len];
      const p1 = points[i];
      const p2 = points[(i + 1) % len];
      const p3 = points[(i + 2) % len];

      // Control points calculation
      const cp1x = p1.x + (p2.x - p0.x) * 0.18;
      const cp1y = p1.y + (p2.y - p0.y) * 0.18;
      const cp2x = p2.x - (p3.x - p1.x) * 0.18;
      const cp2y = p2.y - (p3.y - p1.y) * 0.18;

      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }

    return d + " Z";
  }, [complexity, contrast, seed]);

  // Animation values
  const rotationDuration = Math.max(2, 25 - speed * 2);

  const animationStyles = `
    @keyframes blob-rotate {
      0% { transform: rotate(0deg) scale(1); }
      50% { transform: rotate(180deg) scale(1.05); }
      100% { transform: rotate(360deg) scale(1); }
    }
  `;

  const pathStyle: React.CSSProperties = {
    transformOrigin: "200px 200px",
    animation: animate && isPlaying ? `blob-rotate ${rotationDuration}s linear infinite` : "none",
  };

  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-zinc-950 select-none p-6">
      <style dangerouslySetInnerHTML={{ __html: animationStyles }} />
      <svg 
        viewBox="0 0 400 400" 
        className="w-full max-w-[340px] drop-shadow-[0_20px_50px_rgba(99,102,241,0.2)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {isGradient && (
            <linearGradient id="blob-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              {/* Calculate gradient vectors based on angle */}
              <stop offset="0%" stopColor={color1} />
              <stop offset="100%" stopColor={color2} />
            </linearGradient>
          )}
        </defs>
        <path
          d={pathD}
          fill={isGradient ? "url(#blob-grad)" : color1}
          style={pathStyle}
          className="transition-all duration-300 ease-in-out"
        />
      </svg>
    </div>
  );
}
