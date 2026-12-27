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
  ground: "#090a0b",
  ink: "#f1f3f4",
  muted: "#a0a6ac",
} as const;

const siteUrl = "https://anaswaleedtahir.com";

export const shareImageSize = { width: 1200, height: 630 } as const;

/** Describes a `share.png` route. The extension makes hosts send it as an image. */
export const shareImage = (url: string, headline: string) => ({
  url,
  alt: `${identityTitle}. ${headline}`,
  type: "image/png",
  ...shareImageSize,
});

export const identityTitle = `${identity.name}, ${identity.role}`;
const description = `${identity.name} is an ${identity.role} in ${identity.location}, who builds AI features and checks that they work.`;

export const identityMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: identityTitle,
  description,
  authors: [{ name: identity.name }],
  creator: identity.name,
  openGraph: {
    title: identityTitle,
    description,
    type: "website",
    images: shareImage("/share.png", identity.headline),
  },
  twitter: {
    card: "summary_large_image",
    title: identityTitle,
    description,
  },
};
