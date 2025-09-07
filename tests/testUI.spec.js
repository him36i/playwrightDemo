
const{test,expect} = require('@playwright/test')

test('test login', async({page})=>{
   
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByPlaceholder('Enter Name').fill('jon')
    await page.getByPlaceholder('Enter EMail').fill('test@12345gmail.com')
    await page.getByPlaceholder('Enter Phone').type('9898989898')
    await page.locator("//div/textarea[@class='form-control']").fill('4/22 newcheck test noida')
    await page.check('#male')
    await page.check("//input[@id='sunday']")
    await page.locator("//select[@id='country']").selectOption({label: 'India'})
    await expect(page.locator("//select[@id='country']")).toContainText('India')
    await page.waitForTimeout(9000)


})