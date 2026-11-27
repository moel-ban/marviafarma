import { test, expect } from "@playwright/test";
test("public navigation and catalog", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Meravia Farma/i);
  await page.getByRole("link", { name: /catálogo|productos/i }).first().click();
  await expect(page).toHaveURL(/parafarmacia/);
  await expect(page.locator("h1")).toBeVisible();
});
test("search returns a result view", async ({ page }) => {
  await page.goto("/search?q=vitamina");
  await expect(page.locator("h1")).toContainText(/vitamina|resultados/i);
});
test("admin login is protected", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/admin\/login/);
});
