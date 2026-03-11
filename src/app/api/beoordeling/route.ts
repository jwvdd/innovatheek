import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const { assetId, score } = await request.json();

  if (score < 1 || score > 5) {
    return NextResponse.json({ error: "Score moet tussen 1 en 5 zijn" }, { status: 400 });
  }

  await prisma.beoordeling.upsert({
    where: { clerkUserId_assetId: { clerkUserId: userId, assetId } },
    create: { clerkUserId: userId, assetId, score },
    update: { score },
  });

  // Recalculate average score
  const result = await prisma.beoordeling.aggregate({
    where: { assetId },
    _avg: { score: true },
    _count: true,
  });

  await prisma.asset.update({
    where: { id: assetId },
    data: {
      gemiddeldeScore: result._avg.score ?? 0,
      aantalBeoordelingen: result._count,
    },
  });

  return NextResponse.json({ score, gemiddelde: result._avg.score });
}
