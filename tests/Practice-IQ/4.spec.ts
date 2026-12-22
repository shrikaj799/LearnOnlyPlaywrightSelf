 // First of all, go to the link of the web table, 
    // find the correct Helen banquet, 
    // and then use a for loop to find the following simple 

    //task 1 to find country of Helen Bennett
    import {test,expect} from "@playwright/test"

    test("test web elelemt", async({page}) =>{

        await page.goto("https://awesomeqa.com/webtable.html")

        const helenRow = page.locator("#customers tbody tr").filter({ hasText: "Helen Bennett" });
        await expect(helenRow).toHaveCount(1);

        const cells = await helenRow.locator("td").allInnerTexts();
        for (const cell of cells) {
            console.log(cell);
        }
//task 1 to find country of Helen Bennett
        const countryText = await helenRow.locator("td").nth(2).innerText();
        console.log(`Helen Bennett is In - ${countryText}`);

        //Task 2 find all table elements
        const row = page.locator("#customers tbody tr")

let d= await row.count();

        for (let i=0; i <= d; i++)
        {
const rowData = await row.nth(i).locator('td').allInnerTexts();
console.log(`Row ${i + 1}:`, rowData);
        }
        
        

    })