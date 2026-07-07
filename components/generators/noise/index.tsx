"use client";

import React from "react";
import { NoiseSettings } from "../../../types";
import { getNoiseCss } from "../../../lib/export-helpers";

interface NoisePreviewProps {
  settings: NoiseSettings;
}

export default function NoisePreview({ settings }: NoisePreviewProps) {
  const noiseCss = getNoiseCss(settings);

  // Parse CSS background fields
  const lines = noiseCss.split("\n");
  const inlineStyles: React.CSSProperties = {};
  
  lines.forEach(line => {
    const parts = line.split(":");
    if (parts.length >= 2) {
      const key = parts[0].trim().replace(/-./g, x => x[1].toUpperCase());
      const val = parts.slice(1).join(":").replace(";", "").trim();
      (inlineStyles as any)[key] = val;
    }
  });

  return (
    <div 
      className="w-full h-full min-h-[200px]"
      style={inlineStyles}
    />
  );
}
