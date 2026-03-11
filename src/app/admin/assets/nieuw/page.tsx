import Link from "next/link";
import { AssetFormulier } from "@/components/admin/AssetFormulier";

export default function NieuwAssetPagina() {
  return (
    <div className="max-w-2xl">
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
        <Link href="/admin/assets" className="hover:text-zinc-600">Assets</Link>
        <span>/</span>
        <span className="text-zinc-600">Nieuw asset</span>
      </nav>
      <h1 className="mb-6 text-2xl font-semibold text-zinc-900">Nieuw asset toevoegen</h1>
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <AssetFormulier modus="nieuw" />
      </div>
    </div>
  );
}
