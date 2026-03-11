"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function CollectieActies({ collectieId }: { collectieId: string }) {
  const router = useRouter();
  const [bevestig, setBevestig] = useState(false);
  const [, startTransition] = useTransition();

  const verwijder = async () => {
    await fetch(`/api/collecties/${collectieId}`, { method: "DELETE" });
    startTransition(() => router.push("/collecties"));
  };

  if (bevestig) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-zinc-500">Zeker weten?</span>
        <button
          onClick={verwijder}
          className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Verwijderen
        </button>
        <button
          onClick={() => setBevestig(false)}
          className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition hover:border-zinc-400"
        >
          Annuleren
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setBevestig(true)}
      className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-500 transition hover:border-red-200 hover:text-red-600"
    >
      Verwijderen
    </button>
  );
}
