import { test, expect } from "@playwright/test";

test.describe("Authentication flow", () => {
  test("redirects an unauthenticated visitor to the login page", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByText("Welcome back")).toBeVisible();
  });

  test("shows validation errors for an invalid login attempt", async ({ page }) => {
    await page.goto("/auth/login");

    await page.getByLabel("Email").fill("not-an-email");
    await page.getByLabel("Password").fill("");
    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page.getByText(/invalid/i).first()).toBeVisible();
  });

  test("navigates to the register page from the login page", async ({ page }) => {
    await page.goto("/auth/login");
    await page.getByText("Create one").click();
    await expect(page).toHaveURL(/\/auth\/register/);
  });
});
