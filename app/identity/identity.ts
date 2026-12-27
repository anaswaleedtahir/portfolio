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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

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
  },
  twitter: {
    card: "summary_large_image",
    title: identityTitle,
    description,
  },
};
