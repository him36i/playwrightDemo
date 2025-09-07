
const {test,expect}= require("@playwright/test")


test('Test UI', async({page})=>{

    await page.goto("https://finance.drealestategroup.com/login")
    await page.fill("//input[@name='email']", 'srishti.agarwal+100@devstringx.com')
    await page.fill("//input[@name='password']", ' abc@1234')
    await page.click("//button[@class='next-button']")
    await expect(page).toHaveURL("https://finance.drealestategroup.com/home")

    await page.click("//img[contains(@src, 'Help Desk_orng')]")
    await page.click("//a[@class='nav-link ml-3 active']")
    await page.click("//button[@data-testid='helpdesk-add-ticket-button']")
    await page.locator("//select[@data-testid='helpdesk-add-ticket-issue']").selectOption({label: 'OdieIssue_Type'})
    await page.locator("//select[@name='ticketPriority']").selectOption({label:'Medium'})
    await page.locator("//input[@name='issueTitle']").fill("System issue")
    await page.locator("//textarea[@name='comment']").fill("Hello there my system is not working")
    await page.locator("//input[@class='custom-file-input curview']").setInputFiles("C:/Users/DS/Downloads/appstore.png")
    await page.click("//button[.//div[contains(text(), 'Add')]]")

})