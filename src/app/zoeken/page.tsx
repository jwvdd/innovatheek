import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ZoekBalk } from "@/components/zoeken/ZoekBalk";
import { FilterPanel } from "@/components/zoeken/FilterPanel";
import { AssetKaart, AssetKaartSkeleton } from "@/components/zoeken/AssetKaart";
import type {
  AssetCategorie,
  AssetIndustrie,
  InnovatieFase,
  AssetFormaat,
  SorteerOptie,
  Asset,
} from "@/types/asset";

interface ZoekenPageProps {
  searchParams: Promise<{
    q?: string;
    categorie?: string;
    industrie?: string;
    fase?: string;
    formaat?: string;
    sorteren?: string;
  }>;
}

async function zoekAssets(orgId: string, params: Awaited<ZoekenPageProps["searchParams"]>): Promise<Asset[]> {
  const { q, categorie, industrie, fase, formaat, sorteren = "nieuwste" } = params;

  const where = {
    organisatie: { clerkOrgId: orgId },
    ...(categorie && { categorie: categorie as AssetCategorie }),
    ...(industrie && { industrie: industrie as AssetIndustrie }),
    ...(fase && { fase: fase as InnovatieFase }),
    ...(formaat && { formaat: formaat as AssetFormaat }),
    ...(q && {
      OR: [
        { titel: { contains: q, mode: "insensitive" as const } },
        { beschrijving: { contains: q, mode: "insensitive" as const } },
        { inhoud: { contains: q, mode: "insensitive" as const } },
      ],
    }),
  };

  const orderBy = {
    relevantie: { createdAt: "desc" as const },
    meest_bekeken: { aantalWeergaven: "desc" as const },
    nieuwste: { createdAt: "desc" as const },
    hoogst_beoordeeld: { gemiddeldeScore: "desc" as const },
  }[sorteren as SorteerOptie] ?? { createdAt: "desc" as const };

  return prisma.asset.findMany({
    where,
    orderBy,
    take: 50,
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
  }) as Promise<Asset[]>;
}

async function ZoekResultaten({
  orgId,
  searchParams,
}: {
  orgId: string;
  searchParams: Awaited<ZoekenPageProps["searchParams"]>;
}) {
  const assets = await zoekAssets(orgId, searchParams);
  const heeftZoekopdracht = !!searchParams.q;

  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 text-5xl">🔍</div>
        <h3 className="text-lg font-semibold text-zinc-900">
          {heeftZoekopdracht
            ? `Geen resultaten voor "${searchParams.q}"`
            : "De bibliotheek is nog leeg"}
        </h3>
        <p className="mt-2 text-sm text-zinc-500">
          {heeftZoekopdracht
            ? "Probeer andere zoekwoorden of pas de filters aan."
            : "Voeg assets toe via het admin dashboard om te beginnen."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-sm text-zinc-500">
        {assets.length} {assets.length === 1 ? "resultaat" : "resultaten"}
        {searchParams.q && ` voor "${searchParams.q}"`}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => (
          <AssetKaart key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
}

export default async function ZoekenPagina({ searchParams }: ZoekenPageProps) {
  const { orgId } = await auth();

  if (!orgId) {
    redirect("/inloggen");
  }

  const params = await searchParams;

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-zinc-900">
            Innovatiebibliotheek
          </h1>
          <p className="mt-1 text-zinc-500">
            Zoek en filter door alle innovatie-assets van jouw organisatie.
          </p>
        </div>

        <div className="mb-6">
          <ZoekBalk defaultWaarde={params.q ?? ""} />
        </div>

        <div className="flex gap-6">
          <aside className="hidden w-72 shrink-0 lg:block">
            <FilterPanel
              categorie={params.categorie ?? null}
              industrie={params.industrie ?? null}
              fase={params.fase ?? null}
              formaat={params.formaat ?? null}
              sorteren={params.sorteren ?? null}
            />
          </aside>

          <main className="min-w-0 flex-1">
            <Suspense
              fallback={
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <AssetKaartSkeleton key={i} />
                  ))}
                </div>
              }
            >
              <ZoekResultaten orgId={orgId} searchParams={params} />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}
