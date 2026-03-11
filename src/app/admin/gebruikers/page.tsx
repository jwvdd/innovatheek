import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminGebruikersPagina() {
  const { orgId } = await auth();
  if (!orgId) redirect("/inloggen");

  const clerk = await clerkClient();
  const leden = await clerk.organizations.getOrganizationMembershipList({
    organizationId: orgId,
    limit: 100,
  });

  const organisatie = await prisma.organisatie.findUnique({
    where: { clerkOrgId: orgId },
    select: { _count: { select: { assets: true } } },
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-zinc-900">Gebruikers</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {leden.data.length} leden in deze organisatie •{" "}
          {organisatie?._count.assets ?? 0} assets in de bibliotheek
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-100 bg-zinc-50 text-left">
              <th className="px-5 py-3 font-medium text-zinc-500">Naam</th>
              <th className="px-5 py-3 font-medium text-zinc-500">E-mailadres</th>
              <th className="px-5 py-3 font-medium text-zinc-500">Rol</th>
              <th className="px-5 py-3 font-medium text-zinc-500">Lid sinds</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {leden.data.map((lid) => {
              const user = lid.publicUserData;
              const naam = [user?.firstName, user?.lastName]
                .filter(Boolean)
                .join(" ") || "—";
              const email = user?.identifier ?? "—";
              const rol =
                lid.role === "org:admin" ? "Admin" : "Gebruiker";
              const lidSinds = new Date(lid.createdAt).toLocaleDateString(
                "nl-NL",
                { day: "numeric", month: "long", year: "numeric" }
              );

              return (
                <tr key={lid.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-3 font-medium text-zinc-900">{naam}</td>
                  <td className="px-5 py-3 text-zinc-500">{email}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        lid.role === "org:admin"
                          ? "bg-zinc-900 text-white"
                          : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      {rol}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-zinc-500">{lidSinds}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
