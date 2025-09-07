
const {test, expect }= require('@playwright/test')

test('Deloitte Signup', async ({page})=>{

    await page.waitForTimeout(5000)
    await page.goto("https://my.deloitte.com/#/registration?site=in-en")
    await page.locator("//div[@class='checkbox country-checkbox']").click()
    await page.locator("//select[@name='countryName']").click()
    await page.locator("//select[@name='countryName']").selectOption({label: "India"})
    await page.getByLabel("Email").first().fill("Test10407252@gmail.com");
    await page.getByLabel("First name").first().fill("Testerss")
    await page.getByLabel("Last name").first().fill("userss")
    await page.getByLabel("password").first().fill("Added@123457869")
    await page.getByLabel("Confirm password").first().fill("Added@123457869")
    await page.locator("label[for='gigya-checkbox-terms']").click();
    await page.locator("//input[@type='submit' and contains(@value, 'Join')]").first().click();
    await expect(page).toHaveTitle("My Deloitte")

})