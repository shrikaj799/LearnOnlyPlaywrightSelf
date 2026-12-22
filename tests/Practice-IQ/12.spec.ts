//spicejet IQ site removed hence hover on add on & meal

//https://app.thetestingacademy.com/playwright/widgets/hover-menu

import{test,expect}  from "@playwright/test"

test("hover",  async ({page}) =>{

await page.goto('https://app.thetestingacademy.com/playwright/widgets/hover-menu')

await page.getByTestId('nav-add-ons').hover();
await page.getByTestId('test-id-Meal').click();

await expect(page.getByTestId('hover-output')).toContainText('Meal');

const items = await page.getByLabel('Add-ons submenu').getByRole('menuitem').allInnerTexts();
console.log(items.map(item => item.split('\n').pop()?.trim()).join('\n'));



})