"use client";

import { Printer } from "lucide-react";

export function PrintGuideButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print this guide
    </button>
  );
}
