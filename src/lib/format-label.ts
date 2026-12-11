/**
 * Turns raw enum-style values from the API into readable labels.
 *
 *   "Adoption_Pending"   -> "Adoption Pending"
 *   "ROXAS_BENCHES"      -> "Roxas Benches"
 *   "TooYoung"           -> "Too Young"
 *   "Rescued_CATenean"   -> "Rescued CATenean"
 *   "LCVit"              -> "LC-Vit"
 */

// Brand words and product names that must keep their own casing.
const SPECIAL_WORDS: Record<string, string> = {
  catenean: "CATenean",
  cateneans: "CATeneans",
  kittenean: "KITTENean",
  kitteneans: "KITTENeans",
  lcvit: "LC-Vit",
};

const titleCaseWord = (word: string) => {
  const special = SPECIAL_WORDS[word.toLowerCase()];
  if (special) return special;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
};

export const formatEnumLabel = (value?: string | null, fallback = "N/A") => {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  if (/^n\/?a$/i.test(trimmed)) return "N/A";

  return trimmed
    .split(/[_\s-]+/)
    .filter(Boolean)
    .flatMap((token) => {
      if (SPECIAL_WORDS[token.toLowerCase()]) return [token];
      // Split camelCase ("TooYoung" -> "Too Young"); ALL_CAPS tokens stay whole.
      return token.replace(/([a-z])([A-Z])/g, "$1 $2").split(" ");
    })
    .map(titleCaseWord)
    .join(" ");
};

export const formatEnumList = (values?: string[] | null) =>
  (values ?? []).map((value) => formatEnumLabel(value, "")).filter(Boolean);
