"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

export function ZoekBalk({ defaultWaarde = "" }: { defaultWaarde?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [waarde, setWaarde] = useState(defaultWaarde);
  const [, startTransition] = useTransition();

  const handleZoeken = useCallback(
    (nieuweWaarde: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (nieuweWaarde) {
        params.set("q", nieuweWaarde);
      } else {
        params.delete("q");
      }
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`);
      });
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
        <svg
          className="h-5 w-5 text-zinc-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="search"
        value={waarde}
        onChange={(e) => {
          setWaarde(e.target.value);
          handleZoeken(e.target.value);
        }}
        placeholder="Zoek op methodiek, tool, case study..."
        className="w-full rounded-xl border border-zinc-200 bg-white py-3 pl-12 pr-4 text-zinc-900 placeholder-zinc-400 shadow-sm outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
      />
    </div>
  );
}
