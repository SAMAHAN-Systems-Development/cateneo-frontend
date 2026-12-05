import { formatEnumLabel } from "@/lib/format-label";

export type VitaminInfo = {
  label: string;
  description: string;
};

const normalizeKey = (value: string) =>
  value.trim().toLowerCase().replace(/[-_\s]/g, "");

// Keys are normalized (lowercase, no separators) so "LCVit", "LC-Vit" and
// "lc_vit" all resolve to the same entry.
const VITAMIN_DICTIONARY: Record<string, VitaminInfo> = {
  lcvit: {
    label: "LC-Vit",
    description:
      "An over-the-counter multivitamin syrup that boosts immunity, increases appetite, and treats vitamin deficiencies during stress or illness.",
  },
  nematocide: {
    label: "Nematocide",
    description:
      "A deworming treatment that helps get rid of and prevent intestinal worms.",
  },
  nutriplusgel: {
    label: "Nutri-Plus Gel",
    description:
      "A fast-acting energy supplement and nutritional support for growing, active, or recovering cats.",
  },
};

export const getVitaminInfo = (value: string): VitaminInfo => {
  return (
    VITAMIN_DICTIONARY[normalizeKey(value)] ?? {
      label: formatEnumLabel(value),
      description: "No description available yet.",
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
