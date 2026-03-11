"use client";

import { useState, useTransition } from "react";

interface Props {
  assetId: string;
  isOpgeslagen: boolean;
}

export function BladwijzerKnop({ assetId, isOpgeslagen: initieel }: Props) {
  const [opgeslagen, setOpgeslagen] = useState(initieel);
  const [, startTransition] = useTransition();

  const toggle = () => {
    const nieuw = !opgeslagen;
    setOpgeslagen(nieuw); // optimistic

    startTransition(async () => {
      try {
        await fetch("/api/bladwijzer", {
          method: nieuw ? "POST" : "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ assetId }),
        });
      } catch {
        setOpgeslagen(!nieuw); // revert on error
      }
    });
  };

  return (
    <button
      onClick={toggle}
      title={opgeslagen ? "Verwijder uit bibliotheek" : "Sla op"}
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
        opgeslagen
          ? "border-zinc-900 bg-zinc-900 text-white"
          : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
      }`}
    >
      <svg
        className="h-4 w-4"
        fill={opgeslagen ? "currentColor" : "none"}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
      {opgeslagen ? "Opgeslagen" : "Opslaan"}
    </button>
  );
}
