import React, { useState } from "react";
import LogoSelector from "./components/LogoSelector";
import LogoCustomizer from "./components/LogoCustomizer";
import InstagramMockup from "./components/InstagramMockup";
import BrandIdentity from "./components/BrandIdentity";
import {
  LogoAsset,
  CustomizationSettings,
  InstagramProfile,
  InstagramPost,
} from "./types";
import { Sparkles, Globe, Palette, Compass, Instagram, ShieldCheck } from "lucide-react";

// Registering pre-compiled AI generated high-quality logos
const WEBZYO_LOGOS: LogoAsset[] = [
  {
    id: "neon-cyber-w",
    name: "Webzyo Neon Cyber",
    url: "/src/assets/images/webzyo_neon_logo_1779698310626.png",
    style: "neon",
    description:
      "Modern futuristic design featuring vibrant neon cyan & pink glowing circular rings, with a stylized geometric W browser icon. Ideal for premium web design studios wanting to stand out on dark device viewports.",
  },
  {
    id: "flat-clean-light",
    name: "Webzyo Flat Modern",
    url: "/src/assets/images/webzyo_flat_logo_1779698334676.png",
    style: "flat",
    description:
      "Ultra-minimal professional design featuring smooth violet gradients on a clean, light circular canvas badge. Suitable for a tech-focused agency looking for high-end start-up presentation aesthetics.",
  },
];

const INITIAL_PROFILE: InstagramProfile = {
  username: "webzyo.design",
  fullName: "Webzyo | Website Designer 🚀",
  category: "Website Designer & Tech Studio",
  bio: `Transforming lines of code into high-converting digital masterpieces.
💻 Custom UI/UX, Fast Web Apps & React
✨ Making startups look premium.
👇 Claim your custom design audit now!`,
  website: "webzyo.design",
  postsCount: 3,
  followersCount: 1540,
  followingCount: 120,
  isVerified: true,
};

const INITIAL_POSTS: InstagramPost[] = [
  {
    id: "post-workspace",
    type: "image",
    imageUrl: "/src/assets/images/webzyo_workspace_mockup_1779698355735.png",
    likes: 184,
    comments: 24,
    caption: `Designing the future of standard startup user interfaces. Symmetrical grids, glassmorphic layout elements, and lightning-fast user interactions. 💻✨ 
    
    #websitedesign #startupbranding #uiux #designagency #webzyo`,
  },
  {
    id: "post-coding-tip",
    type: "image",
    imageUrl: "https://picsum.photos/seed/code-designer-17796/600/600",
    likes: 142,
    comments: 18,
    caption: `Standard Web Design Pro-Tip: Negative space separates high-converting corporate sites from visual clutter. Symmetrical spacing acts as a map for user actions.
    
    #webdesignagency #freelancedesigner #uidesign #webzyo`,
  },
  {
    id: "post-swatches",
    type: "image",
    imageUrl: "https://picsum.photos/seed/web-uiux-swatches-17796/600/600",
    likes: 98,
    comments: 11,
    caption: `Under the hood of Webzyo: Symmetrical layout shapes paired with rich colors (Cyber Purple, Electric Blue, Space Slate). 
    
    #brandidentity #logodesign #colorpalettes #webzyo`,
  },
];

export default function App() {
  const [language, setLanguage] = useState<"hinglish" | "en">("hinglish");
  const [selectedLogoId, setSelectedLogoId] = useState<string>("neon-cyber-w");

  const [settings, setSettings] = useState<CustomizationSettings>({
    zoom: 1.0,
    rotation: 0,
    filter: "none",
    backgroundColor: "#030712",
    backgroundType: "transparent",
    gradientPreset: "original",
    showStoryRing: true,
    storyRingColor: "instagram",
  });

  const [profile, setProfile] = useState<InstagramProfile>(INITIAL_PROFILE);

  const selectedLogo =
    WEBZYO_LOGOS.find((l) => l.id === selectedLogoId) || WEBZYO_LOGOS[0];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-indigo-500/20 selection:text-indigo-300 relative overflow-hidden">
      {/* Decorative top ambient background */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent pointer-events-none" />

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-heading font-extrabold text-white text-lg tracking-wider">W</span>
            </div>
            <div>
              <h1 className="font-heading font-bold text-white text-sm sm:text-base tracking-tight leading-none">
                Webzyo Logo Studio
              </h1>
              <p className="text-[10px] text-white/40 font-mono mt-1.5 uppercase tracking-widest">
                Instagram Brand Hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Language Toggle */}
            <div className="bg-white/5 p-1 rounded-2xl flex items-center border border-white/5">
              <button
                onClick={() => setLanguage("hinglish")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all flex items-center gap-1 ${
                  language === "hinglish"
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                🇮🇳 Hinglish
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all flex items-center gap-1 ${
                  language === "en"
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                🇬🇧 English
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {/* Welcome Pitch Board */}
        <div className="bg-[#111111] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-48 bg-gradient-to-bl from-indigo-500/10 to-purple-500/10 blur-3xl pointer-events-none rounded-full" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                {language === "hinglish"
                  ? "Instagram Logo Ready"
                  : "Instagram Brand Architecture Launch Ready"}
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold tracking-tight text-white leading-tight">
                {language === "hinglish"
                  ? "Webzyo Web Designer Brand Hub ✨"
                  : "Webzyo Designer Logo & Brand Studio"}
              </h2>
              <p className="text-white/40 text-sm max-w-2xl leading-relaxed">
                {language === "hinglish"
                  ? "Aapke website designer business ke liye logo, visual parameters, live Instagram simulator aur branding tools ready hain. Apna style customize kijiye aur high-res images download kijiye!"
                  : "Explore highly-curated AI brand identity suites, interactive templates, real-time responsive smartphone simulators, and download premium resolution vector assets for Webzyo."}
              </p>
            </div>
            <div className="flex items-center gap-3 bg-black/40 p-3 rounded-2xl border border-white/5">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-[#111] bg-slate-900 overflow-hidden flex items-center justify-center p-0.5 shadow-md">
                  <img src={WEBZYO_LOGOS[0].url} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-[#111] bg-[#1C1C1E] overflow-hidden flex items-center justify-center p-0.5 shadow-md">
                  <img src={WEBZYO_LOGOS[1].url} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="text-left text-xs">
                <div className="font-bold text-white/90">2 Premium Logos</div>
                <div className="text-white/40 font-mono mt-0.5">1000px Export Ready</div>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Editor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Logo Selector & Customizer */}
          <div className="lg:col-span-7 space-y-8">
            <LogoSelector
              logos={WEBZYO_LOGOS}
              selectedLogoId={selectedLogoId}
              onSelectLogo={setSelectedLogoId}
              language={language}
            />

            <LogoCustomizer
              selectedLogo={selectedLogo}
              settings={settings}
              onChangeSettings={setSettings}
              language={language}
            />
          </div>

          {/* Right Column: Interactive Phone Simulator */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <InstagramMockup
              selectedLogo={selectedLogo}
              settings={settings}
              profile={profile}
              onUpdateProfile={setProfile}
              posts={INITIAL_POSTS}
              language={language}
            />
          </div>
        </div>

        {/* Brand Playbook & Guides (Full width) */}
        <div className="mt-8">
          <BrandIdentity language={language} />
        </div>
      </main>

      {/* Footer Design Studio Disclaimer */}
      <footer className="bg-[#111111] text-white/40 py-12 mt-16 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="font-bold text-white font-sans text-sm">W</span>
            </div>
            <div>
              <p className="font-bold text-white text-xs">Webzyo Brand Companion</p>
              <p className="text-[10px] text-white/30">Instagram Blueprint for Website Designers</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-white/80">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              100% Client-Side Compiler
            </span>
            <span className="text-white/10">|</span>
            <span>Est. 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
