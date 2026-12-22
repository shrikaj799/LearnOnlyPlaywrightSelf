/*Task 24th July 

Navigate to the https://www.flipkart.com/search
Search for the “macmini”
Print the titles of all the results.
Find the cheapest price mac mini and print it. (on first page)*/

import { test, expect } from '@playwright/test';

test('Search for macmini on Flipkart and print cheapest Mac Mini', async ({ page }) => {
  await page.goto('https://www.flipkart.com/search');

  const closeLogin = page.locator('button._2KpZ6l._2doB4z');
  if (await closeLogin.isVisible({ timeout: 3000 }).catch(() => false)) {
    await closeLogin.click();
  }

  const searchInput = page.getByRole('textbox', { name: 'Search for products, brands' });
  await searchInput.fill('macmini');

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    searchInput.press('Enter'),
  ]);

  const products = page.locator('div[data-id]');
  const productCount = await products.count();
  expect(productCount).toBeGreaterThan(0);

  const macTitles: string[] = [];
  const prices: number[] = [];

  for (let i = 0; i < productCount; i++) {
    const product = products.nth(i);
    const productText = await product.innerText().catch(() => '');
    const lowerText = productText.toLowerCase();

    // Skip if it's an accessory that doesn't mention Mac Mini
    if (!lowerText.includes('mac mini') && !lowerText.includes('macmini')) continue;

    const lines = productText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    
    // Find the title (line containing mac mini)
    const title = lines.find(line => line.toLowerCase().includes('mac mini') || line.toLowerCase().includes('macmini'));
    if (title) macTitles.push(title);

    // Find the price (line containing Rupee symbol)
    const priceLine = lines.find(line => line.includes('₹'));
    if (priceLine) {
        const price = parseFloat(priceLine.replace(/[^0-9]/g, ''));
        if (!Number.isNaN(price)) prices.push(price);
    }
  }

  console.log(`Found ${macTitles.length} Mac Minis on the first page.`);
  console.log(macTitles);

  if (prices.length > 0) {
    const minPrice = Math.min(...prices);
    console.log(`Smallest Mac Mini Price: ₹${minPrice.toLocaleString('en-IN')}`);
  } else {
    console.log('No Mac Mini prices found on the first page.');
  }
});






