import { test, expect } from "@playwright/test";

test("find Felix Wagner's country", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

  const targetName = "Felix Wagner";
  const rows = page.locator("#employees-tbody tr");
  const nextButton = page.getByTestId("next-page");
  const pageSummary = page.getByTestId("page-summary");

  while (true) {
    const employeeRow = rows.filter({ hasText: targetName });

    if (await employeeRow.count() > 0) {
      await expect(employeeRow).toHaveCount(1);
      const country = await employeeRow.locator('td[data-col="country"]').innerText();
      console.log(`${targetName}'s country: ${country}`);
      expect(country).toBe("Germany");
      break;
    }

    if (await nextButton.isDisabled()) {
      throw new Error(`Employee not found: ${targetName}`);
    }

    const previousSummary = await pageSummary.innerText();
    await nextButton.click();
    await expect(pageSummary).not.toHaveText(previousSummary);
  }
});