import type { Viewport } from "next";
import { Oxanium, Sofia_Sans } from "next/font/google";
import { identityColors, identityMetadata } from "./identity/identity";
import "./globals.css";

// No `weight`: both are variable fonts. Asking for fixed weights sometimes makes Google
// return a font URL that `next build` cannot read, which fails the build.
const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  display: "swap",
});

const sofiaSans = Sofia_Sans({
  subsets: ["latin"],
  variable: "--font-sofia-sans",
  display: "swap",
});

export const metadata = identityMetadata;

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: identityColors.ground,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={`${oxanium.variable} ${sofiaSans.variable}`}
      data-scroll-behavior="smooth"
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
