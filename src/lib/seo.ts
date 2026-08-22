import { Metadata } from "next";
import { SITE } from "@/lib/utils";

type PageMetaInput = {
  title: string;
  description: string;
  /** path starting with a slash, e.g. "/how-much-data-does-youtube-use" */
  path: string;
  noIndex?: boolean;
};

export function pageMetadata({ title, description, path, noIndex }: PageMetaInput): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
