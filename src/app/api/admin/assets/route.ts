import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { assetSchema } from "@/lib/assetSchema";

export async function POST(request: NextRequest) {
  const { orgId, orgRole } = await auth();

  if (!orgId || orgRole !== "org:admin") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = assetSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Ongeldige gegevens", fouten: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const organisatie = await prisma.organisatie.findUnique({
    where: { clerkOrgId: orgId },
  });

  if (!organisatie) {
    return NextResponse.json({ error: "Organisatie niet gevonden" }, { status: 404 });
  }

  const asset = await prisma.asset.create({
    data: {
      ...parsed.data,
      bronUrl: parsed.data.bronUrl || null,
      afbeeldingUrl: parsed.data.afbeeldingUrl || null,
      organisatieId: organisatie.id,
    },
  });

  return NextResponse.json(asset, { status: 201 });
}
