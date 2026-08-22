/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  // Maps the clean, search-friendly SEO URLs used throughout the site
  // (and required by the content brief) onto their actual dynamic route
  // implementations under src/app/guide/. This keeps folder names valid
  // for the App Router (which requires a segment to be exactly `[param]`,
  // not `prefix-[param]-suffix`) while still serving the pretty URLs.
  async rewrites() {
    return [
      { source: "/how-much-data-does-:slug-use", destination: "/guide/usage/:slug" },
      { source: "/how-long-does-:amount-data-last", destination: "/guide/bundle/:amount" },
    ];
  },
};

export default nextConfig;
