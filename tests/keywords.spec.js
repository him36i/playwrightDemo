
const {chromium}= require('playwright');


(async()=>{

    const browser = await chromium.launch({headless: false})
    const page = await browser.newPage()
    await page.goto("https://www.google.com")

    await page.locator("//textarea[@name='q']").type("Hello World")

    await page.keyboard.press("Control+A") //select all
     await page.keyboard.press('Enter');

})()