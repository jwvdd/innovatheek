"use client";

import { useState, useTransition } from "react";

interface Props {
  assetId: string;
  huidigeScore: number;
}

export function BeoordelingKnop({ assetId, huidigeScore }: Props) {
  const [score, setScore] = useState(huidigeScore);
  const [hover, setHover] = useState(0);
  const [, startTransition] = useTransition();

  const beoordeel = (nieuweScore: number) => {
    setScore(nieuweScore);
    startTransition(async () => {
      await fetch("/api/beoordeling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assetId, score: nieuweScore }),
      });
    });
  };

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((ster) => (
        <button
          key={ster}
          onClick={() => beoordeel(ster)}
          onMouseEnter={() => setHover(ster)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
          title={`${ster} ster`}
        >
          <svg
            className={`h-7 w-7 transition-colors ${
              ster <= (hover || score) ? "text-amber-400" : "text-zinc-200"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
      {score > 0 && (
        <span className="ml-2 text-sm text-zinc-400">Jouw beoordeling: {score}/5</span>
      )}
    </div>
  );
}
