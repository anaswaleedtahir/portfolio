import type { Viewport } from "next";
import { Oxanium, Sofia_Sans } from "next/font/google";
import { identityColors, identityMetadata } from "./identity/identity";
import { Footer, Header } from "./site-frame";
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
      <body>
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:m-2 focus:bg-ink focus:px-4 focus:py-2.5 focus:text-ground"
          href="#main"
        >
          Skip to main content
        </a>
        <Header />
        <main className="outline-none" id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
