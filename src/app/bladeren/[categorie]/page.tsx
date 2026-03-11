import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AssetKaart } from "@/components/zoeken/AssetKaart";
import {
  CATEGORIE_LABELS,
  type AssetCategorie,
  type Asset,
} from "@/types/asset";

const CATEGORIE_SLUG: Record<string, AssetCategorie> = {
  methodiek: "METHODIEK",
  "case-study": "CASE_STUDY",
  tool: "TOOL",
  framework: "FRAMEWORK",
  trend: "TREND",
  template: "TEMPLATE",
};

interface Props {
  params: Promise<{ categorie: string }>;
}

export default async function BladerenCategoriePagina({ params }: Props) {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) redirect("/inloggen");

  const { categorie: slug } = await params;
  const categorie = CATEGORIE_SLUG[slug.toLowerCase()];

  if (!categorie) notFound();

  const assets = await prisma.asset.findMany({
    where: { categorie, organisatie: { clerkOrgId: orgId } },
    orderBy: { gemiddeldeScore: "desc" },
    select: {
      id: true,
      titel: true,
      beschrijving: true,
      categorie: true,
      industrie: true,
      fase: true,
      formaat: true,
      tags: true,
      bronUrl: true,
      afbeeldingUrl: true,
      aantalWeergaven: true,
      gemiddeldeScore: true,
      uitgelicht: true,
      createdAt: true,
    },
  });

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
          <Link href="/zoeken" className="hover:text-zinc-600">Bibliotheek</Link>
          <span>/</span>
          <span className="text-zinc-600">{CATEGORIE_LABELS[categorie]}</span>
        </nav>

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">
              {CATEGORIE_LABELS[categorie]}s
            </h1>
            <p className="mt-1 text-zinc-500">
              {assets.length} {assets.length === 1 ? "asset" : "assets"} beschikbaar
            </p>
          </div>
        </div>

        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-5xl">📚</div>
            <h3 className="text-lg font-semibold text-zinc-900">
              Nog geen {CATEGORIE_LABELS[categorie]}s
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              Voeg assets toe via het admin dashboard.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {assets.map((asset) => (
              <AssetKaart key={asset.id} asset={asset as Asset} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
