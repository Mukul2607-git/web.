export interface LogoAsset {
  id: string;
  name: string;
  url: string;
  style: "neon" | "flat" | "custom";
  description: string;
}

export interface CustomizationSettings {
  zoom: number;
  rotation: number;
  filter: "none" | "bright" | "grayscale" | "retro" | "cyber" | "contrast";
  backgroundColor: string;
  backgroundType: "solid" | "gradient" | "transparent";
  gradientPreset: string;
  showStoryRing: boolean;
  storyRingColor: "instagram" | "cyan-magenta" | "emerald" | "none";
}

export interface InstagramProfile {
  username: string;
  fullName: string;
  category: string;
  bio: string;
  website: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
}

export interface InstagramPost {
  id: string;
  type: "image" | "carousel" | "video";
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
}
