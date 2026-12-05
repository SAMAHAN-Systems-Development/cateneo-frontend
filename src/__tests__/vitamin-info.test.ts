import { describe, expect, it } from "vitest";

import { formatVitaminSummary, getVitaminInfo } from "@/lib/vitamin-info";

describe("vitamin info", () => {
  it("matches API values regardless of separators", () => {
    expect(getVitaminInfo("LCVit").label).toBe("LC-Vit");
    expect(getVitaminInfo("lc_vit").label).toBe("LC-Vit");
    expect(getVitaminInfo("Nematocide").description).not.toMatch(
      /No description/,
    );
  });

  it("summarizes a comma-separated list", () => {
    expect(formatVitaminSummary("LCVit, Nematocide")).toBe(
      "LC-Vit, Nematocide",
    );
    expect(formatVitaminSummary(null)).toBeNull();
  });
});
