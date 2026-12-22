//task from interview 
////div[@class='flex smtablet:block']//tr//td.

//div[@class='flex smtablet:block']//tr//td [4]

//div[@class='flex smtablet:block']//tr //td 

//div[@class='flex smtablet:block']//tr[td [4]<35]/td[1]

//https://www.testmuai.com/selenium-playground/table-sort-search-demo/

// whose age les than 25 print name of them 


import {test,expect} from "@playwright/test"

test("test deom",async ({page}) =>{

await page.goto('https://www.testmuai.com/selenium-playground/table-sort-search-demo/', { waitUntil: 'networkidle' });
/*
const rows = page.locator("table tbody tr");

const namesUnder25: string[] = [];

for (let i = 0; i < await rows.count(); i++) {
    const row = rows.nth(i);
    const name = (await row.locator("td").nth(0).innerText()).trim();
    const age = Number((await row.locator("td").nth(3).innerText()).trim());

    if (age < 25) {
        namesUnder25.push(name);
    }
}

console.log(namesUnder25);
expect(namesUnder25.length).toBeGreaterThan(0);*/


const rows = await page.locator("//div[@class='flex smtablet:block']//tr[td [4]<35]/td[1]").allInnerTexts();
console.log(rows)



})