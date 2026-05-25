import React, { useState } from "react";
import { InstagramProfile, InstagramPost, CustomizationSettings, LogoAsset } from "../types";
import {
  Grid,
  Video,
  Bookmark,
  UserSquare,
  MapPin,
  Link as LinkIcon,
  Heart,
  MessageCircle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Edit2,
  Check,
} from "lucide-react";

interface InstagramMockupProps {
  selectedLogo: LogoAsset;
  settings: CustomizationSettings;
  profile: InstagramProfile;
  onUpdateProfile: (profile: InstagramProfile) => void;
  posts: InstagramPost[];
  language: "en" | "hinglish";
}

export default function InstagramMockup({
  selectedLogo,
  settings,
  profile,
  onUpdateProfile,
  posts,
  language,
}: InstagramMockupProps) {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showStoryWatcher, setShowStoryWatcher] = useState(false);

  // Edit fields local states
  const [editUsername, setEditUsername] = useState(profile.username);
  const [editFullName, setEditFullName] = useState(profile.fullName);
  const [editBio, setEditBio] = useState(profile.bio);
  const [editWebsite, setEditWebsite] = useState(profile.website);

  const handleSaveProfile = () => {
    onUpdateProfile({
      ...profile,
      username: editUsername,
      fullName: editFullName,
      bio: editBio,
      website: editWebsite,
    });
    setIsEditingProfile(false);
  };

  const getFilterClass = () => {
    switch (settings.filter) {
      case "bright":
        return "brightness-125 saturate-110";
      case "grayscale":
        return "grayscale";
      case "retro":
        return "sepia contrast-110 hue-rotate--15";
      case "cyber":
        return "hue-rotate-60 brightness-110 saturate-150";
      case "contrast":
        return "contrast-150 saturate-125";
      default:
        return "";
    }
  };

  const getBackgroundStyles = (): React.CSSProperties => {
    if (settings.backgroundType === "solid") {
      return { backgroundColor: settings.backgroundColor };
    }
    if (settings.backgroundType === "gradient" && settings.gradientPreset !== "original") {
      const presets: Record<string, string> = {
        "cyber-neon": "linear-gradient(135deg, #a21caf, #3b82f6)",
        "sunset-blaze": "linear-gradient(135deg, #f59e0b, #ef4444, #ec4899)",
        "emerald-tech": "linear-gradient(135deg, #10b981, #065f46)",
        "royal-velvet": "linear-gradient(135deg, #4f46e5, #7c3aed, #c084fc)",
        "dark-abyss": "linear-gradient(135deg, #090d16, #161d2d)",
      };
      return { backgroundImage: presets[settings.gradientPreset] };
    }
    return { backgroundColor: selectedLogo.style === "neon" ? "#090d16" : "#ffffff" };
  };

  const getStoryRingClass = () => {
    if (!settings.showStoryRing || settings.storyRingColor === "none") return "";
    if (settings.storyRingColor === "instagram") {
      return "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2.5px]";
    }
    if (settings.storyRingColor === "cyan-magenta") {
      return "bg-gradient-to-tr from-cyan-400 to-fuchsia-500 p-[2.5px]";
    }
    if (settings.storyRingColor === "emerald") {
      return "bg-emerald-500 p-[2.5px]";
    }
    return "";
  };

  return (
    <div className="bg-[#111111] rounded-3xl border border-white/5 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none rounded-full" />

      {/* Header with Title & Simulation Details */}
      <div className="px-6 py-4 border-b border-white/5 bg-black/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
        <div>
          <h2 className="text-sm font-heading font-bold tracking-tight text-white flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse" />
            {language === "en" ? "Instagram Live Simulator" : "Instagram Profile Live Simulator"}
          </h2>
          <p className="text-xs text-white/40">
            {language === "en"
              ? "See how your design will look in a smartphone frame"
              : "Apna naya logo live Instagram screen pe fit hote hue dekhein"}
          </p>
        </div>

        <button
          onClick={() => setIsEditingProfile(!isEditingProfile)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all outline-none ${
            isEditingProfile
              ? "bg-indigo-500 text-white"
              : "bg-white/5 border border-white/10 text-white/90 hover:bg-white/10"
          }`}
        >
          {isEditingProfile ? (
            <>
              <Check className="w-3.5 h-3.5" />
              {language === "en" ? "Exit Edit" : "Save Changes"}
            </>
          ) : (
            <>
              <Edit2 className="w-3.5 h-3.5" />
              {language === "en" ? "Edit Profile Bio" : "Bio Change Karein"}
            </>
          )}
        </button>
      </div>

      {/* Main smartphone feed container */}
      <div className="p-4 sm:p-8 bg-[#0a0a0a] flex justify-center border-t border-white/5">
        <div className="w-full max-w-[420px] bg-black rounded-[40px] border-[10px] border-[#1c1c1e] shadow-2xl relative overflow-hidden flex flex-col">
          {/* Smartphone notches and status */}
          <div className="bg-[#1c1c1e] text-white/40 py-1.5 px-6 flex justify-between items-center text-[10px] uppercase font-mono tracking-widest relative">
            <span>webzyo</span>
            <div className="w-24 h-4 bg-[#1c1c1e] rounded-b-xl mx-auto absolute left-1/2 -translate-x-1/2 top-0" />
            <span className="text-indigo-400 font-bold">● Simulator</span>
          </div>

          {/* Instagram Header bar */}
          <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between bg-black">
            <div className="flex items-center gap-1.5 font-bold text-white text-sm">
              <span className="tracking-tight">{profile.username}</span>
              {profile.isVerified && (
                <svg
                  className="w-4 h-4 text-sky-500 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.8 15.4L6.4 13.6c-.4-.4-.4-1 0-1.4.4-.4 1-.4 1.4 0l2.4 2.4 5.3-5.3c.4-.4 1-.4 1.4 0 .4.4.4 1 0 1.4l-6.3 6.1c-.4.4-1 .4-1.4 0z" />
                </svg>
              )}
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-[10px] font-mono font-bold bg-white/10 px-2 py-0.5 rounded text-indigo-400 uppercase tracking-widest">
                Instagram
              </span>
            </div>
          </div>

          {/* Profile Bio Fields Editor */}
          {isEditingProfile && (
            <div className="p-4 bg-[#141414] border-b border-indigo-500/20 text-xs text-white/80 space-y-3 animate-in slide-in-from-top duration-300">
              <h3 className="font-heading font-bold text-indigo-400 flex items-center gap-1 text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                {language === "en" ? "Live Bio Text Editor" : "Insta Profile Customize Karein"}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-white/40 font-mono block mb-1">Username</label>
                  <input
                    type="text"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-white outline-none focus:border-indigo-500/50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/40 font-mono block mb-1">Display Name</label>
                  <input
                    type="text"
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-white outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-white/40 font-mono block mb-1">Bio Description</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-white text-xs outline-none focus:border-indigo-500/50"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/40 font-mono block mb-1">Website URL</label>
                <input
                  type="text"
                  value={editWebsite}
                  onChange={(e) => setEditWebsite(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-white outline-none focus:border-indigo-500/50"
                />
              </div>
              <button
                onClick={handleSaveProfile}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-xl text-xs uppercase tracking-wide transition-colors shadow-md shadow-indigo-500/10"
              >
                {language === "en" ? "Update Profile Board" : "Profile update karein"}
              </button>
            </div>
          )}

          {/* Main Instagram Screen Details */}
          <div className="px-4 pt-4 pb-2 bg-black">
            <div className="flex items-center justify-between gap-4">
              {/* Profile Pic Simulator with story triggering */}
              <button
                onClick={() => setShowStoryWatcher(true)}
                title={language === "en" ? "Click to view Story" : "Story dekhne ke liye click karein"}
                className="focus:outline-none shrink-0 group relative"
              >
                <div className={`rounded-full transition-transform group-hover:scale-105 duration-300 ${getStoryRingClass()}`}>
                  <div className="p-0.5 bg-black rounded-full">
                    <div
                      style={getBackgroundStyles()}
                      className="w-18 h-18 rounded-full overflow-hidden flex items-center justify-center border border-white/5 relative"
                    >
                      <img
                        src={selectedLogo.url}
                        alt="Instagram active avatar"
                        referrerPolicy="no-referrer"
                        style={{
                          transform: `scale(${settings.zoom * 0.95}) rotate(${settings.rotation}deg)`,
                        }}
                        className={`w-full h-full object-contain max-w-[85%] max-h-[85%] rounded-md ${getFilterClass()}`}
                      />
                    </div>
                  </div>
                </div>
                {settings.showStoryRing && (
                  <div className="text-[9px] text-indigo-400 font-bold text-center mt-1 animate-pulse">
                    {language === "en" ? "Story View" : "Story Dekhein"}
                  </div>
                )}
              </button>

              {/* Counts section */}
              <div className="flex-1 flex justify-around text-center">
                <div>
                  <div className="font-bold text-white text-sm">
                    {profile.postsCount}
                  </div>
                  <div className="text-[10px] text-white/40 font-mono">
                    {language === "en" ? "posts" : "posts"}
                  </div>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">
                    {profile.followersCount.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-white/40 font-mono">
                    {language === "en" ? "followers" : "followers"}
                  </div>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">
                    {profile.followingCount}
                  </div>
                  <div className="text-[10px] text-white/40 font-mono">
                    {language === "en" ? "following" : "following"}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Bio Details */}
            <div className="mt-4 text-xs leading-relaxed">
              <div className="font-bold text-white text-xs">{profile.fullName}</div>
              <div className="text-white/30 text-[10.5px] font-sans">
                {profile.category}
              </div>
              <div className="text-white/80 font-sans whitespace-pre-wrap mt-1">
                {profile.bio}
              </div>
              <div className="mt-1 flex items-center gap-1 font-semibold text-indigo-400 hover:underline">
                <LinkIcon className="w-3.5 h-3.5 shrink-0" />
                <a
                  href={`https://${profile.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate"
                >
                  {profile.website}
                </a>
              </div>
            </div>

            {/* Action buttons (Follow, Message, Contact) */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button className="bg-[#1c1c1e] text-white font-bold py-2 px-3 rounded-xl text-xs leading-none transition-all hover:bg-white/10 border border-white/5">
                {language === "en" ? "Edit Profile" : "Edit Profile"}
              </button>
              <button className="bg-[#1c1c1e] text-white font-bold py-2 px-3 rounded-xl text-xs leading-none transition-all hover:bg-white/10 border border-white/5">
                {language === "en" ? "Share Profile" : "Profile Share"}
              </button>
            </div>
          </div>

          {/* Tab selector bar */}
          <div className="flex border-t border-white/5 mt-3 text-white/40 bg-black">
            <button className="flex-1 py-3 border-b-2 border-white text-white flex justify-center">
              <Grid className="w-4 h-4" />
            </button>
            <button className="flex-1 py-3 border-b border-transparent hover:text-white flex justify-center">
              <Video className="w-4 h-4" />
            </button>
            <button className="flex-1 py-3 border-b border-transparent hover:text-white flex justify-center">
              <Bookmark className="w-4 h-4" />
            </button>
            <button className="flex-1 py-3 border-b border-transparent hover:text-white flex justify-center">
              <UserSquare className="w-4 h-4" />
            </button>
          </div>

          {/* Posts Grid Panel */}
          <div className="grid grid-cols-3 gap-0.5 bg-[#0a0a0a] min-h-[180px]">
            {posts.map((post) => (
              <button
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="aspect-square relative group overflow-hidden bg-white/5 focus:outline-none"
              >
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                />

                {/* Grid Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 text-white">
                  <span className="flex items-center gap-1 font-semibold text-xs text-white">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-xs text-white">
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    {post.comments}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Story Simulation Watcher Dialog */}
      {showStoryWatcher && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <div className="relative w-full max-w-[360px] aspect-[9/16] bg-[#111111] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between border border-white/10">
            {/* Top Bar with user info */}
            <div className="p-3 absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent z-10">
              {/* Progress indicator */}
              <div className="flex gap-1 mb-3">
                <div className="h-0.5 bg-white/90 flex-1 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-1/3 animate-pulse" />
                </div>
                <div className="h-0.5 bg-white/20 flex-1 rounded" />
                <div className="h-0.5 bg-white/20 flex-1 rounded" />
              </div>

              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-indigo-500 p-0.5 overflow-hidden flex items-center justify-center bg-black">
                    <img
                      src={selectedLogo.url}
                      className="w-full h-full object-contain rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-xs">{profile.username}</div>
                    <div className="text-[9px] text-white/40">Just now • Webzyo HQ</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowStoryWatcher(false)}
                  className="text-white/60 hover:text-white text-xl font-mono px-2"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Middle Content area presenting branding mockup */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
              {/* Main glowing device showroom layout */}
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-lg relative bg-black p-1 mb-4 flex items-center justify-center">
                <img
                  src={posts[0].imageUrl} // Use the gorgeous generated laptop mockup
                  className="w-full h-full object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Dynamic Branding Emblem card */}
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5 w-full">
                <div className="w-14 h-14 bg-[#111] mx-auto rounded-full flex items-center justify-center mb-2.5 border border-white/5 shadow-inner">
                  <img
                    src={selectedLogo.url}
                    style={{ transform: `scale(${settings.zoom * 0.95}) rotate(${settings.rotation}deg)` }}
                    className={`w-10 h-10 object-contain ${getFilterClass()}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-heading font-bold text-white tracking-wide text-sm uppercase">
                  {profile.fullName}
                </h4>
                <p className="text-white/60 text-xs mt-1 leading-relaxed">
                  {language === "en"
                    ? "Designing the futuristic web, pixel by perfect pixel."
                    : "Insta-perfect Website Designer ready to launch your webzyo identity ✨"}
                </p>
              </div>
            </div>

            {/* Bottom reply field */}
            <div className="p-3 bg-gradient-to-t from-black/80 to-transparent flex gap-3">
              <input
                disabled
                placeholder={language === "en" ? "Webzyo story preview..." : "Webzyo profile content..."}
                className="flex-1 bg-white/5 text-white/40 rounded-full px-4 py-2 text-xs border border-white/10 placeholder-white/30 outline-none"
              />
              <button
                onClick={() => setShowStoryWatcher(false)}
                className="bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-indigo-600 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Grid Post Inspector Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-[#161616] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/10 animate-in zoom-in-95 duration-200">
            {/* Image side */}
            <div className="md:w-1/2 bg-black flex items-center justify-center">
              <img
                src={selectedPost.imageUrl}
                alt={selectedPost.caption}
                referrerPolicy="no-referrer"
                className="max-h-[380px] md:max-h-full w-full object-contain"
              />
            </div>

            {/* Details and comments side */}
            <div className="md:w-1/2 p-5 flex flex-col justify-between">
              <div>
                {/* User details header */}
                <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full border border-indigo-500 overflow-hidden bg-black p-0.5">
                    <img
                      src={selectedLogo.url}
                      alt="Brand Emblem"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-white">
                      {profile.username}
                    </div>
                    <div className="text-[10px] text-white/40">Website design Studio</div>
                  </div>
                </div>

                {/* Caption description */}
                <div className="py-4 text-xs text-white/80 leading-relaxed max-h-[160px] overflow-y-auto">
                  <p className="font-bold text-white mb-1">{profile.username}</p>
                  <p className="whitespace-pre-line bg-white/5 p-3 rounded-xl border border-white/5 italic">
                    {selectedPost.caption}
                  </p>
                </div>
              </div>

              {/* Action and Close controls */}
              <div className="border-t border-white/5 pt-4 mt-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-rose-500 fill-current" />
                    <span className="text-xs font-mono font-bold text-white">
                      {selectedPost.likes} {language === "en" ? "Likes" : "Likes"}
                    </span>
                  </div>
                  <span className="text-[10px] text-white/40 font-mono">
                    {language === "en" ? "2 hours ago" : "2 ghante pehle"}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedPost(null)}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded-xl text-xs font-bold transition-all text-center"
                >
                  {language === "en" ? "Close Dialog" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
