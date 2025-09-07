
const {test, expect}= require ('@playwright/test')

test('HRMS UI',async ({page})=>{

    await page.goto("https://clovehr.com/register")
    // await page.waitForTimeout(9000)
    await page.getByLabel("email").fill("Test@gmail.com")
    await page.getByLabel("password").fill("Test@123456")
    await page.getByLabel("domain").fill("IT")
    await page.locator("//input[@type='checkbox']").click()
    await page.locator("//button[@class='next-button']").click()
    await page.locator("//input[@name='name']").fill("User")
    await page.locator("//select[@name='countryId']").click()
    await page.locator("select[name='countryId']").selectOption({label: "India"})
    await page.locator("//input[@class='email w-100 phonenumberfield']").fill('123456789')
    await page.getByText("Create An Account").click()

})