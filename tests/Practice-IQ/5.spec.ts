//https://awesomeqa.com/hr/web/index.php/auth/login 
// Terminated employee 

import {test,expect} from "@playwright/test"
test ("test Terminated employee", async ({page}) => {

await page.goto("https://awesomeqa.com/hr/web/index.php/auth/login")

await page.getByRole("textbox", {name:'username'}).fill('admin')
await page.getByRole("textbox",{name: "password"}).fill("Awesomeqa@4321")

await page.getByRole("button", {name: "Login"}).click();
//page.getByText("Login")

//await expect(page).toHaveURL('https://awesomeqa.com/hr/web/index.php/pim/viewEmployeeList');

const terminatedRow = page.getByRole("row").filter({ hasText: "Terminated" }).first();
await expect(terminatedRow).toBeVisible();
await terminatedRow.locator(".oxd-icon.bi-trash").click();

/*const dialog = page.getByRole('dialog');
await expect(dialog).toBeVisible();
  await expect(dialog.getByText('Are you Sure?', { exact: true })).toBeVisible();
  await expect(
    dialog.getByText('The selected record will be permanently deleted. Are you sure you want to continue?')
  ).toBeVisible();*/

})