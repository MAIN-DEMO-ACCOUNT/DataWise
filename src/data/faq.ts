export type FaqItem = {
  question: string;
  answer: string;
  /** show this item in the shortened homepage FAQ preview */
  homepage?: boolean;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does the data usage calculator work?",
    answer:
      "You pick the activities you spend time on, enter roughly how many hours and minutes a day you spend on each, and optionally set a video or audio quality. DataWise multiplies your time by an estimated data rate for that activity and adds everything together to give you a daily, weekly and monthly figure.",
    homepage: true,
  },
  {
    question: "How accurate are the estimates?",
    answer:
      "They're a planning tool, not a bill. Real data use depends on your device, app settings, video quality, background activity and network conditions, so treat the numbers as a helpful ballpark rather than an exact measurement.",
    homepage: true,
  },
  {
    question: "How much data does YouTube use?",
    answer:
      "It depends heavily on video quality — roughly a few hundred megabytes an hour at low quality, up to several gigabytes an hour at 4K. See our YouTube data usage page for a full breakdown by quality.",
    homepage: true,
  },
  {
    question: "How much data does TikTok use?",
    answer:
      "TikTok's short, autoplaying videos typically use somewhere in the range of 350–1,150 MB per hour depending on your quality setting, since videos loop and play back to back.",
    homepage: true,
  },
  {
    question: "How much data does Netflix use?",
    answer:
      "Netflix's own quality settings — Low, Medium, High and Ultra HD — make the biggest difference, ranging from roughly 300 MB an hour up to around 7 GB an hour at 4K.",
    homepage: true,
  },
  {
    question: "How long does 1GB last?",
    answer:
      "It depends on what you use it for — anywhere from under an hour of HD video to several days of light messaging and browsing. Use the bundle calculator above with your own daily estimate for a personal answer.",
  },
  {
    question: "How long does 10GB last?",
    answer:
      "For light, mostly text-based use, 10GB can comfortably last several weeks. For daily video streaming, it may only last a few days. Enter your own daily usage in the calculator for a more personal estimate.",
    homepage: true,
  },
  {
    question: "Why does my phone show different data usage?",
    answer:
      "Your phone measures your actual usage, including background app activity, updates, ads and system processes — DataWise gives you a forward-looking estimate based on typical rates, so some difference is expected.",
  },
  {
    question: "Does video quality affect data consumption?",
    answer:
      "Yes, significantly. Moving from standard definition to HD, or HD to 4K, can multiply the data used for the same amount of viewing time several times over.",
  },
  {
    question: "Does background app activity use data?",
    answer:
      "Yes. Auto-updates, syncing, notifications and refreshing feeds in the background all use some data, even when you're not actively using an app. DataWise's estimates focus on active use.",
  },
  {
    question: "Does Wi-Fi usage count?",
    answer:
      "No — DataWise is built to estimate mobile data usage. Anything you do over Wi-Fi doesn't draw from your mobile data bundle, so you can exclude that time from your calculations.",
  },
  {
    question: "Can I use this calculator for any mobile network?",
    answer:
      "Yes. The calculator works with any data bundle size regardless of which network or country you're on — just enter your own bundle size and usage.",
    homepage: true,
  },
];
