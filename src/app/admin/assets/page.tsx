import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CATEGORIE_LABELS, FORMAAT_LABELS } from "@/types/asset";
import { AdminAssetActies } from "@/components/admin/AdminAssetActies";
import { CsvImportKnop } from "@/components/admin/CsvImportKnop";

export default async function AdminAssetsPagina({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { orgId } = await auth();
  if (!orgId) redirect("/inloggen");

  const { q } = await searchParams;

  const assets = await prisma.asset.findMany({
    where: {
      organisatie: { clerkOrgId: orgId },
      ...(q && {
        OR: [
          { titel: { contains: q, mode: "insensitive" } },
          { beschrijving: { contains: q, mode: "insensitive" } },
        ],
      }),
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      titel: true,
      categorie: true,
      formaat: true,
      uitgelicht: true,
      aantalWeergaven: true,
      gemiddeldeScore: true,
      createdAt: true,
    },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Assets</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {assets.length} assets in de bibliotheek
          </p>
        </div>
        <div className="flex gap-3">
          <CsvImportKnop />
          <Link
            href="/admin/assets/nieuw"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            + Nieuw asset
          </Link>
        </div>
      </div>

      {/* Search */}
      <form className="mb-5">
        <input
          name="q"
          defaultValue={q}
          placeholder="Zoek op titel of beschrijving..."
          className="w-full max-w-sm rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
        />
      </form>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-zinc-500">Geen assets gevonden.</p>
            <Link
              href="/admin/assets/nieuw"
              className="mt-3 text-sm font-medium text-zinc-900 underline"
            >
              Voeg het eerste asset toe
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50 text-left">
                <th className="px-5 py-3 font-medium text-zinc-500">Titel</th>
                <th className="px-5 py-3 font-medium text-zinc-500">Categorie</th>
                <th className="px-5 py-3 font-medium text-zinc-500">Formaat</th>
                <th className="px-5 py-3 font-medium text-zinc-500">Weergaven</th>
                <th className="px-5 py-3 font-medium text-zinc-500">Score</th>
                <th className="px-5 py-3 font-medium text-zinc-500">Uitgelicht</th>
                <th className="px-5 py-3 font-medium text-zinc-500">Acties</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {assets.map((asset) => (
                <tr key={asset.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-3">
                    <Link
                      href={`/asset/${asset.id}`}
                      className="font-medium text-zinc-900 hover:underline"
                    >
                      {asset.titel}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-zinc-500">
                    {CATEGORIE_LABELS[asset.categorie]}
                  </td>
                  <td className="px-5 py-3 text-zinc-500">
                    {FORMAAT_LABELS[asset.formaat]}
                  </td>
                  <td className="px-5 py-3 text-zinc-500">
                    {asset.aantalWeergaven.toLocaleString("nl-NL")}
                  </td>
                  <td className="px-5 py-3 text-zinc-500">
                    {asset.gemiddeldeScore > 0
                      ? `${asset.gemiddeldeScore.toFixed(1)}`
                      : "—"}
                  </td>
                  <td className="px-5 py-3">
                    {asset.uitgelicht ? (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                        Ja
                      </span>
                    ) : (
                      <span className="text-zinc-300">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <AdminAssetActies assetId={asset.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
