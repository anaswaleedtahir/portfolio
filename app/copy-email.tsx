"use client";

import { useEffect, useState } from "react";
import { Button } from "./button";

type Result = { kind: "copied" } | { kind: "failed" };

const messages: Record<Result["kind"], string> = {
  copied: "Email address copied.",
  failed: "Copying did not work. Select the address to copy it.",
};

const copiedShownMs = 2000;

export function CopyEmail({ address }: { address: string }) {
  const [result, setResult] = useState<Result>();

  useEffect(() => {
    if (result?.kind !== "copied") return;
    const timer = setTimeout(() => setResult(undefined), copiedShownMs);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setResult({ kind: "copied" });
    } catch {
      setResult({ kind: "failed" });
    }
  }

  const copied = result?.kind === "copied";

  return (
    <>
      <Button className="min-w-24" onClick={copy}>
        <span
          className={copied ? "inline-block motion-safe:animate-swap" : "inline-block"}
          key={copied ? "copied" : "copy"}
        >
          {copied ? "Copied" : "Copy"}
        </span>
        <span className="sr-only"> email address</span>
      </Button>
      <p
        className={result?.kind === "failed" ? "basis-full text-note text-muted" : "sr-only"}
        role="status"
      >
        {result ? messages[result.kind] : null}
      </p>
    </>
  );
}
