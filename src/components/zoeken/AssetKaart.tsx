import Link from "next/link";
import type { Asset } from "@/types/asset";
import { CATEGORIE_LABELS, FORMAAT_LABELS } from "@/types/asset";

const CATEGORIE_KLEUREN: Record<string, string> = {
  METHODIEK: "bg-blue-50 text-blue-700",
  CASE_STUDY: "bg-green-50 text-green-700",
  TOOL: "bg-purple-50 text-purple-700",
  FRAMEWORK: "bg-orange-50 text-orange-700",
  TREND: "bg-pink-50 text-pink-700",
  TEMPLATE: "bg-yellow-50 text-yellow-700",
};

function SterrenBeoordeling({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((ster) => (
        <svg
          key={ster}
          className={`h-3.5 w-3.5 ${
            ster <= Math.round(score) ? "text-amber-400" : "text-zinc-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-xs text-zinc-400">{score.toFixed(1)}</span>
    </div>
  );
}

export function AssetKaart({ asset }: { asset: Asset }) {
  return (
    <Link
      href={`/asset/${asset.id}`}
      className="group flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            CATEGORIE_KLEUREN[asset.categorie] ?? "bg-zinc-100 text-zinc-600"
          }`}
        >
          {CATEGORIE_LABELS[asset.categorie]}
        </span>
        <span className="text-xs text-zinc-400">
          {FORMAAT_LABELS[asset.formaat]}
        </span>
      </div>

      <div>
        <h3 className="font-semibold text-zinc-900 group-hover:text-zinc-700">
          {asset.titel}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
          {asset.beschrijving}
        </p>
      </div>

      {asset.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {asset.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <SterrenBeoordeling score={asset.gemiddeldeScore} />
        <span className="text-xs text-zinc-400">
          {asset.aantalWeergaven.toLocaleString("nl-NL")} weergaven
        </span>
      </div>
    </Link>
  );
}

export function AssetKaartSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 animate-pulse">
      <div className="h-5 w-24 rounded-full bg-zinc-100" />
      <div className="space-y-2">
        <div className="h-4 w-3/4 rounded bg-zinc-100" />
        <div className="h-3 w-full rounded bg-zinc-100" />
        <div className="h-3 w-2/3 rounded bg-zinc-100" />
      </div>
      <div className="flex gap-1.5">
        <div className="h-5 w-16 rounded-full bg-zinc-100" />
        <div className="h-5 w-12 rounded-full bg-zinc-100" />
      </div>
    </div>
  );
}
