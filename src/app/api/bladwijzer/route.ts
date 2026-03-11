import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const { assetId } = await request.json();

  await prisma.bladwijzer.upsert({
    where: { clerkUserId_assetId: { clerkUserId: userId, assetId } },
    create: { clerkUserId: userId, assetId },
    update: {},
  });

  return NextResponse.json({ opgeslagen: true });
}

export async function DELETE(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const { assetId } = await request.json();

  await prisma.bladwijzer.deleteMany({
    where: { clerkUserId: userId, assetId },
  });

  return NextResponse.json({ opgeslagen: false });
}
