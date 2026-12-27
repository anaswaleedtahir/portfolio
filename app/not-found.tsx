import type { Metadata } from "next";
import Link from "next/link";
import { LogoPuzzle } from "./puzzle/logo-puzzle";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell pt-section">
      <h1 className="text-display">Page not found</h1>
      <p className="mt-5 text-lead">
        This address has no page.{" "}
        <Link className="text-link" href="/">
          Go to the homepage
        </Link>
      </p>
      <div className="mt-[clamp(34px,5vw,60px)]">
        <LogoPuzzle />
      </div>
    </div>
  );
}
