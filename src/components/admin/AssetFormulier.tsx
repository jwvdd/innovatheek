"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CATEGORIE_LABELS,
  INDUSTRIE_LABELS,
  FASE_LABELS,
  FORMAAT_LABELS,
  type AssetCategorie,
  type AssetIndustrie,
  type InnovatieFase,
  type AssetFormaat,
} from "@/types/asset";
import type { AssetFormData } from "@/lib/assetSchema";

interface Props {
  standaard?: Partial<AssetFormData> & { id?: string };
  modus: "nieuw" | "bewerken";
}

function SelectVeld<T extends string>({
  naam,
  label,
  opties,
  standaard,
  verplicht = true,
}: {
  naam: string;
  label: string;
  opties: Record<T, string>;
  standaard?: string;
  verplicht?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-zinc-700">
        {label}
      </label>
      <select
        name={naam}
        defaultValue={standaard ?? ""}
        required={verplicht}
        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
      >
        <option value="">Kies een optie</option>
        {(Object.entries(opties) as [T, string][]).map(([waarde, naam]) => (
          <option key={waarde} value={waarde}>
            {naam}
          </option>
        ))}
      </select>
    </div>
  );
}

export function AssetFormulier({ standaard, modus }: Props) {
  const router = useRouter();
  const [laden, setLaden] = useState(false);
  const [fout, setFout] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState(standaard?.tags?.join(", ") ?? "");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLaden(true);
    setFout(null);

    const form = new FormData(e.currentTarget);
    const tags = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const data = {
      titel: form.get("titel"),
      beschrijving: form.get("beschrijving"),
      inhoud: form.get("inhoud"),
      categorie: form.get("categorie"),
      industrie: form.get("industrie"),
      fase: form.get("fase"),
      formaat: form.get("formaat"),
      bronUrl: form.get("bronUrl"),
      afbeeldingUrl: form.get("afbeeldingUrl"),
      uitgelicht: form.get("uitgelicht") === "on",
      tags,
    };

    const url =
      modus === "nieuw"
        ? "/api/admin/assets"
        : `/api/admin/assets/${standaard?.id}`;
    const method = modus === "nieuw" ? "POST" : "PATCH";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      router.push("/admin/assets");
      router.refresh();
    } else {
      const json = await res.json();
      setFout(json.error ?? "Er is iets misgegaan.");
      setLaden(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {fout && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {fout}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          Titel <span className="text-red-500">*</span>
        </label>
        <input
          name="titel"
          defaultValue={standaard?.titel}
          required
          className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
          placeholder="Naam van het asset"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          Beschrijving <span className="text-red-500">*</span>
        </label>
        <textarea
          name="beschrijving"
          defaultValue={standaard?.beschrijving}
          required
          rows={3}
          className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
          placeholder="Korte beschrijving (max 1000 tekens)"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          Volledige inhoud
        </label>
        <textarea
          name="inhoud"
          defaultValue={standaard?.inhoud ?? ""}
          rows={6}
          className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
          placeholder="Uitgebreide beschrijving of content (optioneel)"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SelectVeld<AssetCategorie>
          naam="categorie"
          label="Categorie *"
          opties={CATEGORIE_LABELS}
          standaard={standaard?.categorie}
        />
        <SelectVeld<AssetIndustrie>
          naam="industrie"
          label="Industrie *"
          opties={INDUSTRIE_LABELS}
          standaard={standaard?.industrie}
        />
        <SelectVeld<InnovatieFase>
          naam="fase"
          label="Innovatiefase *"
          opties={FASE_LABELS}
          standaard={standaard?.fase}
        />
        <SelectVeld<AssetFormaat>
          naam="formaat"
          label="Formaat *"
          opties={FORMAAT_LABELS}
          standaard={standaard?.formaat}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          Tags (komma-gescheiden)
        </label>
        <input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
          placeholder="design thinking, agile, lean startup"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Bron URL
          </label>
          <input
            name="bronUrl"
            defaultValue={standaard?.bronUrl ?? ""}
            type="url"
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
            placeholder="https://..."
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Afbeelding URL
          </label>
          <input
            name="afbeeldingUrl"
            defaultValue={standaard?.afbeeldingUrl ?? ""}
            type="url"
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
            placeholder="https://..."
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="uitgelicht"
          id="uitgelicht"
          defaultChecked={standaard?.uitgelicht}
          className="h-4 w-4 rounded border-zinc-300"
        />
        <label htmlFor="uitgelicht" className="text-sm text-zinc-700">
          Uitgelicht op de homepage
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={laden}
          className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
        >
          {laden
            ? "Opslaan..."
            : modus === "nieuw"
            ? "Asset aanmaken"
            : "Wijzigingen opslaan"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-600 transition hover:border-zinc-400"
        >
          Annuleren
        </button>
      </div>
    </form>
  );
}
