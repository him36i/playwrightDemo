
const {test, expect}= require ('@playwright/test')

test('handleDropdown', async ({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    // await page.waitForTimeout(3000)

    //check selected drop-down by label visibl text
    await page.locator("#state").selectOption({label: "Goa"})

    // await page.waitForTimeout(3000)
    
    await page.locator("#state").selectOption({value: "Himachal Pradesh"})

    // await page.waitForTimeout(3000)

    await page.locator("#state").selectOption({index: 4})

   //check for particular value and use the assertion
    const value =  await page.locator("#state").textContent()

    await expect(value.includes("Kerala")).toBeTruthy()

})