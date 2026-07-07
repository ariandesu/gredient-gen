"use client";

import React, { useState, useEffect } from "react";

interface ColorInputProps {
  value: string; // The hex color code from parent state
  onChange: (value: string) => void; // Triggered when a valid hex color is entered
  className?: string;
}

export default function ColorInput({
  value,
  onChange,
  className = "w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-white focus:outline-none focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo",
}: ColorInputProps) {
  const [localVal, setLocalVal] = useState<string>(value);

  // Sync local input value when parent color changes (e.g. from the color picker)
  useEffect(() => {
    setLocalVal(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;
    setLocalVal(input);

    let clean = input.trim();
    
    // Auto-prepend hash if the user typed/pasted a valid 3-char or 6-char hex without it
    if (!clean.startsWith("#") && /^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(clean)) {
      clean = "#" + clean;
    }

    // Validate hex format: #RGB or #RRGGBB
    const hexRegex = /^#[0-9a-fA-F]{3}$|^#[0-9a-fA-F]{6}$/;
    if (hexRegex.test(clean)) {
      onChange(clean.toLowerCase());
    }
  };

  const handleBlur = () => {
    // Reset local value to the valid parent state if the input remains invalid
    const hexRegex = /^#[0-9a-fA-F]{3}$|^#[0-9a-fA-F]{6}$/;
    let clean = localVal.trim();
    if (!clean.startsWith("#") && /^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(clean)) {
      clean = "#" + clean;
    }
    
    if (!hexRegex.test(clean)) {
      setLocalVal(value);
    } else {
      setLocalVal(clean);
    }
  };

  return (
    <input
      type="text"
      value={localVal.toUpperCase()}
      onChange={handleChange}
      onBlur={handleBlur}
      className={className}
      placeholder="#HEX"
    />
  );
}
