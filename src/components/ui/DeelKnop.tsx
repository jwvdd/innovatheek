"use client";

import { useState } from "react";

export function DeelKnop({ titel }: { titel: string }) {
  const [gekopieerd, setGekopieerd] = useState(false);

  const kopieer = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setGekopieerd(true);
    setTimeout(() => setGekopieerd(false), 2000);
  };

  return (
    <button
      onClick={kopieer}
      title={`Deel "${titel}"`}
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
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        )}
      </svg>
      {gekopieerd ? "Gekopieerd!" : "Deel"}
    </button>
  );
}
