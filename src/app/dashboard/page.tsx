import { auth, currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default async function DashboardPagina() {
  const { orgId } = await auth();
  const user = await currentUser();

  if (!user) {
    redirect("/inloggen");
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-xl font-semibold text-zinc-900">Innovatheek</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-500">
              {user.firstName} {user.lastName}
            </span>
            <UserButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-xl border border-zinc-200 bg-white p-8">
          <h2 className="text-2xl font-semibold text-zinc-900">
            Welkom, {user.firstName}!
          </h2>
          <p className="mt-2 text-zinc-500">
            Je bent ingelogd in jouw organisatiebibliotheek.
          </p>
          {orgId && (
            <p className="mt-1 text-sm text-zinc-400">
              Workspace ID: {orgId}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
