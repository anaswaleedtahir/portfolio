import type { Metadata } from "next";
import Link from "next/link";
import { LogoPuzzle } from "./puzzle/logo-puzzle";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    // As tall as the screen below the 84px header, so the logo sits in the middle.
    <div className="shell grid min-h-[calc(100svh-84px)] content-center py-8">
      <LogoPuzzle>
        <h1 className="mt-9 text-display">Page not found</h1>
        <p className="mt-4 text-lead">
          This address has no page.{" "}
          <Link className="text-link" href="/">
            Go to the homepage
          </Link>
        </p>
      </LogoPuzzle>
    </div>
  );
}
