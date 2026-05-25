import React, { useRef, useState, useEffect } from "react";
import { CustomizationSettings, LogoAsset } from "../types";
import {
  RotateCcw,
  Sparkles,
  Download,
  Eye,
  Maximize2,
  Minimize2,
  RefreshCw,
  Palette,
  CircleDot,
  Check,
} from "lucide-react";

interface LogoCustomizerProps {
  selectedLogo: LogoAsset;
  settings: CustomizationSettings;
  onChangeSettings: (settings: CustomizationSettings) => void;
  language: "en" | "hinglish";
}

const GRADIENT_PRESETS = [
  { id: "original", name: "Original / Custom", CSS: "" },
  { id: "cyber-neon", name: "Cyber Neon", CSS: "linear-gradient(135deg, #a21caf, #3b82f6)" },
  { id: "sunset-blaze", name: "Sunset Blaze", CSS: "linear-gradient(135deg, #f59e0b, #ef4444, #ec4899)" },
  { id: "emerald-tech", name: "Emerald Tech", CSS: "linear-gradient(135deg, #10b981, #065f46)" },
  { id: "royal-velvet", name: "Royal Velvet", CSS: "linear-gradient(135deg, #4f46e5, #7c3aed, #c084fc)" },
  { id: "dark-abyss", name: "Dark Abyss", CSS: "linear-gradient(135deg, #090d16, #161d2d)" },
];

const FILTERS = [
  { id: "none", name: "Normal", class: "" },
  { id: "bright", name: "Vivid Bright", class: "brightness-125 saturate-110" },
  { id: "grayscale", name: "Classic B&W", class: "grayscale" },
  { id: "retro", name: "Retro Amber", class: "sepia contrast-110 hue-rotate--15 text-amber-900" },
  { id: "cyber", name: "Cyber Glow", class: "hue-rotate-60 brightness-110 saturate-150" },
  { id: "contrast", name: "High Contrast", class: "contrast-150 saturate-125" },
];

export default function LogoCustomizer({
  selectedLogo,
  settings,
  onChangeSettings,
  language,
}: LogoCustomizerProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [canvasFeedBack, setCanvasFeedBack] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Triggering visual safe area
  const [showMask, setShowMask] = useState(true);

  const handleReset = () => {
    onChangeSettings({
      zoom: 1.0,
      rotation: 0,
      filter: "none",
      backgroundColor: selectedLogo.style === "neon" ? "#030712" : "#f8fafc",
      backgroundType: "transparent",
      gradientPreset: "original",
      showStoryRing: true,
      storyRingColor: "instagram",
    });
  };

  const handleDownload = async () => {
    try {
      setDownloading(true);
      setDownloadError(null);
      setCanvasFeedBack(null);

      const canvas = canvasRef.current;
      if (!canvas) throw new Error("Canvas element not loaded");

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not initialize 2D context");

      // Custom high-resolution render (1000 x 1000px for supreme Instagram quality)
      const renderSize = 1000;
      canvas.width = renderSize;
      canvas.height = renderSize;

      // 1. Draw Background
      if (settings.backgroundType === "solid") {
        ctx.fillStyle = settings.backgroundColor;
        ctx.fillRect(0, 0, renderSize, renderSize);
      } else if (settings.backgroundType === "gradient") {
        const selectedPreset = GRADIENT_PRESETS.find((p) => p.id === settings.gradientPreset);
        if (selectedPreset && selectedPreset.id !== "original") {
          // Create gradient structure
          const grad = ctx.createLinearGradient(0, 0, renderSize, renderSize);
          if (selectedPreset.id === "cyber-neon") {
            grad.addColorStop(0, "#a21caf");
            grad.addColorStop(1, "#3b82f6");
          } else if (selectedPreset.id === "sunset-blaze") {
            grad.addColorStop(0, "#f59e0b");
            grad.addColorStop(0.5, "#ef4444");
            grad.addColorStop(1, "#ec4899");
          } else if (selectedPreset.id === "emerald-tech") {
            grad.addColorStop(0, "#10b981");
            grad.addColorStop(1, "#065f46");
          } else if (selectedPreset.id === "royal-velvet") {
            grad.addColorStop(0, "#4f46e5");
            grad.addColorStop(0.5, "#7c3aed");
            grad.addColorStop(1, "#c084fc");
          } else if (selectedPreset.id === "dark-abyss") {
            grad.addColorStop(0, "#090d16");
            grad.addColorStop(1, "#161d2d");
          }
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, renderSize, renderSize);
        } else {
          // Default bg matching preset
          ctx.fillStyle = selectedLogo.style === "neon" ? "#030712" : "#ffffff";
          ctx.fillRect(0, 0, renderSize, renderSize);
        }
      } else {
        // Transparent or Default selected logo background
        ctx.fillStyle = selectedLogo.style === "neon" ? "#090d16" : "#ffffff";
        ctx.fillRect(0, 0, renderSize, renderSize);
      }

      // 2. Load the image safely using CORS allowance
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = selectedLogo.url;

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Could not fetch the source logo asset"));
      });

      // 3. Draw image with Zoom, Position & Rotation values
      ctx.save();
      ctx.translate(renderSize / 2, renderSize / 2);
      ctx.rotate((settings.rotation * Math.PI) / 180);

      // Applies Visual Filter manually onto canvas pixels if chosen
      if (settings.filter === "grayscale") {
        ctx.filter = "grayscale(100%)";
      } else if (settings.filter === "bright") {
        ctx.filter = "brightness(1.25) saturate(1.1)";
      } else if (settings.filter === "retro") {
        ctx.filter = "sepia(70%) contrast(1.1) brightness(0.95)";
      } else if (settings.filter === "cyber") {
        ctx.filter = "hue-rotate(60deg) brightness(1.1) saturate(1.5)";
      } else if (settings.filter === "contrast") {
        ctx.filter = "contrast(1.5) saturate(1.25)";
      }

      const drawWidth = renderSize * settings.zoom;
      const drawHeight = renderSize * settings.zoom;

      ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      ctx.restore();

      // 4. Optionally draw Story Ring directly on the downloaded high-res model if enabled
      if (settings.showStoryRing && settings.storyRingColor !== "none") {
        ctx.save();
        ctx.lineWidth = 14;

        if (settings.storyRingColor === "instagram") {
          const stGrad = ctx.createLinearGradient(0, renderSize, renderSize, 0);
          stGrad.addColorStop(0, "#f9ce34");
          stGrad.addColorStop(0.5, "#ee2a7b");
          stGrad.addColorStop(1, "#6228d7");
          ctx.strokeStyle = stGrad;
        } else if (settings.storyRingColor === "cyan-magenta") {
          const stGrad = ctx.createLinearGradient(0, 0, renderSize, renderSize);
          stGrad.addColorStop(0, "#06b6d4");
          stGrad.addColorStop(1, "#d946ef");
          ctx.strokeStyle = stGrad;
        } else if (settings.storyRingColor === "emerald") {
          ctx.strokeStyle = "#10b981";
        }

        ctx.beginPath();
        ctx.arc(renderSize / 2, renderSize / 2, renderSize / 2 - 18, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.restore();
      }

      // Convert to downloadable png url
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `webzyo_instagram_logo_${settings.filter}_${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      setCanvasFeedBack(language === "en" ? "Logo downloaded successfully!" : "Logo phone me save ho gya!");
      setTimeout(() => setCanvasFeedBack(null), 4000);
    } catch (e: any) {
      console.error(e);
      setDownloadError(e.message || "Failed to compile background operations");
    } finally {
      setDownloading(false);
    }
  };

  // Helper utility for preview style inside JSX
  const getFilterCSSClass = () => {
    const matched = FILTERS.find((f) => f.id === settings.filter);
    return matched ? matched.class : "";
  };

  const getBackgroundStyles = (): React.CSSProperties => {
    if (settings.backgroundType === "solid") {
      return { backgroundColor: settings.backgroundColor };
    }
    if (settings.backgroundType === "gradient") {
      const preset = GRADIENT_PRESETS.find((p) => p.id === settings.gradientPreset);
      if (preset && preset.CSS) {
        return { backgroundImage: preset.CSS };
      }
    }
    // Transparent / original layout
    return { backgroundColor: selectedLogo.style === "neon" ? "#090d16" : "#ffffff" };
  };

  const getStoryRingClass = () => {
    if (!settings.showStoryRing || settings.storyRingColor === "none") return "border-transparent";
    if (settings.storyRingColor === "instagram") {
      return "bg-gradient-to-tr from-amber-400 via-pink-500 to-violet-600 p-[3px]";
    }
    if (settings.storyRingColor === "cyan-magenta") {
      return "bg-gradient-to-tr from-cyan-400 via-purple-500 to-fuchsia-500 p-[3px]";
    }
    if (settings.storyRingColor === "emerald") {
      return "bg-emerald-500 p-[3px]";
    }
    return "border-transparent";
  };

  return (
    <div className="bg-[#111111] rounded-3xl border border-white/5 p-6 shadow-xl flex flex-col gap-6 lg:h-full justify-between relative overflow-hidden">
      {/* Hidden high-res canvas for download process */}
      <canvas ref={canvasRef} className="hidden" />

      <div>
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-heading font-bold tracking-tight text-white">
              {language === "en" ? "Brand Customizer" : "Customize Karein"}
            </h2>
            <p className="text-sm text-white/40 mt-0.5">
              {language === "en"
                ? "Prepare and edit your avatar canvas"
                : "Instagram avatar canvas ko set aur edit karein"}
            </p>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/5 text-white/90 rounded-xl text-xs font-semibold border border-white/10 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {language === "en" ? "Reset" : "Reset Karein"}
          </button>
        </div>

        {/* Live Profile Picture Preview Center */}
        <div className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-3xl">
          <div className="relative">
            {/* Story Ring Wrapper */}
            <div className={`rounded-full transition-all duration-300 ${getStoryRingClass()}`}>
              <div className="p-1 bg-[#111] rounded-full">
                {/* Image Frame */}
                <div
                  id="canvas-mask-preview"
                  style={getBackgroundStyles()}
                  className={`w-40 h-40 max-w-full rounded-full overflow-hidden relative flex items-center justify-center transition-all duration-300 ${
                    showMask ? "ring-2 ring-indigo-500 ring-offset-2 ring-offset-[#111]" : ""
                  }`}
                >
                  <img
                    src={selectedLogo.url}
                    alt="Active Customised Webzyo Emblem"
                    referrerPolicy="no-referrer"
                    style={{
                      transform: `scale(${settings.zoom}) rotate(${settings.rotation}deg)`,
                      transition: "transform 0.1s ease-out",
                    }}
                    className={`w-full h-full object-contain max-w-[85%] max-h-[85%] rounded-lg transition-transform ${getFilterCSSClass()}`}
                  />

                  {/* Circle Mask Overlay to simulate Instagram Crop */}
                  {showMask && (
                    <div className="absolute inset-0 border-[16px] border-[#0A0A0A]/70 pointer-events-none rounded-full flex items-center justify-center">
                      <div className="border border-dashed border-white/20 w-full h-full rounded-full" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Customizer Preview Status label */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[10px] uppercase tracking-wider font-mono font-bold px-2.5 py-0.5 rounded-full shadow-md">
              {language === "en" ? "Safe Area Active" : "Safe Zone View"}
            </div>
          </div>

          {/* Quick preview tools */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => setShowMask(!showMask)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                showMask
                  ? "bg-white text-black font-semibold shadow-md"
                  : "bg-white/5 border border-white/10 text-white/80 hover:bg-white/10"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {showMask
                ? language === "en"
                  ? "Hide Instagram Circle Crop"
                  : "Round Crop Hatayein"
                : language === "en"
                  ? "Show Instagram Circle Crop"
                  : "Round Crop Dekhein"}
            </button>
          </div>
        </div>

        {/* Control Sliders */}
        <div className="mt-6 space-y-4">
          {/* Zoom Control */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-heading font-semibold text-white/60 flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-white/30" />
                {language === "en" ? "Logo Scale / Zoom" : "Logo Size / Zoom"}
              </label>
              <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                {Math.round(settings.zoom * 100)}%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Minimize2 className="w-4 h-4 text-white/30" />
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.05"
                value={settings.zoom}
                onChange={(e) =>
                  onChangeSettings({ ...settings, zoom: parseFloat(e.target.value) })
                }
                className="w-full accent-indigo-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
              <Maximize2 className="w-4 h-4 text-white/30" />
            </div>
          </div>

          {/* Rotation Control */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-heading font-semibold text-white/60 flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-white/30" />
                {language === "en" ? "Rotation angle" : "Rotate Karein"}
              </label>
              <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                {settings.rotation}°
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={settings.rotation}
              onChange={(e) => onChangeSettings({ ...settings, rotation: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
            />
          </div>

          {/* Background Type & Color Selection */}
          <div className="border-t border-white/5 pt-4">
            <h3 className="text-xs font-heading font-bold text-white/85 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-white/30" />
              {language === "en" ? "Background Fill" : "Background Style"}
            </h3>
            <div className="flex gap-2 mb-3">
              {(["transparent", "solid", "gradient"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() =>
                    onChangeSettings({
                      ...settings,
                      backgroundType: type,
                      // Ensure coherent default colors on selection
                      backgroundColor:
                        type === "solid" && settings.backgroundColor === "transparent"
                          ? "#030712"
                          : settings.backgroundColor,
                    })
                  }
                  className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all ${
                    settings.backgroundType === type
                      ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                      : "bg-[#141414] border-white/5 text-white/40 hover:bg-white/5"
                  }`}
                >
                  {type === "transparent" && (language === "en" ? "Original" : "Original")}
                  {type === "solid" && (language === "en" ? "Solid" : "Solid Rang")}
                  {type === "gradient" && (language === "en" ? "Gradient" : "Gradient Style")}
                </button>
              ))}
            </div>

            {/* Sub options based on selection */}
            {settings.backgroundType === "solid" && (
              <div className="flex items-center gap-3 bg-black/40 p-2.5 rounded-2xl border border-white/5">
                <input
                  type="color"
                  value={settings.backgroundColor === "transparent" ? "#030712" : settings.backgroundColor}
                  onChange={(e) =>
                    onChangeSettings({
                      ...settings,
                      backgroundColor: e.target.value,
                    })
                  }
                  className="w-9 h-9 rounded-xl border border-white/10 cursor-pointer overflow-hidden bg-transparent"
                />
                <div>
                  <div className="text-[10px] text-white/30 font-mono">Solid color hex</div>
                  <div className="text-xs font-mono font-bold text-white/90">
                    {settings.backgroundColor}
                  </div>
                </div>
              </div>
            )}

            {settings.backgroundType === "gradient" && (
              <div className="grid grid-cols-3 gap-2">
                {GRADIENT_PRESETS.filter((p) => p.id !== "original").map((preset) => {
                  const isActive = settings.gradientPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() =>
                        onChangeSettings({
                          ...settings,
                          gradientPreset: preset.id,
                        })
                      }
                      style={{ backgroundImage: preset.CSS }}
                      className={`h-10 rounded-xl relative overflow-hidden flex items-center justify-center shadow-inner hover:scale-102 transition-transform ${
                        isActive ? "ring-2 ring-indigo-500 ring-offset-2 ring-offset-[#111]" : ""
                      }`}
                      title={preset.name}
                    >
                      {isActive && (
                        <div className="bg-white/90 rounded-full p-0.5 text-black">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Visual Filters Selector */}
          <div className="border-t border-white/5 pt-4">
            <h3 className="text-xs font-heading font-bold text-white/85 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-white/30" />
              {language === "en" ? "Photo Filters" : "Visual Filters"}
            </h3>
            <div className="grid grid-cols-3 gap-1.5">
              {FILTERS.map((f) => {
                const isSelected = settings.filter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => onChangeSettings({ ...settings, filter: f.id as any })}
                    className={`py-1.5 px-1 rounded-xl text-[10px] font-semibold border text-center transition-all ${
                      isSelected
                        ? "bg-indigo-500 border-indigo-600 text-white shadow-md shadow-indigo-500/10"
                        : "bg-[#141414] border-white/5 text-white/40 hover:bg-white/5"
                    }`}
                  >
                    {f.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instagram Story Ring Simulator */}
          <div className="border-t border-white/5 pt-4">
            <h3 className="text-xs font-heading font-bold text-white/85 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <CircleDot className="w-3.5 h-3.5 text-white/30" />
              {language === "en" ? "Instagram Story Ring" : "Insta Story Ring Effect"}
            </h3>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <label className="text-xs text-white/40 font-semibold">Show Ring:</label>
                <input
                  type="checkbox"
                  checked={settings.showStoryRing}
                  onChange={(e) => onChangeSettings({ ...settings, showStoryRing: e.target.checked })}
                  className="w-4 h-4 accent-indigo-500 rounded cursor-pointer bg-white/5 border border-white/5"
                />
              </div>
              {settings.showStoryRing && (
                <div className="flex gap-1.5">
                  {(["instagram", "cyan-magenta", "emerald", "none"] as const).map((color) => {
                    const active = settings.storyRingColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => onChangeSettings({ ...settings, storyRingColor: color })}
                        className={`text-[9.5px] font-bold tracking-wider font-mono uppercase px-2.5 py-1 rounded-lg border transition-all ${
                          active
                            ? "bg-indigo-500 border-indigo-600 text-white"
                            : "bg-[#141414] border-white/5 text-white/30 hover:bg-[#1a1a1a]"
                        }`}
                      >
                        {color === "instagram" && "Multi"}
                        {color === "cyan-magenta" && "Neon"}
                        {color === "emerald" && "Green"}
                        {color === "none" && "Off"}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compile and Download Button */}
      <div className="border-t border-white/5 pt-5 mt-6 relative">
        {canvasFeedBack && (
          <div className="mb-3 p-2.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-medium text-center animate-pulse">
            🎉 {canvasFeedBack}
          </div>
        )}
        {downloadError && (
          <div className="mb-3 p-2.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl text-xs font-medium text-center">
            ❌ {downloadError}
          </div>
        )}

        <button
          onClick={handleDownload}
          disabled={downloading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 px-4 rounded-xl font-heading font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/10 disabled:opacity-50 transition-all cursor-pointer"
        >
          <Download className={`w-4 h-4 ${downloading ? "animate-spin" : ""}`} />
          {downloading
            ? language === "en"
              ? "Compiling high-res PNG..."
              : "High-Res PNG Bnn rha h..."
            : language === "en"
              ? "Download High-Res 1000px PNG"
              : "High-Res PNG Download Karein"}
        </button>
      </div>
    </div>
  );
}
