/*The Interview Question-Scenario: You are logged into [https://www.saucedemo.com/inventory.html](https://www.saucedemo.com/inventory.html), which displays a grid of 6 products. Each product card has a title, a price, and an "Add to cart" button.

Task: Using Playwright's Locator API (without fragile XPath indexes like [1] or [2]), write a test that:

Verifies that 6 products are displayed on the page.

Finds only the products priced under $16 and clicks "Add to cart" for each of them.

Prints all product names to the console cleanly.

Follow-up: What happens if you call .click() directly on a locator that matches 6 elements, and why does locator.all() require extra care on dynamic pages?*/


import { test, expect } from "@playwright/test";

test("verify multiple elements", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();

  const cards = page.locator(".inventory_item");
  await expect(cards).toHaveCount(6);

  let addedCount = 0;

  for (let i = 0; i < await cards.count(); i++) {
    const card = cards.nth(i);
    const name = await card.locator(".inventory_item_name").innerText();
    const priceText = await card.locator(".inventory_item_price").innerText();
    const price = Number(priceText.replace("$", ""));

    console.log(name);

    if (!Number.isNaN(price) && price < 16) {
      await card.getByRole("button", { name: /add to cart/i }).click();
      addedCount++;
    }
    //!Number.isNaN(price) ensures price turned into a real number rather than NaN.
  }

  console.log(`Added ${addedCount} item(s) priced under $16`);
});