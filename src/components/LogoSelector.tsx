import React from "react";
import { LogoAsset } from "../types";
import { Check, Sparkles, Layout, Palette } from "lucide-react";

interface LogoSelectorProps {
  logos: LogoAsset[];
  selectedLogoId: string;
  onSelectLogo: (id: string) => void;
  language: "en" | "hinglish";
}

export default function LogoSelector({
  logos,
  selectedLogoId,
  onSelectLogo,
  language,
}: LogoSelectorProps) {
  return (
    <div className="bg-[#111111] rounded-3xl border border-white/5 p-6 shadow-xl relative overflow-hidden">
      {/* Decorative subtle background gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-2xl pointer-events-none rounded-full" />

      <div className="flex items-center justify-between mb-6 relative">
        <div>
          <h2 className="text-xl font-heading font-bold tracking-tight text-white">
            {language === "en" ? "Select Logo Variant" : "Logo Variant Select Karein"}
          </h2>
          <p className="text-sm text-white/40 mt-1">
            {language === "en"
              ? "Choose an AI-generated brand mark for Webzyo"
              : "Webzyo ke liye ek high-quality logo style choose karein"}
          </p>
        </div>
        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-medium font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          AI Generated
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {logos.map((logo) => {
          const isSelected = logo.id === selectedLogoId;
          const isDarkLogo = logo.style === "neon";

          return (
            <button
              key={logo.id}
              onClick={() => onSelectLogo(logo.id)}
              className={`group relative text-left rounded-2xl overflow-hidden transition-all duration-300 border focus:outline-none ${
                isSelected
                  ? "border-indigo-500 bg-[#161616] ring-4 ring-indigo-500/10 shadow-lg shadow-black/80"
                  : "border-white/5 bg-[#141414] hover:border-white/20 hover:bg-[#181818] hover:shadow-md"
              }`}
            >
              {/* Image Preview Container */}
              <div
                className={`aspect-square relative flex items-center justify-center p-4 overflow-hidden transition-colors duration-300 ${
                  isDarkLogo ? "bg-slate-950" : "bg-[#1C1C1E]"
                }`}
              >
                <img
                  src={logo.url}
                  alt={logo.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain max-w-[200px] max-h-[200px] rounded-xl group-hover:scale-105 transition-transform duration-500 shadow-xl"
                />

                {/* Selected Checklist Indicator */}
                {isSelected ? (
                  <div className="absolute top-3 right-3 bg-indigo-500 text-white p-1.5 rounded-full shadow-lg border border-white/15 animate-in fade-in zoom-in-50 duration-200">
                    <Check className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white text-xs px-2.5 py-1 rounded-full border border-white/5 backdrop-blur-md">
                    {language === "en" ? "Set Active" : "Select"}
                  </div>
                )}

                {/* Badge specifying Style */}
                <div className="absolute bottom-3 left-3 bg-black/80 text-white text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-md border border-white/5 backdrop-blur-md flex items-center gap-1">
                  {isDarkLogo ? (
                    <>
                      <Palette className="w-3 h-3 text-fuchsia-400" />
                      Cyber Neon
                    </>
                  ) : (
                    <>
                      <Layout className="w-3 h-3 text-cyan-400" />
                      Minimal Light
                    </>
                  )}
                </div>
              </div>

              {/* Text info */}
              <div className="p-4 bg-black/20 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-semibold text-white/90 text-sm">{logo.name}</h3>
                  <span className="text-xs font-mono text-white/40">
                    {logo.style === "neon" ? "Dark Mode" : "Light Mode"}
                  </span>
                </div>
                <p className="text-xs text-white/60 mt-1.5 line-clamp-2 leading-relaxed">
                  {logo.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 p-4 bg-white/5 rounded-2xl border border-dashed border-white/10 flex items-start gap-3">
        <div className="p-2 bg-indigo-500/15 text-indigo-400 rounded-xl shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-heading font-semibold text-white/95">
            {language === "en" ? "Designing for Instagram Tips" : "Instagram Profile Optimization Tip"}
          </h4>
          <p className="text-xs text-white/40 mt-1 leading-relaxed">
            {language === "en"
              ? "Instagram crops your profile picture to a circle. We've optimized both logos with absolute centered margins so no text or graphics will get cut off!"
              : "Instagram profile pic round form me crop hoti hai. Dono logo ko perfectly centered design kiya gya hai taaki Instagram circular outline me kuch bhi cut na ho!"}
          </p>
        </div>
      </div>
    </div>
  );
}
