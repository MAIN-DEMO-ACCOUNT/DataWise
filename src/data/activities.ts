import { Activity } from "@/types";

/**
 * HOW TO ADD A NEW ACTIVITY
 * -------------------------
 * 1. Add a new object to the ACTIVITIES array below.
 * 2. Give it a unique `slug` (lowercase, hyphenated). If you set
 *    `hasSeoPage: true`, a page is automatically generated at
 *    /how-much-data-does-{slug}-use (see src/app/how-much-data-does-[slug]-use).
 * 3. Provide at least one entry in `qualityOptions`. If the activity has no
 *    real "quality" concept (e.g. Web Browsing), give it a single option
 *    with id "recommended".
 * 4. `defaultQualityId` must match one of the `qualityOptions` ids — this is
 *    what gets used when the user doesn't touch the quality selector.
 * 5. Pick a `category` and an `icon` name from lucide-react
 *    (https://lucide.dev/icons).
 *
 * All MB/hour figures are approximate, general-purpose planning estimates,
 * not measurements published by any app or network. They exist so the
 * calculator can give people a reasonable ballpark — see the "How we
 * estimate data usage" section on the homepage.
 */

export const ACTIVITIES: Activity[] = [
  {
    slug: "youtube",
    name: "YouTube",
    category: "Video",
    icon: "Youtube",
    description: "Watching videos, shorts or streams.",
    defaultQualityId: "hd",
    referenceNote: "Data use varies significantly depending on video quality.",
    hasSeoPage: true,
    qualityOptions: [
      { id: "low", label: "Low (240p–360p)", mbPerHour: 260 },
      { id: "sd", label: "Standard Definition (480p)", mbPerHour: 560 },
      { id: "hd", label: "HD (720p)", mbPerHour: 950 },
      { id: "fullhd", label: "Full HD (1080p)", mbPerHour: 1650 },
      { id: "4k", label: "4K", mbPerHour: 7000 },
    ],
  },
  {
    slug: "tiktok",
    name: "TikTok",
    category: "Video",
    icon: "Music2",
    description: "Scrolling and watching short-form video.",
    defaultQualityId: "standard",
    referenceNote: "Short vertical videos loop and autoplay, so time spent adds up fast.",
    hasSeoPage: true,
    qualityOptions: [
      { id: "low", label: "Data Saver", mbPerHour: 340 },
      { id: "standard", label: "Standard", mbPerHour: 650 },
      { id: "high", label: "High Quality", mbPerHour: 1150 },
    ],
  },
  {
    slug: "netflix",
    name: "Netflix",
    category: "Video",
    icon: "Clapperboard",
    description: "Streaming shows and movies.",
    defaultQualityId: "high",
    referenceNote: "Netflix's own in-app data controls make the biggest difference here.",
    hasSeoPage: true,
    qualityOptions: [
      { id: "low", label: "Low", mbPerHour: 300 },
      { id: "medium", label: "Medium", mbPerHour: 700 },
      { id: "high", label: "High (HD)", mbPerHour: 3000 },
      { id: "ultra", label: "Ultra HD (4K)", mbPerHour: 7000 },
    ],
  },
  {
    slug: "instagram",
    name: "Instagram",
    category: "Social",
    icon: "Instagram",
    description: "Feed, Stories and Reels.",
    defaultQualityId: "standard",
    referenceNote: "Reels behave like short-form video, so heavy Reels viewing pushes this number up.",
    hasSeoPage: true,
    qualityOptions: [
      { id: "low", label: "Data Saver", mbPerHour: 420 },
      { id: "standard", label: "Standard", mbPerHour: 720 },
      { id: "high", label: "High Quality", mbPerHour: 1250 },
    ],
  },
  {
    slug: "facebook",
    name: "Facebook",
    category: "Social",
    icon: "Facebook",
    description: "News feed, video and Marketplace.",
    defaultQualityId: "standard",
    referenceNote: "Autoplaying video in the feed is usually the biggest factor.",
    qualityOptions: [
      { id: "low", label: "Data Saver", mbPerHour: 260 },
      { id: "standard", label: "Standard", mbPerHour: 450 },
      { id: "high", label: "High Quality", mbPerHour: 850 },
    ],
  },
  {
    slug: "whatsapp",
    name: "WhatsApp",
    category: "Messaging",
    icon: "MessageCircle",
    description: "Chats, voice notes and calls.",
    defaultQualityId: "messaging",
    referenceNote: "Text and voice notes use very little data — calls are the exception.",
    hasSeoPage: true,
    qualityOptions: [
      { id: "messaging", label: "Messaging & voice notes", mbPerHour: 30 },
      { id: "voice-call", label: "Voice calls", mbPerHour: 40 },
      { id: "video-call", label: "Video calls", mbPerHour: 350 },
    ],
  },
  {
    slug: "spotify",
    name: "Spotify",
    category: "Music",
    icon: "Music4",
    description: "Streaming music.",
    defaultQualityId: "normal",
    referenceNote: "Audio quality settings matter more than most people expect.",
    hasSeoPage: true,
    qualityOptions: [
      { id: "low", label: "Low (~24 kbps)", mbPerHour: 22 },
      { id: "normal", label: "Normal (~96 kbps)", mbPerHour: 43 },
      { id: "high", label: "High (~160 kbps)", mbPerHour: 72 },
      { id: "veryhigh", label: "Very High (~320 kbps)", mbPerHour: 144 },
    ],
  },
  {
    slug: "web-browsing",
    name: "Web Browsing",
    category: "Browsing",
    icon: "Globe",
    description: "General browsing, reading and search.",
    defaultQualityId: "recommended",
    referenceNote: "Text-heavy pages are light; image and video-heavy sites use more.",
    qualityOptions: [{ id: "recommended", label: "Recommended estimate", mbPerHour: 70 }],
  },
  {
    slug: "video-calls",
    name: "Video Calls",
    category: "Calls",
    icon: "Video",
    description: "Calls on apps like Zoom, Meet or FaceTime.",
    defaultQualityId: "standard",
    referenceNote: "Group calls and screen sharing use more than simple one-to-one calls.",
    qualityOptions: [
      { id: "standard", label: "Standard", mbPerHour: 500 },
      { id: "hd", label: "HD", mbPerHour: 1000 },
    ],
  },
  {
    slug: "online-gaming",
    name: "Online Gaming",
    category: "Gaming",
    icon: "Gamepad2",
    description: "Multiplayer or online-connected gaming.",
    defaultQualityId: "recommended",
    referenceNote: "The game itself uses little data — most usage comes from downloads and updates.",
    qualityOptions: [{ id: "recommended", label: "Recommended estimate", mbPerHour: 60 }],
  },
  {
    slug: "music-streaming",
    name: "Music Streaming",
    category: "Music",
    icon: "Headphones",
    description: "Any music app, not just Spotify.",
    defaultQualityId: "normal",
    referenceNote: "Figures are similar across most streaming services at comparable quality settings.",
    qualityOptions: [
      { id: "low", label: "Low quality", mbPerHour: 22 },
      { id: "normal", label: "Normal quality", mbPerHour: 43 },
      { id: "high", label: "High quality", mbPerHour: 72 },
      { id: "veryhigh", label: "Very high quality", mbPerHour: 144 },
    ],
  },
  {
    slug: "maps-navigation",
    name: "Google Maps / Navigation",
    category: "Navigation",
    icon: "MapPin",
    description: "Turn-by-turn directions and live traffic.",
    defaultQualityId: "recommended",
    referenceNote: "Maps caches a lot locally, so this is one of the lighter everyday activities.",
    qualityOptions: [{ id: "recommended", label: "Recommended estimate", mbPerHour: 10 }],
  },
  {
    slug: "downloading-files",
    name: "Downloading Files",
    category: "Downloads",
    icon: "Download",
    description: "Documents, apps, updates and attachments.",
    defaultQualityId: "recommended",
    referenceNote: "This depends entirely on file sizes, so treat it as a rough average.",
    qualityOptions: [{ id: "recommended", label: "Average downloading", mbPerHour: 600 }],
  },
  {
    slug: "social-media",
    name: "Social Media (general)",
    category: "Social",
    icon: "Share2",
    description: "General scrolling across social apps.",
    defaultQualityId: "standard",
    referenceNote: "Use this if you'd rather enter one combined number instead of app by app.",
    qualityOptions: [
      { id: "low", label: "Mostly text", mbPerHour: 250 },
      { id: "standard", label: "Mixed feed", mbPerHour: 500 },
      { id: "high", label: "Video-heavy feed", mbPerHour: 950 },
    ],
  },
  {
    slug: "other",
    name: "Other",
    category: "Other",
    icon: "MoreHorizontal",
    description: "Anything not listed above.",
    defaultQualityId: "recommended",
    referenceNote: "A general-purpose average across common app types.",
    qualityOptions: [{ id: "recommended", label: "Average estimate", mbPerHour: 300 }],
  },
];

export function getActivity(slug: string): Activity | undefined {
  return ACTIVITIES.find((a) => a.slug === slug);
}

export function getSeoActivities(): Activity[] {
  return ACTIVITIES.filter((a) => a.hasSeoPage);
}
