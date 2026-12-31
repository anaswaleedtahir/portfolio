import type { Metadata } from "next";

export const identity = {
  name: "Anas Waleed Tahir",
  role: "AI backend engineer",
  headline: "I build AI features and check that they work.",
  location: "Lahore, Pakistan",
} as const;

// The browser theme colour and the generated images cannot read CSS variables.
// Keep these equal to the tokens of the same name in globals.css.
export const identityColors = {
  ground: "#101113",
  ink: "#d2d5d9",
  muted: "#b2b7bc",
} as const;

export const siteUrl = "https://anaswaleedtahir.com";

export const shareImageSize = { width: 1200, height: 630 } as const;

/** Describes a `share.png` route. The extension makes hosts send it as an image. */
export const shareImage = (url: string, headline: string) => ({
  url,
  alt: `${identityTitle}. ${headline}`,
  type: "image/png",
  ...shareImageSize,
});

export const identityTitle = `${identity.name}, ${identity.role}`;
export const identityDescription = `${identity.name} is an ${identity.role} based in ${identity.location}, who builds APIs and AI search tools.`;
const pageDescription = `${identityDescription} Explore projects, experience and a résumé.`;

export const identityMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: identityTitle,
  description: pageDescription,
  authors: [{ name: identity.name }],
  creator: identity.name,
  openGraph: {
    title: identityTitle,
    description: pageDescription,
    type: "website",
    images: shareImage("/share.png", identity.headline),
  },
  twitter: {
    card: "summary_large_image",
    title: identityTitle,
    description: pageDescription,
  },
};
