export type ActivitySeoContent = {
  intro: string;
  factors: string[];
  tips: string[];
  faq: { question: string; answer: string }[];
};

/**
 * Extra, hand-written content for each activity's dedicated SEO page.
 * Keyed by activity slug. Every activity with `hasSeoPage: true` in
 * src/data/activities.ts should have an entry here.
 */
export const ACTIVITY_SEO_CONTENT: Record<string, ActivitySeoContent> = {
  youtube: {
    intro:
      "YouTube is one of the most data-hungry apps most people use every day, mainly because video quality can swing so widely — from a barely-there 240p to a very heavy 4K stream.",
    factors: [
      "Video resolution — 4K uses roughly 25 times more data than the lowest quality setting.",
      "Whether you set quality manually or leave it on 'Auto', which adjusts to your connection.",
      "Screen size — watching on a larger screen often nudges people toward higher quality settings.",
      "Autoplay of the next video, which keeps data flowing even if you're not actively choosing what to watch.",
    ],
    tips: [
      "Set YouTube's quality manually to 480p or 720p instead of leaving it on Auto.",
      "Turn on YouTube's built-in data saver option in app settings.",
      "Download videos on Wi-Fi to watch offline later on mobile data.",
    ],
    faq: [
      {
        question: "Does YouTube use less data on Wi-Fi?",
        answer:
          "YouTube uses the same amount of data regardless of connection type — the difference is that Wi-Fi data doesn't draw from your mobile bundle.",
      },
      {
        question: "Does YouTube Shorts use the same data as regular videos?",
        answer:
          "Shorts are shorter, but because they loop and autoplay one after another, extended Shorts scrolling can use a similar amount of data per hour as regular video at a comparable quality.",
      },
    ],
  },
  tiktok: {
    intro:
      "TikTok's short videos are individually small, but because they autoplay back-to-back with almost no pause, an hour of scrolling can use more data than people expect.",
    factors: [
      "How much you scroll versus rewatch — rewatching a video doesn't use extra data once it's cached.",
      "Your in-app data saver setting, which reduces video quality to save data.",
      "Whether you're watching a lot of longer TikTok videos rather than short ones.",
    ],
    tips: [
      "Turn on TikTok's 'Data Saver' option in Settings > Data Usage.",
      "Set a screen-time limit for TikTok if data use is adding up faster than expected.",
      "Use Wi-Fi for TikTok during long scrolling sessions at home.",
    ],
    faq: [
      {
        question: "Why does TikTok use so much data compared to other apps?",
        answer:
          "Because videos autoplay continuously with very little downtime between them, an active TikTok session tends to stream more total video per minute than apps with more static content.",
      },
    ],
  },
  netflix: {
    intro:
      "Netflix gives you direct control over data use through its own quality settings, which makes it one of the easier apps to manage carefully.",
    factors: [
      "The playback quality setting in your Netflix account (Low, Medium, High, or Auto).",
      "Whether you're watching on a phone screen versus casting to a TV, which can trigger higher-quality streams.",
      "Downloading episodes in advance on Wi-Fi instead of streaming live over mobile data.",
    ],
    tips: [
      "Go to Netflix's App Settings and set Data Usage to 'Save Data' or 'Low'.",
      "Download shows on Wi-Fi before a trip instead of streaming on mobile data.",
      "Avoid casting to a TV over mobile data — casting typically triggers a higher-quality stream.",
    ],
    faq: [
      {
        question: "Where do I change Netflix's data usage setting?",
        answer:
          "In the Netflix app, go to your profile, then App Settings, then Data Usage per Screen, and choose Save Data, Standard or Auto.",
      },
    ],
  },
  instagram: {
    intro:
      "Instagram itself feels lightweight, but Reels and video-heavy feeds behave like short-form video apps and can use noticeably more data than photo browsing.",
    factors: [
      "How much time you spend on Reels and video versus photos and text.",
      "Whether Instagram's data saver setting is switched on.",
      "Story and video autoplay, which starts using data as soon as content appears on screen.",
    ],
    tips: [
      "Turn on 'Data Saver' in Instagram's Settings > Account > Cellular Data Use.",
      "Limit long Reels-scrolling sessions on mobile data.",
      "Disable autoplay for videos if it's available in your region's app version.",
    ],
    faq: [
      {
        question: "Does Instagram use more data than Facebook?",
        answer:
          "They're broadly similar, though a Reels-heavy Instagram habit can use more data per hour than a text-and-photo-heavy Facebook habit.",
      },
    ],
  },
  whatsapp: {
    intro:
      "WhatsApp is one of the lightest apps on this list for everyday messaging — the exception is voice and video calls, which behave very differently from text.",
    factors: [
      "Whether you're mostly texting, or making voice and video calls.",
      "Sending and receiving photos and videos, which use meaningfully more data than text.",
      "Auto-download settings for media over mobile data.",
    ],
    tips: [
      "Turn off automatic media download over mobile data in Settings > Storage and Data.",
      "Prefer voice notes over video calls when you're low on data.",
      "Send photos at 'Standard quality' rather than the original file where WhatsApp offers a choice.",
    ],
    faq: [
      {
        question: "Does WhatsApp use data for voice calls?",
        answer:
          "Yes — WhatsApp voice calls use your data connection rather than your carrier's normal call minutes, typically at a modest but real data rate.",
      },
    ],
  },
  spotify: {
    intro:
      "Spotify's data use comes down almost entirely to the streaming quality you've selected, which most people never check.",
    factors: [
      "Streaming quality setting (Low, Normal, High, Very High).",
      "Whether you download playlists on Wi-Fi versus always streaming live.",
      "Listening over a wired/Bluetooth connection doesn't change data use — only the quality setting does.",
    ],
    tips: [
      "Set Spotify's mobile streaming quality to Normal or Low in Settings > Data Saving.",
      "Download playlists and podcasts on Wi-Fi to listen offline later.",
      "Turn on Spotify's built-in Data Saver mode.",
    ],
    faq: [
      {
        question: "Where do I change Spotify's audio quality?",
        answer:
          "In the Spotify app, go to Settings, then Data Saving, then choose your streaming quality for cellular data separately from Wi-Fi.",
      },
    ],
  },
};
