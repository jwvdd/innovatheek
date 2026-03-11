import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AssetKaart } from "@/components/zoeken/AssetKaart";
import { CollectieActies } from "@/components/collecties/CollectieActies";
import { DeelCollectieKnop } from "@/components/collecties/DeelCollectieKnop";
import type { Asset } from "@/types/asset";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CollectieDetailPagina({ params }: Props) {
  const { userId } = await auth();
  if (!userId) redirect("/inloggen");

  const { id } = await params;

  const collectie = await prisma.collectie.findFirst({
    where: { id, clerkUserId: userId },
    include: {
      bladwijzers: {
        include: {
          asset: {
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
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!collectie) notFound();

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
          <Link href="/collecties" className="hover:text-zinc-600">
            Collecties
          </Link>
          <span>/</span>
          <span className="text-zinc-600">{collectie.naam}</span>
        </nav>

        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">
              {collectie.naam}
            </h1>
            {collectie.beschrijving && (
              <p className="mt-2 text-zinc-500">{collectie.beschrijving}</p>
            )}
            <p className="mt-2 text-sm text-zinc-400">
              {collectie.bladwijzers.length}{" "}
              {collectie.bladwijzers.length === 1 ? "asset" : "assets"}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <DeelCollectieKnop deelSlug={collectie.deelSlug} />
            <CollectieActies collectieId={collectie.id} />
          </div>
        </div>

        {collectie.bladwijzers.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white py-16 text-center">
            <div className="mb-4 text-4xl">📌</div>
            <p className="text-zinc-500">Nog geen assets in deze collectie.</p>
            <Link
              href="/zoeken"
              className="mt-3 text-sm font-medium text-zinc-900 underline"
            >
              Zoek assets om toe te voegen
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collectie.bladwijzers.map((bw) => (
              <AssetKaart key={bw.id} asset={bw.asset as Asset} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
