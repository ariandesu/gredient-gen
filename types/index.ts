export type ToolType = "gradient" | "mesh" | "glass" | "noise" | "aurora" | "blob";

export interface ColorStop {
  id: string;
  color: string; // HEX format
  position: number; // 0 to 100
  opacity: number; // 0 to 1
}

export type GradientType = "linear" | "radial" | "conic";

export interface GradientSettings {
  type: GradientType;
  angle: number; // 0 to 360 (for linear)
  stops: ColorStop[];
  repeating: boolean;
  shape: "circle" | "ellipse"; // for radial
  xPosition: number; // 0 to 100 (for radial center)
  yPosition: number; // 0 to 100 (for radial center)
  easing?: number; // 0 to 100 (color smoothing bend)
  skew?: number; // -45 to 45 (spatial slant bend)
}

export interface MeshNode {
  id: string;
  color: string;
  x: number; // 0 to 100
  y: number; // 0 to 100
  size: number; // percentage radius
}

export interface MeshSettings {
  nodes: MeshNode[];
  backgroundColor: string;
  blur: number; // 10 to 100 px
}

export interface GlassSettings {
  bgColor: string;
  opacity: number; // 0 to 1
  blur: number; // 0 to 40
  borderWidth: number; // 0 to 10
  borderColor: string;
  borderOpacity: number; // 0 to 1
  borderRadius: number; // 0 to 60
  boxShadowIntensity: number; // 0 to 1
  boxShadowColor: string;
}

export interface NoiseSettings {
  bgColor: string;
  noiseOpacity: number; // 0 to 1
  noiseSize: number; // 1 to 5 (pixelation level)
  isColorNoise: boolean;
}

export interface AuroraSettings {
  colors: string[]; // 3-5 colors
  speed: number; // 1 to 10
  blur: number; // 10 to 120
}

export interface BlobSettings {
  color1: string;
  color2: string;
  isGradient: boolean;
  gradientAngle: number;
  complexity: number; // 3 to 10 (edge count)
  contrast: number; // 0.1 to 0.9 (spikiness)
  seed: number;
  animate: boolean;
  speed: number;
}

export interface Preset {
  name: string;
  category: "sunset" | "cyberpunk" | "neon" | "luxury" | "pastel" | "dark";
  gradient: GradientSettings;
  mesh: MeshSettings;
  glass: GlassSettings;
  noise: NoiseSettings;
  aurora: AuroraSettings;
  blob: BlobSettings;
}
