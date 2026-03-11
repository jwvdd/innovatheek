import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AssetKaart } from "@/components/zoeken/AssetKaart";
import type { Asset } from "@/types/asset";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function GedeeldeCollectiePagina({ params }: Props) {
  const { slug } = await params;

  const collectie = await prisma.collectie.findUnique({
    where: { deelSlug: slug },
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
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm text-zinc-500">Innovatheek — Gedeelde collectie</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-zinc-900">{collectie.naam}</h1>
          {collectie.beschrijving && (
            <p className="mt-2 text-zinc-500">{collectie.beschrijving}</p>
          )}
          <p className="mt-2 text-sm text-zinc-400">
            {collectie.bladwijzers.length}{" "}
            {collectie.bladwijzers.length === 1 ? "asset" : "assets"}
          </p>
        </div>

        {collectie.bladwijzers.length === 0 ? (
          <p className="text-zinc-500">Deze collectie is leeg.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collectie.bladwijzers.map((bw) => (
              <AssetKaart key={bw.id} asset={bw.asset as Asset} />
            ))}
          </div>
        )}

        <p className="mt-10 text-center text-sm text-zinc-400">
          Gedeeld via{" "}
          <Link href="/dashboard" className="font-medium text-zinc-600 hover:underline">
            Innovatheek
          </Link>
        </p>
      </div>
    </div>
  );
}
