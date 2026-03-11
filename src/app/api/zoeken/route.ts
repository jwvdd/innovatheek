import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import type {
  AssetCategorie,
  AssetIndustrie,
  InnovatieFase,
  AssetFormaat,
  SorteerOptie,
} from "@/types/asset";

export async function GET(request: NextRequest) {
  const { orgId } = await auth();

  if (!orgId) {
    return NextResponse.json({ error: "Geen toegang" }, { status: 401 });
  }

  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? "";
  const categorie = searchParams.get("categorie") as AssetCategorie | null;
  const industrie = searchParams.get("industrie") as AssetIndustrie | null;
  const fase = searchParams.get("fase") as InnovatieFase | null;
  const formaat = searchParams.get("formaat") as AssetFormaat | null;
  const sorteren = (searchParams.get("sorteren") ?? "relevantie") as SorteerOptie;

  const where = {
    organisatie: { clerkOrgId: orgId },
    ...(categorie && { categorie }),
    ...(industrie && { industrie }),
    ...(fase && { fase }),
    ...(formaat && { formaat }),
    ...(q && {
      OR: [
        { titel: { contains: q, mode: "insensitive" as const } },
        { beschrijving: { contains: q, mode: "insensitive" as const } },
        { inhoud: { contains: q, mode: "insensitive" as const } },
        { tags: { has: q } },
      ],
    }),
  };

  const orderBy = {
    relevantie: { createdAt: "desc" as const },
    meest_bekeken: { aantalWeergaven: "desc" as const },
    nieuwste: { createdAt: "desc" as const },
    hoogst_beoordeeld: { gemiddeldeScore: "desc" as const },
  }[sorteren];

  const assets = await prisma.asset.findMany({
    where,
    orderBy,
    take: 50,
    select: {
      id: true,
      titel: true,
      beschrijving: true,
      categorie: true,
      industrie: true,
      fase: true,
      formaat: true,
      tags: true,
      bronUrl: true,
      afbeeldingUrl: true,
      aantalWeergaven: true,
      gemiddeldeScore: true,
      uitgelicht: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ assets, totaal: assets.length });
}
