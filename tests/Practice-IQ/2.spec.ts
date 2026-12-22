//250_Multi_Element.spec.ts

    // Navigate to the page.
    // Find the locator which gives all the elements and text
    // loop through it and find the one which we want to click


import { test, expect } from '@playwright/test';


test('Basic verify how to handle multiple elements ', async ({ page }) => {

    // Navigate to the page.
    // Find the locator which gives all the elements and text
    // loop through it and find the one which we want to click

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

   const alltext: string[] = await page.locator("a.list-group-item").allInnerTexts();

    for (const a of alltext){

 if ( a  === "Forgotten Password")
 {
    await page.getByTestId("forgotten-password-link").click();
    await expect(page).toHaveURL(/#forgotten-password$/);
 }

  }
 const b = await page.locator('a.list-group-item').all();

 {
    for (const c of b)
        console.log( await c.getAttribute("href"))

       
 }

 await page.pause();
   


});
  





   

   
