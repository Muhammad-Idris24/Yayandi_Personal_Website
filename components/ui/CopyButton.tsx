"use client";

import { useState } from "react";

/** Copies text to the clipboard and confirms it visibly and to screen readers. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-ink/35 px-4 text-[0.9375rem] font-medium transition-colors duration-150 hover:border-ink hover:bg-ink/5"
    >
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Select the text to copy" : label}
      </span>
    </button>
  );
}
