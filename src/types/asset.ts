export type AssetCategorie =
  | "METHODIEK"
  | "CASE_STUDY"
  | "TOOL"
  | "FRAMEWORK"
  | "TREND"
  | "TEMPLATE";

export type AssetIndustrie =
  | "TECH"
  | "ZORG"
  | "FINANCIEN"
  | "RETAIL"
  | "PRODUCTIE"
  | "OVERHEID"
  | "ONDERWIJS"
  | "OVERIG";

export type InnovatieFase =
  | "IDEATIE"
  | "VALIDATIE"
  | "OPSCHALING"
  | "TRANSFORMATIE";

export type AssetFormaat = "ARTIKEL" | "PDF" | "VIDEO" | "TEMPLATE" | "TOOL";

export type SorteerOptie =
  | "relevantie"
  | "meest_bekeken"
  | "nieuwste"
  | "hoogst_beoordeeld";

export interface Asset {
  id: string;
  titel: string;
  beschrijving: string;
  categorie: AssetCategorie;
  industrie: AssetIndustrie;
  fase: InnovatieFase;
  formaat: AssetFormaat;
  tags: string[];
  bronUrl: string | null;
  afbeeldingUrl: string | null;
  aantalWeergaven: number;
  gemiddeldeScore: number;
  uitgelicht: boolean;
  createdAt: Date;
}

export interface ZoekFilters {
  q?: string;
  categorie?: AssetCategorie;
  industrie?: AssetIndustrie;
  fase?: InnovatieFase;
  formaat?: AssetFormaat;
  sorteren?: SorteerOptie;
}

export const CATEGORIE_LABELS: Record<AssetCategorie, string> = {
  METHODIEK: "Methodiek",
  CASE_STUDY: "Case Study",
  TOOL: "Tool",
  FRAMEWORK: "Framework",
  TREND: "Trend",
  TEMPLATE: "Template",
};

export const INDUSTRIE_LABELS: Record<AssetIndustrie, string> = {
  TECH: "Technologie",
  ZORG: "Zorg",
  FINANCIEN: "Financiën",
  RETAIL: "Retail",
  PRODUCTIE: "Productie",
  OVERHEID: "Overheid",
  ONDERWIJS: "Onderwijs",
  OVERIG: "Overig",
};

export const FASE_LABELS: Record<InnovatieFase, string> = {
  IDEATIE: "Ideatie",
  VALIDATIE: "Validatie",
  OPSCHALING: "Opschaling",
  TRANSFORMATIE: "Transformatie",
};

export const FORMAAT_LABELS: Record<AssetFormaat, string> = {
  ARTIKEL: "Artikel",
  PDF: "PDF",
  VIDEO: "Video",
  TEMPLATE: "Template",
  TOOL: "Tool",
};

export const SORTEER_LABELS: Record<SorteerOptie, string> = {
  relevantie: "Relevantie",
  meest_bekeken: "Meest bekeken",
  nieuwste: "Nieuwste",
  hoogst_beoordeeld: "Hoogst beoordeeld",
};
