"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function NieuweCollectieKnop() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [laden, setLaden] = useState(false);
  const [, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLaden(true);

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/collecties", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        naam: form.get("naam"),
        beschrijving: form.get("beschrijving"),
      }),
    });

    if (res.ok) {
      setOpen(false);
      startTransition(() => router.refresh());
    }

    setLaden(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
      >
        + Nieuwe collectie
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Nieuwe collectie
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">
                  Naam <span className="text-red-500">*</span>
                </label>
                <input
                  name="naam"
                  required
                  autoFocus
                  placeholder="Bijv. Design Thinking Project"
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">
                  Beschrijving
                </label>
                <textarea
                  name="beschrijving"
                  rows={2}
                  placeholder="Optionele beschrijving..."
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
                />
              </div>
              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  disabled={laden}
                  className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
                >
                  {laden ? "Aanmaken..." : "Aanmaken"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:border-zinc-400"
                >
                  Annuleren
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
