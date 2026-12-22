//How to Store Product and Price in Map using Playwright Automation | Flipkart example
//you tube //https://www.youtube.com/watch?v=vtr815cfSNQ

//
//.RG5Slk   hZ3P6w DeU9vF

//Samsung Galaxy Book6 Intel Core 5 315 (Latest) - (16 GB/512 GB SSD/Windows 11 Home) NP740VJK Laptop

//₹1,04,990


import {test,expect} from "@playwright/test"

test("test product price", async ({page}) =>{

await page .goto('https://www.flipkart.com/')

const searchbox = await page.getByRole ('textbox',{name :'Search for Products, Brands and More'})

await searchbox.fill('laptop')

await searchbox.press('Enter')

//const laptopcount= await page.locator('.RG5Slk ').all();

await page.waitForTimeout(4000);

const laptops = page.locator('.jIjQ8S ');
//console.log(laptops)
//console.log(laptops.length)

const productMap = new Map();

for (let i = 0; i < await laptops.count(); i++) {
const card = laptops.nth(i);
const nameLocator = card.locator('div.RG5Slk');
const priceLocator = card.locator('div.hZ3P6w.DeU9vF');

const nameText = (await nameLocator.textContent())?.trim();
const priceText = (await priceLocator.textContent())?.trim();

if (nameText && priceText) {
  productMap.set(nameText, priceText);
}
}

const someProduct = 'Acer Aspire One Intel Celeron Dual Core N4500 - (12 GB/512 GB SSD/Windows 11 Home) A114-45 Notebook';
if (productMap.has(someProduct)) {
console.log(someProduct + ' price is ' + productMap.get(someProduct));
}






//await page.pause()




} )