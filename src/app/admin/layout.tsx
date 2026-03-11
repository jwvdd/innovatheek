import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { orgRole } = await auth();

  if (orgRole !== "org:admin") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-xl font-semibold text-zinc-900">
              Innovatheek
            </Link>
            <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-white">
              Admin
            </span>
          </div>
          <nav className="flex items-center gap-6">
            <Link
              href="/admin/assets"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition"
            >
              Assets
            </Link>
            <Link
              href="/admin/gebruikers"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition"
            >
              Gebruikers
            </Link>
            <Link
              href="/dashboard"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition"
            >
              Terug naar app
            </Link>
            <UserButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  );
}
