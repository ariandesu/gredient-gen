"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "../components/studio/sidebar";
import Preview from "../components/studio/preview";
import Controls from "../components/studio/controls";
import Export from "../components/studio/export";

// Generator Imports
import GradientPreview from "../components/generators/gradient";
import GradientControls from "../components/generators/gradient/controls";
import MeshPreview from "../components/generators/mesh";
import MeshControls from "../components/generators/mesh/controls";
import GlassPreview from "../components/generators/glass";
import GlassControls from "../components/generators/glass/controls";
import NoisePreview from "../components/generators/noise";
import NoiseControls from "../components/generators/noise/controls";
import AuroraPreview from "../components/generators/aurora";
import AuroraControls from "../components/generators/aurora/controls";
import BlobPreview from "../components/generators/blob";
import BlobControls from "../components/generators/blob/controls";

// Types & Helpers
import { 
  ToolType, 
  GradientSettings, 
  MeshSettings, 
  GlassSettings, 
  NoiseSettings, 
  AuroraSettings, 
  BlobSettings,
  Preset
} from "../types";
import { 
  getGradientCss, 
  getMeshCss, 
  getGlassCss, 
  getNoiseCss, 
  getAuroraCss, 
  getBlobCss,
  getTailwindCode,
  getSvgCode
} from "../lib/export-helpers";

// Default Initial States
const defaultGradient: GradientSettings = {
  type: "linear",
  angle: 135,
  repeating: false,
  shape: "circle",
  xPosition: 50,
  yPosition: 50,
  stops: [
    { id: "1", color: "#6366f1", position: 0, opacity: 1 },
    { id: "2", color: "#8b5cf6", position: 50, opacity: 1 },
    { id: "3", color: "#ec4899", position: 100, opacity: 1 },
  ],
};

const defaultMesh: MeshSettings = {
  backgroundColor: "#09090b",
  blur: 60,
  nodes: [
    { id: "1", color: "#6366f1", x: 20, y: 35, size: 40 },
    { id: "2", color: "#8b5cf6", x: 80, y: 25, size: 45 },
    { id: "3", color: "#ec4899", x: 30, y: 75, size: 50 },
    { id: "4", color: "#06b6d4", x: 75, y: 70, size: 35 },
  ],
};

const defaultGlass: GlassSettings = {
  bgColor: "#ffffff",
  opacity: 0.12,
  blur: 20,
  borderWidth: 1,
  borderColor: "#ffffff",
  borderOpacity: 0.2,
  borderRadius: 24,
  boxShadowIntensity: 0.25,
  boxShadowColor: "#000000",
};

const defaultNoise: NoiseSettings = {
  bgColor: "#09090b",
  noiseOpacity: 0.08,
  noiseSize: 1.5,
  isColorNoise: false,
};

const defaultAurora: AuroraSettings = {
  colors: ["#6366f1", "#8b5cf6", "#ec4899", "#06b6d4"],
  speed: 4,
  blur: 60,
};

const defaultBlob: BlobSettings = {
  color1: "#6366f1",
  color2: "#ec4899",
  isGradient: true,
  gradientAngle: 45,
  complexity: 6,
  contrast: 0.4,
  seed: 42,
  animate: true,
  speed: 3,
};

export default function StudioPage() {
  const [activeTool, setActiveTool] = useState<ToolType>("gradient");

  // Generator states
  const [gradientSettings, setGradientSettings] = useState<GradientSettings>(defaultGradient);
  const [meshSettings, setMeshSettings] = useState<MeshSettings>(defaultMesh);
  const [glassSettings, setGlassSettings] = useState<GlassSettings>(defaultGlass);
  const [noiseSettings, setNoiseSettings] = useState<NoiseSettings>(defaultNoise);
  const [auroraSettings, setAuroraSettings] = useState<AuroraSettings>(defaultAurora);
  const [blobSettings, setBlobSettings] = useState<BlobSettings>(defaultBlob);

  // Focus targets
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Play animations
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  // Sync animation states when tool changes
  const isAnimated = activeTool === "aurora" || (activeTool === "blob" && blobSettings.animate);

  const getActiveSettings = () => {
    switch (activeTool) {
      case "gradient": return gradientSettings;
      case "mesh": return meshSettings;
      case "glass": return glassSettings;
      case "noise": return noiseSettings;
      case "aurora": return auroraSettings;
      case "blob": return blobSettings;
    }
  };

  const handleApplyPreset = (preset: Preset) => {
    setGradientSettings(preset.gradient);
    setMeshSettings(preset.mesh);
    setGlassSettings(preset.glass);
    setNoiseSettings(preset.noise);
    setAuroraSettings(preset.aurora);
    setBlobSettings(preset.blob);
  };

  const handleResetTool = () => {
    switch (activeTool) {
      case "gradient":
        setGradientSettings(defaultGradient);
        setSelectedStopId(defaultGradient.stops[0].id);
        break;
      case "mesh":
        setMeshSettings(defaultMesh);
        setSelectedNodeId(defaultMesh.nodes[0].id);
        break;
      case "glass":
        setGlassSettings(defaultGlass);
        break;
      case "noise":
        setNoiseSettings(defaultNoise);
        break;
      case "aurora":
        setAuroraSettings(defaultAurora);
        break;
      case "blob":
        setBlobSettings(defaultBlob);
        break;
    }
  };

  const handleRefreshBlobSeed = () => {
    if (activeTool === "blob") {
      setBlobSettings(prev => ({ ...prev, seed: Math.round(Math.random() * 10000) }));
    }
  };

  // Compile export codes
  const cssCode = (() => {
    switch (activeTool) {
      case "gradient": return `background: ${getGradientCss(gradientSettings)};`;
      case "mesh": return getMeshCss(meshSettings);
      case "glass": return getGlassCss(glassSettings);
      case "noise": return getNoiseCss(noiseSettings);
      case "aurora": return getAuroraCss(auroraSettings);
      case "blob": return getBlobCss(blobSettings);
    }
  })();

  const tailwindCode = getTailwindCode(activeTool, getActiveSettings());
  const svgCode = getSvgCode(activeTool, getActiveSettings());
  const jsonCode = JSON.stringify({ tool: activeTool, settings: getActiveSettings() }, null, 2);

  // High-Resolution Image Exporter (SVG to 1920x1080 Canvas)
  const handleDownloadImage = (format: "png" | "jpg") => {
    const svgString = getSvgCode(activeTool, getActiveSettings());
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);
    
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1920;
      canvas.height = 1080;
      const context = canvas.getContext("2d");
      
      if (context) {
        if (format === "jpg") {
          // Fill background for JPG so it isn't transparent black
          context.fillStyle = "#09090b";
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(image, 0, 0, 1920, 1080);
        
        const dataURL = canvas.toDataURL(format === "png" ? "image/png" : "image/jpeg", 1.0);
        
        // Trigger download trigger
        const downloadLink = document.createElement("a");
        downloadLink.href = dataURL;
        downloadLink.download = `gradientforge-${activeTool}-${Date.now()}.${format}`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
      URL.revokeObjectURL(blobURL);
    };
    image.src = blobURL;
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#030303]">
      {/* Sidebar Tool Nav & Presets */}
      <Sidebar
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        onApplyPreset={handleApplyPreset}
      />

      {/* Main Canvas Workspace */}
      <Preview
        onRefresh={activeTool === "blob" ? handleRefreshBlobSeed : undefined}
        isAnimated={isAnimated}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      >
        {activeTool === "gradient" && (
          <GradientPreview settings={gradientSettings} />
        )}
        {activeTool === "mesh" && (
          <MeshPreview 
            settings={meshSettings} 
            onChange={setMeshSettings}
            selectedNodeId={selectedNodeId}
            setSelectedNodeId={setSelectedNodeId}
          />
        )}
        {activeTool === "glass" && (
          <GlassPreview settings={glassSettings} />
        )}
        {activeTool === "noise" && (
          <NoisePreview settings={noiseSettings} />
        )}
        {activeTool === "aurora" && (
          <AuroraPreview settings={auroraSettings} isPlaying={isPlaying} />
        )}
        {activeTool === "blob" && (
          <BlobPreview settings={blobSettings} isPlaying={isPlaying} />
        )}
      </Preview>

      {/* Settings Control Sidebar */}
      <Controls
        activeTool={activeTool}
        onExportClick={() => setIsExportOpen(true)}
        onReset={handleResetTool}
      >
        {activeTool === "gradient" && (
          <GradientControls
            settings={gradientSettings}
            onChange={setGradientSettings}
            selectedStopId={selectedStopId}
            setSelectedStopId={setSelectedStopId}
          />
        )}
        {activeTool === "mesh" && (
          <MeshControls
            settings={meshSettings}
            onChange={setMeshSettings}
            selectedNodeId={selectedNodeId}
            setSelectedNodeId={setSelectedNodeId}
          />
        )}
        {activeTool === "glass" && (
          <GlassControls
            settings={glassSettings}
            onChange={setGlassSettings}
          />
        )}
        {activeTool === "noise" && (
          <NoiseControls
            settings={noiseSettings}
            onChange={setNoiseSettings}
          />
        )}
        {activeTool === "aurora" && (
          <AuroraControls
            settings={auroraSettings}
            onChange={setAuroraSettings}
          />
        )}
        {activeTool === "blob" && (
          <BlobControls
            settings={blobSettings}
            onChange={setBlobSettings}
          />
        )}
      </Controls>

      {/* Export Codes & Asset Download Panel */}
      <Export
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        cssCode={cssCode}
        tailwindCode={tailwindCode}
        svgCode={svgCode}
        jsonCode={jsonCode}
        onDownloadImage={handleDownloadImage}
      />
    </div>
  );
}
