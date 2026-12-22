//IQ--Suppose you have 5 tabs/pages open & switch to 3rd tab  

import {test,expect} from "@playwright/test"

test('test demo', async ({browser}) =>{

    const context=await browser.newContext();
    const page1=await context.newPage();
    const page2=await context.newPage();
    const page3=await context.newPage();
    const page4=await context.newPage();
    //const page5=await context.newPage();


await page1.goto('https://en.wikipedia.org/wiki/Facebook')

await page2.goto('https://www.tesla.com/')

await page3.goto('https://www.saucedemo.com/')

await page4.goto('https://browserlingapp.com/?from=your-app.com')

const pages= context.pages();

//context.pages() returns an array of all open Playwright pages (tabs) in that browser context.

console.log(pages)

const thirdpage= pages[2]
//await thirdpage.bringToFront();
// tells the browser to show the third tab in front of the others.

//It does not create or navigate a tab. It only changes which tab is visible. Your test can still interact with thirdpage without it; use it when you specifically need to bring that tab forward. In headless mode, you won’t see the switch happen.
console.log(thirdpage.title())
await expect(thirdpage).toHaveURL( /sauce/ );


await page1.pause();


//page1.getByText('Showing 64 products')


})