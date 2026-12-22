import {test,expect} from "@playwright/test"

test ("test iframe", async ({page}) =>{

await page.goto('https://app.thetestingacademy.com/playwright/frames/')

const frame = page.frameLocator('#frame-one')

await frame.locator('#RESULT_TextField-1').fill('harrier')
await frame.locator('#RESULT_TextField-2').fill('shrikaj')
await frame.locator('#RESULT_TextField-3').fill('MH14 SS 0007')
await frame.locator('#RESULT_RadioButton-1').selectOption('SUV')
await frame.locator('#RESULT_TextField-4').fill('2026')
await frame.locator('#RESULT_TextArea-1').fill('testing done')

await frame.getByText('Submit registration', { exact: true }).click()

await expect(frame.locator('#vehicle-output')).toContainText('Submitted form data')






} )
