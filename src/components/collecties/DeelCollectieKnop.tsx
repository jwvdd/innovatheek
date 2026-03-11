"use client";

import { useState } from "react";

export function DeelCollectieKnop({ deelSlug }: { deelSlug: string }) {
  const [gekopieerd, setGekopieerd] = useState(false);

  const kopieer = async () => {
    const url = `${window.location.origin}/collecties/gedeeld/${deelSlug}`;
    await navigator.clipboard.writeText(url);
    setGekopieerd(true);
    setTimeout(() => setGekopieerd(false), 2000);
  };

  return (
    <button
      onClick={kopieer}
      className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-600 transition hover:border-zinc-400"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        {gekopieerd ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        )}
      </svg>
      {gekopieerd ? "Link gekopieerd!" : "Deel collectie"}
    </button>
  );
}
