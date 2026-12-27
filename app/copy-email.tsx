"use client";

import { useEffect, useState } from "react";
import { Button } from "./button";

type Result = "copied" | "failed";

const messages: Record<Result, string> = {
  copied: "Email address copied.",
  failed: "Copying did not work. Select the address to copy it.",
};

const copiedShownMs = 2000;

export function CopyEmail({ address }: { address: string }) {
  const [result, setResult] = useState<Result>();

  useEffect(() => {
    if (result !== "copied") return;
    const timer = setTimeout(() => setResult(undefined), copiedShownMs);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <>
      <Button className="min-w-24" onClick={copy}>
        {result === "copied" ? "Copied" : "Copy"}
        <span className="sr-only"> email address</span>
      </Button>
      <p
        className={result === "failed" ? "basis-full text-note text-muted" : "sr-only"}
        role="status"
      >
        {result ? messages[result] : null}
      </p>
    </>
  );
}
