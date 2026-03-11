import { auth, currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AssetKaart } from "@/components/zoeken/AssetKaart";
import { CATEGORIE_LABELS, type Asset, type AssetCategorie } from "@/types/asset";

const CATEGORIEEN: AssetCategorie[] = [
  "METHODIEK",
  "CASE_STUDY",
  "TOOL",
  "FRAMEWORK",
  "TREND",
  "TEMPLATE",
];

const CATEGORIE_SLUG: Record<AssetCategorie, string> = {
  METHODIEK: "methodiek",
  CASE_STUDY: "case-study",
  TOOL: "tool",
  FRAMEWORK: "framework",
  TREND: "trend",
  TEMPLATE: "template",
};

export default async function DashboardPagina() {
  const { orgId } = await auth();
  const user = await currentUser();

  if (!user || !orgId) {
    redirect("/inloggen");
  }

  const assetSelect = {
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
  };

  const [uitgelicht, trending, recent] = await Promise.all([
    prisma.asset.findMany({
      where: { uitgelicht: true, organisatie: { clerkOrgId: orgId } },
      take: 4,
      orderBy: { createdAt: "desc" },
      select: assetSelect,
    }),
    prisma.asset.findMany({
      where: { organisatie: { clerkOrgId: orgId } },
      take: 4,
      orderBy: { aantalWeergaven: "desc" },
      select: assetSelect,
    }),
    prisma.asset.findMany({
      where: { organisatie: { clerkOrgId: orgId } },
      take: 4,
      orderBy: { createdAt: "desc" },
      select: assetSelect,
    }),
  ]);

  const heeftAssets = uitgelicht.length + trending.length + recent.length > 0;

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/dashboard" className="text-xl font-semibold text-zinc-900">
            Innovatheek
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/zoeken" className="text-sm text-zinc-500 hover:text-zinc-900 transition">
              Zoeken
            </Link>
            <Link href="/collecties" className="text-sm text-zinc-500 hover:text-zinc-900 transition">
              Collecties
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500">
                {user.firstName} {user.lastName}
              </span>
              <UserButton />
            </div>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        {/* Hero */}
        <div>
          <h2 className="text-3xl font-semibold text-zinc-900">
            Welkom, {user.firstName}
          </h2>
          <p className="mt-2 text-zinc-500">
            Ontdek innovatie-assets, methodieken en tools voor jouw organisatie.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/zoeken"
              className="inline-flex items-center rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Zoek in bibliotheek
            </Link>
            {CATEGORIEEN.map((cat) => (
              <Link
                key={cat}
                href={`/bladeren/${CATEGORIE_SLUG[cat]}`}
                className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-600 transition hover:border-zinc-400"
              >
                {CATEGORIE_LABELS[cat]}s
              </Link>
            ))}
          </div>
        </div>

        {!heeftAssets ? (
          <div className="flex flex-col items-center justify-center py-20 text-center rounded-xl border border-dashed border-zinc-300 bg-white">
            <div className="mb-4 text-5xl">📚</div>
            <h3 className="text-lg font-semibold text-zinc-900">De bibliotheek is nog leeg</h3>
            <p className="mt-2 text-sm text-zinc-500">
              Voeg assets toe via het admin dashboard om te beginnen.
            </p>
          </div>
        ) : (
          <>
            {uitgelicht.length > 0 && (
              <section>
                <h3 className="mb-4 text-lg font-semibold text-zinc-900">Uitgelicht</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {uitgelicht.map((a) => <AssetKaart key={a.id} asset={a as Asset} />)}
                </div>
              </section>
            )}

            {trending.length > 0 && (
              <section>
                <h3 className="mb-4 text-lg font-semibold text-zinc-900">Trending deze week</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {trending.map((a) => <AssetKaart key={a.id} asset={a as Asset} />)}
                </div>
              </section>
            )}

            {recent.length > 0 && (
              <section>
                <h3 className="mb-4 text-lg font-semibold text-zinc-900">Recent toegevoegd</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {recent.map((a) => <AssetKaart key={a.id} asset={a as Asset} />)}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
