import { describe, it, expect } from "vitest";
import { calculateCategory } from "../services/bloodPressureService";

describe("calculateCategory", () => {
  it("returns High Blood Pressure", () => {
    expect(calculateCategory(150, 95)).toBe("High Blood Pressure");
  });
  it("returns Pre-High Blood Pressure", () => {
    expect(calculateCategory(125, 75)).toBe("Pre-High Blood Pressure");
  });
  it("returns Ideal Blood Pressure", () => {
    expect(calculateCategory(110, 70)).toBe("Ideal Blood Pressure");
  });
  it("returns Low Blood Pressure", () => {
    expect(calculateCategory(85, 55)).toBe("Low Blood Pressure");
  });
  // Boundaries: lower limits are inclusive
  it("140 systolic is High", () => {
    expect(calculateCategory(140, 70)).toBe("High Blood Pressure");
  });
  it("90 diastolic is High", () => {
    expect(calculateCategory(110, 90)).toBe("High Blood Pressure");
  });
  it("139/89 is Pre-High", () => {
    expect(calculateCategory(139, 89)).toBe("Pre-High Blood Pressure");
  });
  it("120 systolic is Pre-High", () => {
    expect(calculateCategory(120, 70)).toBe("Pre-High Blood Pressure");
  });
  it("80 diastolic is Pre-High", () => {
    expect(calculateCategory(110, 80)).toBe("Pre-High Blood Pressure");
  });
  it("85/85 is Pre-High (diastolic column 80-89)", () => {
    expect(calculateCategory(85, 85)).toBe("Pre-High Blood Pressure");
  });
  it("119/79 is Ideal", () => {
    expect(calculateCategory(119, 79)).toBe("Ideal Blood Pressure");
  });
  it("90/60 is Ideal", () => {
    expect(calculateCategory(90, 60)).toBe("Ideal Blood Pressure");
  });
  it("89/59 is Low", () => {
    expect(calculateCategory(89, 59)).toBe("Low Blood Pressure");
  });
  it("70/40 is Low", () => {
    expect(calculateCategory(70, 40)).toBe("Low Blood Pressure");
  });

  // Regression tests for the Low/Ideal bug found by checking the chart
  it("100/55 is Ideal (only systolic and diastolic both low is Low)", () => {
    expect(calculateCategory(100, 55)).toBe("Ideal Blood Pressure");
  });
  it("85/70 is Ideal", () => {
    expect(calculateCategory(85, 70)).toBe("Ideal Blood Pressure");
  });
});
