import React, { useState } from "react";
import { Check, Copy, Palette, Sparkles, AlertCircle, BookOpen, Share2 } from "lucide-react";

interface BrandIdentityProps {
  language: "en" | "hinglish";
}

const BRAND_COLORS = [
  { name: "Cyber Purple", hex: "#7C3AED", use: "Primary Branding & Accent Lights" },
  { name: "Electric Blue", hex: "#3B82F6", use: "Call-to-Action Buttons & Links" },
  { name: "Dark Indigo", hex: "#0F172A", use: "App background & Dark Theme body" },
  { name: "Pure Neon fuchsia", hex: "#EC4899", use: "Story Glow & Highlights Borders" },
  { name: "Clean Slate", hex: "#F8FAFC", use: "Light Theme contrast background" },
];

const COPYABLE_HASHTAGS = [
  "#webdesign",
  "#websitedesigner",
  "#uiux",
  "#webzyo",
  "#webdeveloper",
  "#logodesign",
  "#freelancedesigner",
  "#websiteagency",
  "#wordpressdesign",
  "#instagrambranding",
  "#webdesignagency",
  "#brandidentity",
  "#startupbranding",
  "#creativeagency",
];

export default function BrandIdentity({ language }: BrandIdentityProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [copiedHashtags, setCopiedHashtags] = useState(false);

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const handleCopyHashtags = () => {
    navigator.clipboard.writeText(COPYABLE_HASHTAGS.join(" "));
    setCopiedHashtags(true);
    setTimeout(() => setCopiedHashtags(false), 2000);
  };

  return (
    <div className="bg-[#111111] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-xl space-y-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 blur-3xl pointer-events-none rounded-full" />

      {/* 1. Color System Palette */}
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-heading font-bold text-white">
            {language === "en" ? "Webzyo Brand Color Palette" : "Color Palette Systems"}
          </h2>
        </div>
        <p className="text-xs text-white/40 mb-5 leading-relaxed">
          {language === "en"
            ? "Configure these HEX values in your web developments or custom UI graphics to build a highly coherent brand."
            : "In Hex values ka use apne web app design aur UI interfaces me kijiye taaki aapki branding highly professional lage."}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {BRAND_COLORS.map((color) => {
            const isCopied = copiedColor === color.hex;
            return (
              <button
                key={color.hex}
                onClick={() => handleCopyColor(color.hex)}
                className="group p-3 rounded-2xl border border-white/5 bg-white/5 text-left hover:border-indigo-500/30 hover:bg-white/10 transition-all flex flex-col justify-between"
              >
                <div
                  style={{ backgroundColor: color.hex }}
                  className="w-full h-12 rounded-xl mb-3 shadow-inner group-hover:scale-102 transition-transform"
                />
                <div className="flex items-center justify-between">
                  <span className="font-heading font-semibold text-white/90 text-xs truncate">{color.name}</span>
                  {isCopied ? (
                    <span className="text-[10px] text-emerald-400 font-bold shrink-0">Copied!</span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-white/30 group-hover:text-white/60 transition-colors" />
                  )}
                </div>
                <code className="text-[10px] text-indigo-400 font-bold font-mono mt-1 bg-indigo-500/10 px-1.5 py-0.5 rounded w-max">{color.hex}</code>
                <span className="text-[9.5px] text-white/40 mt-1.5 line-clamp-1">{color.use}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Optimized Bio & Marketing Vault */}
      <div className="border-t border-white/5 pt-6 relative">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-heading font-bold text-white">
            {language === "en" ? "High-Converting Bio Templates" : "Lead Generating Bio Templates"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Template A */}
          <div className="p-4 bg-black/30 rounded-2xl border border-white/5">
            <span className="text-[10px] font-mono uppercase tracking-wider bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-semibold">
              Option 1: Authority & Design Niche
            </span>
            <blockquote className="mt-3.5 text-xs text-white/80 font-mono whitespace-pre-wrap leading-relaxed select-all">
              {`✨ Webzyo | Premium Website Designer
🚀 Converting your code into visual masterpiece 
💡 Custom UI/UX, Webflow & React Development
👇 Launch your modern web project today!
📅 calendly.com/webzyo`}
            </blockquote>
          </div>

          {/* Template B */}
          <div className="p-4 bg-black/30 rounded-2xl border border-white/5">
            <span className="text-[10px] font-mono uppercase tracking-wider bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 px-2.5 py-0.5 rounded-full font-semibold">
              Option 2: Result-Focused (Hinglish Accent)
            </span>
            <blockquote className="mt-3.5 text-xs text-white/80 font-mono whitespace-pre-wrap leading-relaxed select-all">
              {`💻 Webzyo — High-Performance Web Studio
📈 Startup aur Businesses ke liye premium website design.
🎯 10x conversions visual psychology se!
🔥 Free design audit ke liye DM karein!
✉️ team@webzyo.com`}
            </blockquote>
          </div>
        </div>
      </div>

      {/* 3. Instagram Visibility Hashtags Vault */}
      <div className="border-t border-white/5 pt-6 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-heading font-bold text-white">
              {language === "en" ? "Instagram Hashtag Niche Vault" : "Web Niche Hashtags Vault"}
            </h2>
          </div>
          <button
            onClick={handleCopyHashtags}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all outline-none ${
              copiedHashtags ? "bg-emerald-600 text-white shadow-lg" : "bg-white/10 hover:bg-white/15 border border-white/5 text-white"
            }`}
          >
            {copiedHashtags ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedHashtags ? "Copied!" : "Copy Vault"}
          </button>
        </div>
        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-xs font-mono text-white/70 leading-relaxed flex flex-wrap gap-1.5">
          {COPYABLE_HASHTAGS.map((tag) => (
            <span key={tag} className="hover:text-indigo-400 cursor-pointer transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 4. Insta Launch Checklist */}
      <div className="border-t border-white/5 pt-6 relative">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          <h2 className="text-base font-heading font-bold text-white">
            {language === "en"
              ? "Insta Launch Strategy Checklists"
              : "Instagram Profile Set-Up Blueprint"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-white/60 space-y-1">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="p-1 px-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-lg font-mono font-bold text-[10px] shrink-0">
                01
              </span>
              <div>
                <p className="font-heading font-semibold text-white/95">
                  {language === "en" ? "Circle Crop Check" : "Circular Safe Boundary Ensure Karein"}
                </p>
                <p className="text-white/40 mt-1 text-[11px] leading-relaxed">
                  {language === "en"
                    ? "Verify the avatar looks bold even in minute smartphone icons. The Neon Cyber option features distinct highlights!"
                    : "Logo ko zoom controls se handle karein aur ensure karein ki content safe green lines ke andar centered ho."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="p-1 px-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-lg font-mono font-bold text-[10px] shrink-0">
                02
              </span>
              <div>
                <p className="font-heading font-semibold text-white/95">
                  {language === "en" ? "Interactive Highlights" : "Consistent Story Highlights"}
                </p>
                <p className="text-white/40 mt-1 text-[11px] leading-relaxed">
                  {language === "en"
                    ? "Upload consistent solid-pattern covers for highlights like: Portfolio, Services, Tech-stack, Testimonials."
                    : "Apne highlights ke cover icons ke liye hamare Solid Palette (Cyber Purple) ka use karein consistent theme ke liye."}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 !mt-0">
            <div className="flex items-start gap-3">
              <span className="p-1 px-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-lg font-mono font-bold text-[10px] shrink-0">
                03
              </span>
              <div>
                <p className="font-heading font-semibold text-white/95">
                  {language === "en" ? "Consistent Content Grid" : "Interactive Mockup Grid Posts"}
                </p>
                <p className="text-white/40 mt-1 text-[11px] leading-relaxed">
                  {language === "en"
                    ? "Alternate post styles: Laptop design showroom, custom coding widgets, and client testimonials inside slides."
                    : "Post me grid balance banayein. Ek post premium mockups ki, dusri software tips ki aur teesri testimonial reviews ki."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="p-1 px-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-lg font-mono font-bold text-[10px] shrink-0">
                04
              </span>
              <div>
                <p className="font-heading font-semibold text-white/95">
                  {language === "en" ? "Instagram Bio Call-To-Action" : "Clear Call to Action Bio Link"}
                </p>
                <p className="text-white/40 mt-1 text-[11px] leading-relaxed">
                  {language === "en"
                    ? "Never keep personal URL profiles empty. Connect to Calendly or a premium link directory like Linktree."
                    : "Apne profile URL me direct appointment setting Calendly link ya portfolio web page add karein."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
