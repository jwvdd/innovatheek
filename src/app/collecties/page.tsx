import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { NieuweCollectieKnop } from "@/components/collecties/NieuweCollectieKnop";

export default async function CollectiesPagina() {
  const { userId } = await auth();
  if (!userId) redirect("/inloggen");

  const collecties = await prisma.collectie.findMany({
    where: { clerkUserId: userId },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: { select: { bladwijzers: true } },
    },
  });

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">Mijn collecties</h1>
            <p className="mt-1 text-zinc-500">
              Groepeer assets per project of thema.
            </p>
          </div>
          <NieuweCollectieKnop />
        </div>

        {collecties.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white py-20 text-center">
            <div className="mb-4 text-5xl">📁</div>
            <h3 className="text-lg font-semibold text-zinc-900">
              Nog geen collecties
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              Maak een collectie aan om assets te organiseren.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collecties.map((collectie) => (
              <Link
                key={collectie.id}
                href={`/collecties/${collectie.id}`}
                className="group flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-2xl">📁</span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-500">
                    {collectie._count.bladwijzers}{" "}
                    {collectie._count.bladwijzers === 1 ? "asset" : "assets"}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 group-hover:text-zinc-700">
                    {collectie.naam}
                  </h3>
                  {collectie.beschrijving && (
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
                      {collectie.beschrijving}
                    </p>
                  )}
                </div>
                <p className="text-xs text-zinc-400">
                  {new Date(collectie.updatedAt).toLocaleDateString("nl-NL", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
