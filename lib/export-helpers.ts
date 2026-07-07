import { 
  GradientSettings, 
  MeshSettings, 
  GlassSettings, 
  NoiseSettings, 
  AuroraSettings, 
  BlobSettings, 
  ToolType,
  ColorStop
} from "../types";
import { hexToRgb, rgbToHex } from "./colors";

// Helper: Convert stop to rgba string
export function stopToRgba(color: string, opacity: number): string {
  const rgb = hexToRgb(color);
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
}

// Generate intermediate stops following a quadratic ease-in-out curve for "scrim" smoothing
export function getEasedStops(stops: ColorStop[], easingFactor: number): ColorStop[] {
  if (easingFactor === 0 || stops.length < 2) return stops;

  const factor = easingFactor / 100; // 0 to 1
  const eased: ColorStop[] = [];

  for (let i = 0; i < stops.length - 1; i++) {
    const s1 = stops[i];
    const s2 = stops[i + 1];
    
    eased.push(s1);

    const steps = 5;
    for (let j = 1; j < steps; j++) {
      const t = j / steps;
      
      // Quadratic ease-in-out calculation
      const easeInOut = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const tEased = (1 - factor) * t + factor * easeInOut;

      const pos = s1.position + t * (s2.position - s1.position);
      
      const rgb1 = hexToRgb(s1.color);
      const rgb2 = hexToRgb(s2.color);
      
      const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * tEased);
      const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * tEased);
      const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * tEased);
      const color = rgbToHex({ r, g, b });
      
      const opacity = s1.opacity + (s2.opacity - s1.opacity) * tEased;

      eased.push({
        id: `${s1.id}-${s2.id}-${j}`,
        color,
        position: Math.round(pos),
        opacity: Math.round(opacity * 100) / 100,
      });
    }
  }
  
  eased.push(stops[stops.length - 1]);
  return eased;
}

// 1. CSS Exporters
export function getGradientCss(settings: GradientSettings): string {
  const { type, angle, stops, shape, xPosition, yPosition, easing = 0 } = settings;
  const processedStops = easing > 0 ? getEasedStops(stops, easing) : stops;
  
  const stopString = processedStops
    .map(s => `${stopToRgba(s.color, s.opacity)} ${s.position}%`)
    .join(", ");

  switch (type) {
    case "linear":
      return `linear-gradient(${angle}deg, ${stopString})`;
    case "radial":
      return `radial-gradient(${shape} at ${xPosition}% ${yPosition}%, ${stopString})`;
    case "conic":
      return `conic-gradient(from ${angle}deg at ${xPosition}% ${yPosition}%, ${stopString})`;
  }
}

export function getMeshCss(settings: MeshSettings): string {
  const { backgroundColor, nodes } = settings;
  const radials = nodes.map(
    node => `radial-gradient(at ${node.x}% ${node.y}%, ${node.color} 0px, transparent ${node.size}%)`
  );
  return `background-color: ${backgroundColor};\nbackground-image: \n  ${radials.join(",\n  ")};`;
}

export function getGlassCss(settings: GlassSettings): string {
  const { bgColor, opacity, blur, borderWidth, borderColor, borderOpacity, borderRadius, boxShadowIntensity, boxShadowColor } = settings;
  const bgRgb = hexToRgb(bgColor);
  const borderRgb = hexToRgb(borderColor);
  const shadowRgb = hexToRgb(boxShadowColor);

  return `background: rgba(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b}, ${opacity});\n` +
         `backdrop-filter: blur(${blur}px);\n` +
         `-webkit-backdrop-filter: blur(${blur}px);\n` +
         `border: ${borderWidth}px solid rgba(${borderRgb.r}, ${borderRgb.g}, ${borderRgb.b}, ${borderOpacity});\n` +
         `border-radius: ${borderRadius}px;\n` +
         `box-shadow: 0 8px 32px 0 rgba(${shadowRgb.r}, ${shadowRgb.g}, ${shadowRgb.b}, ${Math.round(boxShadowIntensity * 25) / 100});`;
}

export function getNoiseCss(settings: NoiseSettings): string {
  const { bgColor, noiseOpacity, isColorNoise } = settings;
  
  // Base SVG data-uri for noise
  const baseFreq = "0.75";
  const numOctaves = "3";
  const filterType = isColorNoise ? "turbulence" : "fractalNoise";
  
  const svg = `<svg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'>` +
              `<filter id='noise'>` +
              `<feTurbulence type='${filterType}' baseFrequency='${baseFreq}' numOctaves='${numOctaves}' stitchTiles='stitch'/>` +
              `</filter>` +
              `<rect width='100%' height='100%' filter='url(#noise)' opacity='${noiseOpacity}'/>` +
              `</svg>`;
  
  const encodedSvg = encodeURIComponent(svg)
    .replace(/'/g, "%27")
    .replace(/"/g, "%22");
    
  return `background-color: ${bgColor};\nbackground-image: url("data:image/svg+xml,${encodedSvg}");`;
}

export function getAuroraCss(settings: AuroraSettings): string {
  // Static representation or preview layout CSS
  const { colors } = settings;
  const gradientStops = colors.map((c, i) => `${c} ${(i / (colors.length - 1)) * 100}%`).join(", ");
  return `background: linear-gradient(135deg, ${gradientStops});\n/* Aurora waves animation runs inside active element */`;
}

export function getBlobCss(settings: BlobSettings): string {
  const { color1, color2, isGradient, gradientAngle } = settings;
  return isGradient
    ? `background: linear-gradient(${gradientAngle}deg, ${color1}, ${color2});`
    : `background-color: ${color1};`;
}

// 2. Tailwind Config Exporters (Tailwind v4 theme extensions)
export function getTailwindCode(tool: ToolType, settings: any): string {
  switch (tool) {
    case "gradient": {
      const g = settings as GradientSettings;
      const cssVal = getGradientCss(g);
      return `// Tailwind v4 Custom Utility (add to app/globals.css @theme block):\n` +
             `--background-image-custom-gradient: ${cssVal};\n\n` +
             `// Or direct inline styling class:\n` +
             `bg-[${cssVal}]`;
    }
    case "mesh": {
      const cssVal = getMeshCss(settings as MeshSettings).replace(/\n/g, " ");
      return `// Inline custom class:\n` +
             `bg-[${cssVal.replace(/\s+/g, " ")}]`;
    }
    case "glass": {
      const g = settings as GlassSettings;
      const bgRgb = hexToRgb(g.bgColor);
      const borderRgb = hexToRgb(g.borderColor);
      return `// Tailwind classes inline representation:\n` +
             `bg-white/[${g.opacity}] backdrop-blur-[${g.blur}px] border border-white/[${g.borderOpacity}] rounded-[${g.borderRadius}px]`;
    }
    case "noise": {
      const cssVal = getNoiseCss(settings as NoiseSettings).replace(/\n/g, " ");
      return `// Inline custom background class:\n` +
             `bg-[${cssVal.substring(cssVal.indexOf("url("))}]`;
    }
    default:
      return `// Inline custom utility classes:\nclass="w-full h-full animate-aurora"`;
  }
}

// 3. SVG Exporters
export function getSvgCode(tool: ToolType, settings: any): string {
  switch (tool) {
    case "gradient": {
      const g = settings as GradientSettings;
      const { type, angle, stops, shape, xPosition, yPosition, easing = 0 } = g;
      const processedStops = easing > 0 ? getEasedStops(stops, easing) : stops;
      let gradDef = "";

      if (type === "linear") {
        const rad = (angle * Math.PI) / 180;
        const x1 = Math.round(50 - Math.cos(rad) * 50);
        const y1 = Math.round(50 + Math.sin(rad) * 50);
        const x2 = Math.round(50 + Math.cos(rad) * 50);
        const y2 = Math.round(50 - Math.sin(rad) * 50);
        
        gradDef = `<linearGradient id="g" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">\n` +
          processedStops.map(s => `      <stop offset="${s.position}%" stop-color="${s.color}" stop-opacity="${s.opacity}" />`).join("\n") +
          `\n    </linearGradient>`;
      } else {
        gradDef = `<radialGradient id="g" cx="${xPosition}%" cy="${yPosition}%" r="50%">\n` +
          processedStops.map(s => `      <stop offset="${s.position}%" stop-color="${s.color}" stop-opacity="${s.opacity}" />`).join("\n") +
          `\n    </radialGradient>`;
      }

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%">\n` +
             `  <defs>\n    ${gradDef}\n  </defs>\n` +
             `  <rect width="100%" height="100%" fill="url(#g)" />\n` +
             `</svg>`;
    }
    case "mesh": {
      const cssVal = getMeshCss(settings as MeshSettings);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%">\n` +
             `  <foreignObject width="100%" height="100%">\n` +
             `    <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;${cssVal.replace(/\n/g, "")}" />\n` +
             `  </foreignObject>\n` +
             `</svg>`;
    }
    case "glass": {
      const cssVal = getGlassCss(settings as GlassSettings);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%">\n` +
             `  <foreignObject width="100%" height="100%">\n` +
             `    <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;display:flex;align-items:center;justify-center;background:#09090b;">\n` +
             `      <div style="width:600px;height:400px;${cssVal.replace(/\n/g, "")}" />\n    </div>\n` +
             `  </foreignObject>\n` +
             `</svg>`;
    }
    case "noise": {
      const cssVal = getNoiseCss(settings as NoiseSettings);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%">\n` +
             `  <foreignObject width="100%" height="100%">\n` +
             `    <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;${cssVal.replace(/\n/g, "")}" />\n` +
             `  </foreignObject>\n` +
             `</svg>`;
    }
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%">\n  <!-- Custom shape placeholder -->\n</svg>`;
  }
}
