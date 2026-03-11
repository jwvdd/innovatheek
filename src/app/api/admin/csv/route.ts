import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { assetSchema } from "@/lib/assetSchema";
import Papa from "papaparse";

export async function POST(request: NextRequest) {
  const { orgId, orgRole } = await auth();
  if (!orgId || orgRole !== "org:admin") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  const formData = await request.formData();
  const bestand = formData.get("bestand") as File | null;

  if (!bestand) {
    return NextResponse.json({ error: "Geen bestand ontvangen" }, { status: 400 });
  }

  const tekst = await bestand.text();
  const { data, errors: parseErrors } = Papa.parse(tekst, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  });

  if (parseErrors.length > 0) {
    return NextResponse.json(
      { error: "CSV parse fout", details: parseErrors },
      { status: 400 }
    );
  }

  const organisatie = await prisma.organisatie.findUnique({
    where: { clerkOrgId: orgId },
  });

  if (!organisatie) {
    return NextResponse.json({ error: "Organisatie niet gevonden" }, { status: 404 });
  }

  const resultaten: { rij: number; succes: boolean; fout?: string }[] = [];
  const geldigeAssets = [];

  for (let i = 0; i < data.length; i++) {
    const rij = data[i] as Record<string, string>;

    const parsed = assetSchema.safeParse({
      titel: rij.titel ?? rij.title,
      beschrijving: rij.beschrijving ?? rij.description,
      inhoud: rij.inhoud ?? rij.content ?? "",
      categorie: (rij.categorie ?? rij.category ?? "").toUpperCase().replace(" ", "_"),
      industrie: (rij.industrie ?? rij.industry ?? "").toUpperCase(),
      fase: (rij.fase ?? rij.phase ?? "").toUpperCase(),
      formaat: (rij.formaat ?? rij.format ?? "").toUpperCase(),
      tags: (rij.tags ?? "").split(",").map((t: string) => t.trim()).filter(Boolean),
      bronUrl: rij.bronUrl ?? rij.source_url ?? "",
      afbeeldingUrl: rij.afbeeldingUrl ?? rij.image_url ?? "",
      uitgelicht: rij.uitgelicht === "true" || rij.featured === "true",
    });

    if (parsed.success) {
      geldigeAssets.push({
        ...parsed.data,
        bronUrl: parsed.data.bronUrl || null,
        afbeeldingUrl: parsed.data.afbeeldingUrl || null,
        organisatieId: organisatie.id,
      });
      resultaten.push({ rij: i + 2, succes: true });
    } else {
      resultaten.push({
        rij: i + 2,
        succes: false,
        fout: Object.values(parsed.error.flatten().fieldErrors).flat().join(", "),
      });
    }
  }

  // Bulk insert valid assets
  if (geldigeAssets.length > 0) {
    await prisma.asset.createMany({ data: geldigeAssets });
  }

  return NextResponse.json({
    totaal: data.length,
    aangemaakt: geldigeAssets.length,
    fouten: resultaten.filter((r) => !r.succes),
  });
}
