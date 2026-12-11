import { formatEnumLabel } from "@/lib/format-label";

export type VitaminInfo = {
  /** Display name, shown underlined at the start of the description. */
  label: string;
  /** Text that follows the name, worded as in the Figma info box. */
  description: string;
};

const normalizeKey = (value: string) =>
  value.trim().toLowerCase().replace(/[-_\s]/g, "");

// Keys are normalized (lowercase, no separators) so "LCVit" from the API,
// "LC-Vit" and "lc_vit" all resolve to the same entry. Label + description
// together must read exactly like the info boxes in the Figma design.
const VITAMIN_DICTIONARY: Record<string, VitaminInfo> = {
  nematocide: {
    label: "Nematocide",
    description:
      "for cats is a brand of anthelmintic (dewormer) liquid suspension containing Pyrantel Embonate, designed to treat and control intestinal worms like roundworms and hookworms in kittens and cats.",
  },
  lcvit: {
    label: "LC-Vit",
    description:
      "(or LC-Vit Plus) for cats is a popular, over-the-counter multivitamin syrup designed to boost immunity, increase appetite, and treat vitamin deficiencies during stress or illness.",
  },
  antirabies: {
    label: "Anti-rabies",
    description:
      "treatment includes vaccines and immunoglobulins that induce antibodies to neutralize the rabies virus, highly effective if administered promptly after exposure.",
  },
};

export const getVitaminInfo = (value: string): VitaminInfo => {
  return (
    VITAMIN_DICTIONARY[normalizeKey(value)] ?? {
      label: formatEnumLabel(value),
      description: "has no description yet.",
    }
  );
};

/** Accepts either an array of vitamins or a comma-separated string. */
export const toVitaminList = (value?: string[] | string | null): string[] => {
  if (!value) return [];
  const items = Array.isArray(value) ? value : value.split(",");
  return items.map((item) => item.trim()).filter(Boolean);
};

export const formatVitaminSummary = (value?: string[] | string | null) => {
  const vitamins = toVitaminList(value);
  if (vitamins.length === 0) return null;
  return vitamins.map((vitamin) => getVitaminInfo(vitamin).label).join(", ");
};
