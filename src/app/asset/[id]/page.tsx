import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  CATEGORIE_LABELS,
  INDUSTRIE_LABELS,
  FASE_LABELS,
  FORMAAT_LABELS,
} from "@/types/asset";
import { BladwijzerKnop } from "@/components/ui/BladwijzerKnop";
import { BeoordelingKnop } from "@/components/ui/BeoordelingKnop";
import { DeelKnop } from "@/components/ui/DeelKnop";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AssetDetailPagina({ params }: Props) {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) redirect("/inloggen");

  const { id } = await params;

  const asset = await prisma.asset.findFirst({
    where: { id, organisatie: { clerkOrgId: orgId } },
    include: {
      bladwijzers: { where: { clerkUserId: userId } },
      beoordelingen: { where: { clerkUserId: userId } },
    },
  });

  if (!asset) notFound();

  // Increment view count (fire and forget)
  prisma.asset
    .update({ where: { id }, data: { aantalWeergaven: { increment: 1 } } })
    .catch(() => {});

  const isOpgeslagen = asset.bladwijzers.length > 0;
  const gebruikerScore = asset.beoordelingen[0]?.score ?? 0;

  // Get related assets (same category, exclude current)
  const gerelateerd = await prisma.asset.findMany({
    where: {
      categorie: asset.categorie,
      organisatie: { clerkOrgId: orgId },
      NOT: { id },
    },
    take: 3,
    orderBy: { gemiddeldeScore: "desc" },
    select: {
      id: true,
      titel: true,
      beschrijving: true,
      categorie: true,
      gemiddeldeScore: true,
    },
  });

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
          <Link href="/zoeken" className="hover:text-zinc-600">
            Bibliotheek
          </Link>
          <span>/</span>
          <Link
            href={`/bladeren/${asset.categorie.toLowerCase()}`}
            className="hover:text-zinc-600"
          >
            {CATEGORIE_LABELS[asset.categorie]}
          </Link>
          <span>/</span>
          <span className="text-zinc-600">{asset.titel}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-zinc-200 bg-white p-8">
              {/* Header */}
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
                      {CATEGORIE_LABELS[asset.categorie]}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-500">
                      {FORMAAT_LABELS[asset.formaat]}
                    </span>
                  </div>
                  <h1 className="text-2xl font-semibold text-zinc-900">
                    {asset.titel}
                  </h1>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <DeelKnop titel={asset.titel} />
                  <BladwijzerKnop assetId={asset.id} isOpgeslagen={isOpgeslagen} />
                </div>
              </div>

              {/* Description */}
              <p className="mb-6 text-zinc-600 leading-relaxed">
                {asset.beschrijving}
              </p>

              {/* Full content */}
              {asset.inhoud && (
                <div className="mb-6 prose prose-zinc max-w-none">
                  <p className="whitespace-pre-wrap text-zinc-700 leading-relaxed">
                    {asset.inhoud}
                  </p>
                </div>
              )}

              {/* Tags */}
              {asset.tags.length > 0 && (
                <div className="mb-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {asset.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/zoeken?q=${encodeURIComponent(tag)}`}
                        className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600 hover:bg-zinc-200 transition"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Source link */}
              {asset.bronUrl && (
                <a
                  href={asset.bronUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                  Bekijk bron
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Meta */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="mb-4 font-semibold text-zinc-900">Details</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Industrie</dt>
                  <dd className="font-medium text-zinc-900">{INDUSTRIE_LABELS[asset.industrie]}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Fase</dt>
                  <dd className="font-medium text-zinc-900">{FASE_LABELS[asset.fase]}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Weergaven</dt>
                  <dd className="font-medium text-zinc-900">{asset.aantalWeergaven.toLocaleString("nl-NL")}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Beoordeling</dt>
                  <dd className="font-medium text-zinc-900">
                    {asset.gemiddeldeScore > 0
                      ? `${asset.gemiddeldeScore.toFixed(1)} / 5`
                      : "Nog geen"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Rating */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="mb-3 font-semibold text-zinc-900">Beoordeel dit asset</h3>
              <BeoordelingKnop
                assetId={asset.id}
                huidigeScore={gebruikerScore}
              />
            </div>
          </div>
        </div>

        {/* Related assets */}
        {gerelateerd.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Gerelateerde {CATEGORIE_LABELS[asset.categorie]}s
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {gerelateerd.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/asset/${rel.id}`}
                  className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:shadow-md"
                >
                  <p className="font-medium text-zinc-900">{rel.titel}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
                    {rel.beschrijving}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
