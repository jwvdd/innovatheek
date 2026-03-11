import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function requireAuth() {
  const { userId, orgId } = await auth();

  if (!userId) {
    redirect("/inloggen");
  }

  return { userId, orgId };
}

export async function requireAdmin() {
  const { userId, orgRole } = await auth();

  if (!userId) {
    redirect("/inloggen");
  }

  if (orgRole !== "org:admin") {
    redirect("/dashboard");
  }

  return { userId, orgRole };
}
