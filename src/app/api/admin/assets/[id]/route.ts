import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { assetSchema } from "@/lib/assetSchema";

interface Context {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: Context) {
  const { orgId, orgRole } = await auth();
  if (!orgId || orgRole !== "org:admin") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json();
  const parsed = assetSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Ongeldige gegevens", fouten: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const asset = await prisma.asset.updateMany({
    where: { id, organisatie: { clerkOrgId: orgId } },
    data: {
      ...parsed.data,
      bronUrl: parsed.data.bronUrl || null,
      afbeeldingUrl: parsed.data.afbeeldingUrl || null,
    },
  });

  if (asset.count === 0) {
    return NextResponse.json({ error: "Asset niet gevonden" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const { orgId, orgRole } = await auth();
  if (!orgId || orgRole !== "org:admin") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  const { id } = await params;

  const deleted = await prisma.asset.deleteMany({
    where: { id, organisatie: { clerkOrgId: orgId } },
  });

  if (deleted.count === 0) {
    return NextResponse.json({ error: "Asset niet gevonden" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
