import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AssetFormulier } from "@/components/admin/AssetFormulier";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BewerkAssetPagina({ params }: Props) {
  const { orgId } = await auth();
  if (!orgId) redirect("/inloggen");

  const { id } = await params;

  const asset = await prisma.asset.findFirst({
    where: { id, organisatie: { clerkOrgId: orgId } },
  });

  if (!asset) notFound();

  return (
    <div className="max-w-2xl">
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
        <Link href="/admin/assets" className="hover:text-zinc-600">Assets</Link>
        <span>/</span>
        <span className="text-zinc-600">Bewerken</span>
      </nav>
      <h1 className="mb-6 text-2xl font-semibold text-zinc-900">Asset bewerken</h1>
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <AssetFormulier
          modus="bewerken"
          standaard={{
            id: asset.id,
            titel: asset.titel,
            beschrijving: asset.beschrijving,
            inhoud: asset.inhoud ?? undefined,
            categorie: asset.categorie,
            industrie: asset.industrie,
            fase: asset.fase,
            formaat: asset.formaat,
            tags: asset.tags,
            bronUrl: asset.bronUrl ?? undefined,
            afbeeldingUrl: asset.afbeeldingUrl ?? undefined,
            uitgelicht: asset.uitgelicht,
          }}
        />
      </div>
    </div>
  );
}
