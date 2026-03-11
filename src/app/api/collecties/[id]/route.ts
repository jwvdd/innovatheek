import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

interface Context {
  params: Promise<{ id: string }>;
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const { id } = await params;

  const deleted = await prisma.collectie.deleteMany({
    where: { id, clerkUserId: userId },
  });

  if (deleted.count === 0) {
    return NextResponse.json({ error: "Collectie niet gevonden" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
