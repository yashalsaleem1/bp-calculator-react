import { describe, it, expect } from "vitest";
import { getRiskLevel } from "../services/riskService";

describe("getRiskLevel", () => {
  it("maps High to High Risk", () =>
    expect(getRiskLevel("High Blood Pressure")).toBe("High Risk"));
  it("maps Pre-High to Elevated Risk", () =>
    expect(getRiskLevel("Pre-High Blood Pressure")).toBe("Elevated Risk"));
  it("maps Ideal to Healthy", () =>
    expect(getRiskLevel("Ideal Blood Pressure")).toBe("Healthy"));
  it("maps Low to Low Risk", () =>
    expect(getRiskLevel("Low Blood Pressure")).toBe("Low Risk"));
});
