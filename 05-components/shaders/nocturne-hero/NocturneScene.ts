export const NOCTURNE_VARIANTS = ["midnight", "umbra", "aurora", "solstice"] as const;
export type NocturneVariant = (typeof NOCTURNE_VARIANTS)[number];

export const NOCTURNE_TITLES: Record<NocturneVariant, string> = {
  midnight: "Nocturne — midnight",
  umbra: "Nocturne — umbra",
  aurora: "Nocturne — aurora",
  solstice: "Nocturne — solstice",
};

export function buildNocturneDocument(variant?: NocturneVariant): string | undefined {
  return undefined;
}
