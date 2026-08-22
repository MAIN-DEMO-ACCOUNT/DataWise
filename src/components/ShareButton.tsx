"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";
import { SITE } from "@/lib/utils";

export function ShareButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareText = `${text} — check yours at ${SITE.url}`;

    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ text: shareText, title: SITE.name });
        return;
      } catch {
        // user cancelled or share failed — fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore, nothing destructive to do
    }
  }

  return (
    <button type="button" onClick={handleShare} className="btn-secondary">
      {copied ? <Check size={16} aria-hidden /> : <Share2 size={16} aria-hidden />}
      {copied ? "Copied!" : "Share Result"}
    </button>
  );
}
