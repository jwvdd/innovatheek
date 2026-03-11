import { z } from "zod";

export const assetSchema = z.object({
  titel: z.string().min(3, "Minimaal 3 tekens").max(200),
  beschrijving: z.string().min(10, "Minimaal 10 tekens").max(1000),
  inhoud: z.string().optional(),
  categorie: z.enum([
    "METHODIEK",
    "CASE_STUDY",
    "TOOL",
    "FRAMEWORK",
    "TREND",
    "TEMPLATE",
  ]),
  industrie: z.enum([
    "TECH",
    "ZORG",
    "FINANCIEN",
    "RETAIL",
    "PRODUCTIE",
    "OVERHEID",
    "ONDERWIJS",
    "OVERIG",
  ]),
  fase: z.enum(["IDEATIE", "VALIDATIE", "OPSCHALING", "TRANSFORMATIE"]),
  formaat: z.enum(["ARTIKEL", "PDF", "VIDEO", "TEMPLATE", "TOOL"]),
  tags: z.array(z.string()).default([]),
  bronUrl: z.string().url("Ongeldige URL").optional().or(z.literal("")),
  afbeeldingUrl: z.string().url("Ongeldige URL").optional().or(z.literal("")),
  uitgelicht: z.boolean().default(false),
});

export type AssetFormData = z.infer<typeof assetSchema>;
