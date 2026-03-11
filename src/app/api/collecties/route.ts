import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  naam: z.string().min(1, "Naam is verplicht").max(100),
  beschrijving: z.string().max(500).optional(),
});

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Geen toegang" }, { status: 401 });

  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const collectie = await prisma.collectie.create({
    data: { ...parsed.data, clerkUserId: userId },
  });

  return NextResponse.json(collectie, { status: 201 });
}
