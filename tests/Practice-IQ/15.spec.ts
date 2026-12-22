import { test, expect } from '@playwright/test';

test('Map example', async ({ page }) => {
await page.goto('https://www.flipkart.com/');
const searchBox = page.getByRole('textbox', { name: /Search for Products/i });
await searchBox.fill('laptop');
await searchBox.press('Enter');

const productCards = page.locator('.jIjQ8S');
const count = await productCards.count();
console.log('Count:', count);

const productMap = new Map();

for (let i = 0; i < count; i++) {
const card = productCards.nth(i);
const nameLocator = card.locator('a.k7wcnx');
const priceLocator = card.locator('div.hZ3P6w.DeU9vF');

const nameText = (await nameLocator.textContent())?.trim().split(' ')[0];
const priceText = (await priceLocator.textContent())?.trim();

if (nameText && priceText) {
  productMap.set(nameText, priceText);
}
}

console.log(productMap);

const someProduct = 'Acer';
if (productMap.has(someProduct)) {
console.log(someProduct + ' price is ' + productMap.get(someProduct));
}

for (const [product, price] of productMap) {
console.log('Product: ' + product + ', Price: ' + price);
}
});