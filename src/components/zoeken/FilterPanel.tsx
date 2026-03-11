"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useTransition } from "react";
import {
  CATEGORIE_LABELS,
  INDUSTRIE_LABELS,
  FASE_LABELS,
  FORMAAT_LABELS,
  SORTEER_LABELS,
  type AssetCategorie,
  type AssetIndustrie,
  type InnovatieFase,
  type AssetFormaat,
  type SorteerOptie,
} from "@/types/asset";

interface FilterGroepProps<T extends string> {
  label: string;
  paramNaam: string;
  opties: Record<T, string>;
  huidigeWaarde: string | null;
}

function FilterGroep<T extends string>({
  label,
  paramNaam,
  opties,
  huidigeWaarde,
}: FilterGroepProps<T>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const handleKlik = useCallback(
    (waarde: T) => {
      const params = new URLSearchParams(searchParams.toString());
      if (huidigeWaarde === waarde) {
        params.delete(paramNaam);
      } else {
        params.set(paramNaam, waarde);
      }
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`);
      });
    },
    [router, pathname, searchParams, paramNaam, huidigeWaarde]
  );

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {(Object.entries(opties) as [T, string][]).map(([waarde, naam]) => (
          <button
            key={waarde}
            onClick={() => handleKlik(waarde)}
            className={`rounded-full border px-3 py-1 text-sm transition ${
              huidigeWaarde === waarde
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
            }`}
          >
            {naam}
          </button>
        ))}
      </div>
    </div>
  );
}

interface FilterPanelProps {
  categorie: string | null;
  industrie: string | null;
  fase: string | null;
  formaat: string | null;
  sorteren: string | null;
}

export function FilterPanel({
  categorie,
  industrie,
  fase,
  formaat,
  sorteren,
}: FilterPanelProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const heeftActieveFilters = categorie || industrie || fase || formaat;

  const resetFilters = () => {
    startTransition(() => {
      router.push(pathname);
    });
  };

  return (
    <div className="space-y-5 rounded-xl border border-zinc-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-zinc-900">Filters</h3>
        {heeftActieveFilters && (
          <button
            onClick={resetFilters}
            className="text-sm text-zinc-400 hover:text-zinc-600"
          >
            Wis filters
          </button>
        )}
      </div>

      <FilterGroep<SorteerOptie>
        label="Sorteren"
        paramNaam="sorteren"
        opties={SORTEER_LABELS}
        huidigeWaarde={sorteren}
      />

      <FilterGroep<AssetCategorie>
        label="Categorie"
        paramNaam="categorie"
        opties={CATEGORIE_LABELS}
        huidigeWaarde={categorie}
      />

      <FilterGroep<AssetIndustrie>
        label="Industrie"
        paramNaam="industrie"
        opties={INDUSTRIE_LABELS}
        huidigeWaarde={industrie}
      />

      <FilterGroep<InnovatieFase>
        label="Innovatiefase"
        paramNaam="fase"
        opties={FASE_LABELS}
        huidigeWaarde={fase}
      />

      <FilterGroep<AssetFormaat>
        label="Formaat"
        paramNaam="formaat"
        opties={FORMAAT_LABELS}
        huidigeWaarde={formaat}
      />
    </div>
  );
}
