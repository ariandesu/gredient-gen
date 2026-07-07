"use client";

import React from "react";
import { GradientSettings } from "../../../types";
import { getGradientCss } from "../../../lib/export-helpers";

interface GradientPreviewProps {
  settings: GradientSettings;
}

export default function GradientPreview({ settings }: GradientPreviewProps) {
  const gradientStyle = getGradientCss(settings);
  const skew = settings.skew || 0;

  const style: React.CSSProperties = {
    background: gradientStyle,
    transform: skew !== 0 ? `skewX(${skew}deg) scale(1.25)` : "none",
  };

  return (
    <div 
      className="w-full h-full min-h-[200px] select-none transition-all duration-300 ease-out"
      style={style}
    />
  );
}
