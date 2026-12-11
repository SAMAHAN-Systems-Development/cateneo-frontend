import { describe, expect, it } from "vitest";

import { formatEnumLabel } from "@/lib/format-label";

describe("formatEnumLabel", () => {
  it.each([
    ["Adoption_Pending", "Adoption Pending"],
    ["ROXAS_BENCHES", "Roxas Benches"],
    ["DEL_ROSARIO_GAZEBO", "Del Rosario Gazebo"],
    ["TooYoung", "Too Young"],
    ["NotReady", "Not Ready"],
    ["Rescued_CATenean", "Rescued CATenean"],
    ["KITTENean", "KITTENean"],
    ["Cateneo Shelter", "Cateneo Shelter"],
    ["Neutered", "Neutered"],
    ["N/A", "N/A"],
  ])("formats %s as %s", (input, expected) => {
    expect(formatEnumLabel(input)).toBe(expected);
  });

  it("falls back for empty values", () => {
    expect(formatEnumLabel("")).toBe("N/A");
    expect(formatEnumLabel(undefined, "None")).toBe("None");
  });
});
