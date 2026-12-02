import { test, expect } from "@playwright/test";

async function submitReading(page, systolic, diastolic) {
  await page.goto("/");
  await page.locator("input").nth(0).fill(systolic);
  await page.locator("input").nth(1).fill(diastolic);
  await page.getByRole("button", { name: "Submit" }).click();
}

test("high blood pressure reading", async ({ page }) => {
  await submitReading(page, "150", "95");

  await expect(
    page.locator("p").filter({ hasText: "High Blood Pressure" }).first(),
  ).toBeVisible();
  await expect(
    page.locator("p").filter({ hasText: "High Risk" }).first(),
  ).toBeVisible();
});

test("ideal blood pressure reading (regression for the Low/Ideal bug)", async ({
  page,
}) => {
  await submitReading(page, "100", "55");

  await expect(
    page.locator("p").filter({ hasText: "Ideal Blood Pressure" }).first(),
  ).toBeVisible();
  await expect(
    page.locator("p").filter({ hasText: "Healthy" }).first(),
  ).toBeVisible();
});
