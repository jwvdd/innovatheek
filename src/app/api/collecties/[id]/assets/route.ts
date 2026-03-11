import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

interface Context {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: Context) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const { id: collectieId } = await params;
  const { assetId } = await request.json();

  // Verify collectie belongs to user
  const collectie = await prisma.collectie.findFirst({
    where: { id: collectieId, clerkUserId: userId },
  });

  if (!collectie) {
    return NextResponse.json({ error: "Collectie niet gevonden" }, { status: 404 });
  }

  await prisma.bladwijzer.upsert({
    where: { clerkUserId_assetId: { clerkUserId: userId, assetId } },
    create: { clerkUserId: userId, assetId, collectieId },
    update: { collectieId },
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const { id: collectieId } = await params;
  const { assetId } = await request.json();

  await prisma.bladwijzer.updateMany({
    where: { clerkUserId: userId, assetId, collectieId },
    data: { collectieId: null },
  });

  return NextResponse.json({ success: true });
}
