"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface ImportResultaat {
  totaal: number;
  aangemaakt: number;
  fouten: { rij: number; fout: string }[];
}

export function CsvImportKnop() {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [laden, setLaden] = useState(false);
  const [resultaat, setResultaat] = useState<ImportResultaat | null>(null);

  const handleBestand = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const bestand = e.target.files?.[0];
    if (!bestand) return;

    setLaden(true);
    setResultaat(null);

    const formData = new FormData();
    formData.append("bestand", bestand);

    const res = await fetch("/api/admin/csv", {
      method: "POST",
      body: formData,
    });

    const json = await res.json();
    setResultaat(json);
    setLaden(false);

    if (json.aangemaakt > 0) {
      router.refresh();
    }

    // Reset input
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleBestand}
      />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={laden}
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-600 transition hover:border-zinc-400 disabled:opacity-50"
      >
        {laden ? "Importeren..." : "CSV importeren"}
      </button>

      {resultaat && (
        <div className="absolute z-10 mt-2 w-80 rounded-xl border border-zinc-200 bg-white p-4 shadow-lg">
          <p className="font-semibold text-zinc-900">Import resultaat</p>
          <p className="mt-1 text-sm text-zinc-500">
            {resultaat.aangemaakt} van {resultaat.totaal} rijen aangemaakt
          </p>
          {resultaat.fouten.length > 0 && (
            <div className="mt-3">
              <p className="text-xs font-medium text-red-600">
                {resultaat.fouten.length} fouten:
              </p>
              <ul className="mt-1 space-y-1">
                {resultaat.fouten.map((f) => (
                  <li key={f.rij} className="text-xs text-zinc-500">
                    Rij {f.rij}: {f.fout}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <button
            onClick={() => setResultaat(null)}
            className="mt-3 text-xs text-zinc-400 hover:text-zinc-600"
          >
            Sluiten
          </button>
        </div>
      )}
    </div>
  );
}
