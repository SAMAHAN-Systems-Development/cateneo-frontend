import { describe, expect, it } from "vitest";

import { formatVitaminSummary, getVitaminInfo } from "@/lib/vitamin-info";

describe("vitamin info", () => {
  it("matches API values regardless of separators", () => {
    expect(getVitaminInfo("LCVit").label).toBe("LC-Vit");
    expect(getVitaminInfo("lc_vit").label).toBe("LC-Vit");
    expect(getVitaminInfo("Nematocide").description).toMatch(/dewormer/);
  });

  it("uses the exact descriptions from the Figma design", () => {
    const sentence = (value: string) => {
      const info = getVitaminInfo(value);
      return `${info.label} ${info.description}`;
    };
    expect(sentence("Nematocide")).toBe(
      "Nematocide for cats is a brand of anthelmintic (dewormer) liquid suspension containing Pyrantel Embonate, designed to treat and control intestinal worms like roundworms and hookworms in kittens and cats.",
    );
    expect(sentence("LCVit")).toBe(
      "LC-Vit (or LC-Vit Plus) for cats is a popular, over-the-counter multivitamin syrup designed to boost immunity, increase appetite, and treat vitamin deficiencies during stress or illness.",
    );
    expect(sentence("AntiRabies")).toBe(
      "Anti-rabies treatment includes vaccines and immunoglobulins that induce antibodies to neutralize the rabies virus, highly effective if administered promptly after exposure.",
    );
  });

  it("falls back to a readable label for unknown vitamins", () => {
    expect(getVitaminInfo("Anti_Flea").label).toBe("Anti Flea");
  });

  it("summarizes a comma-separated list", () => {
    expect(formatVitaminSummary("LCVit, Nematocide")).toBe(
      "LC-Vit, Nematocide",
    );
    expect(formatVitaminSummary(null)).toBeNull();
  });
});
