//dropdown 
//259 from pramod 

import{test,expect} from "@playwright/test"

test("select", async ({page}) =>{


    //1st basic dropdown (select)
    /*await page.goto("https://the-internet.herokuapp.com/dropdown")
    const dropdown = page.locator("#dropdown");
    await dropdown.selectOption("2");
    await expect(dropdown).toHaveValue("2");*/

     //2nd dropdown (select)
/*
     await page.goto("https://app.thetestingacademy.com/playwright/tables/dropdowns")

     //await page.locator(".select-options").click();

     page.getByTestId('lang-trigger').click();

    

     await page.getByRole('option', { name: 'Java', exact: true }).click();

    // ('option', { name: 'Java', exact: true })

 //await page.pause()*/

 //3rd Single — searchable
 /*
await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes")

const input = page.getByTestId('rs-single-input');
await input.fill('Playwright');

await page.getByRole('option', { name: 'Playwright', exact: true }).click();

await expect(page.getByTestId('rs-single')).toContainText('Playwright');*/

/*
//4th Multi — chips with remove
await page.pause() 

await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes")
await page.getByTestId('rs-multi').click();

const input = page.getByTestId('rs-multi-input');
await input.fill('Playwright');
await page.getByRole('option', { name: 'Playwright', exact: true }).click();

await input.fill('Jest');
await page.getByRole('option', { name: 'Jest', exact: true }).click();

//await expect(page.locator('.tta-rs__multi-value')).toContainText('Playwright');

//const await page.getByRole('option', { name: 'Playwright' })

*/


//Async — fetched on type

//await page.pause() 

await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes")

await page.locator('#rs-async').click();

const input = page.getByTestId('rs-async-input');
await input.fill('pun');

await expect(page.getByTestId('rs-async-menu')).toContainText('Pune');
await page.getByRole('option', { name: 'Pune', exact: true }).click();
    






})