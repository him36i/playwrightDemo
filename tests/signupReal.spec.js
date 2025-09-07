
const {test, expect}= require ('@playwright/test')

test('test Real signup page',async({page})=>{
  
    await page.goto("https://bolt.playrealbrokerage.com/login")
    await page.locator("//p[text()='Join Real']").click()
    await page.locator("//input[@name='firstName']").fill("News")
    await page.locator("//input[@name='lastName']").fill("users")
    await page.locator("//input[@name='username']").fill("Testppos")
    await page.locator("//input[@name='emailAddress']").fill("test12030@gmail.com")
    await page.locator("//input[@data-testid='country']").click()
    await page.getByText('United States').click();
    await page.locator("//input[@name='password']").fill("Test@123456!!")
    await page.locator("//input[@name='confirmPassword']").fill("Test@123456!!")
    await page.locator("//input[@name='terms']").click()
    await page.locator("//input[@name='permission']").click()
    await page.click("//button[@type='submit']")
    await page.waitForTimeout(9000)
    await expect(page).toHaveURL("https://bolt.playrealbrokerage.com/onboarding/application-form");




})