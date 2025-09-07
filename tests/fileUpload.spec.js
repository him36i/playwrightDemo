
const { expect } = require('allure-playwright');
const {chromium}= require('playwright');

(async ()=>{
const browser= await chromium.launch({headless: false})
const page= await browser.newPage()
await page.goto("https://the-internet.herokuapp.com/upload")

await page.locator('#file-upload').setInputFiles("C:/Users/DS/Downloads/appstore.png");
await page.click('#file-submit')

expect(await page.locator("//h3")).toHaveText("File Uploaded!")


})()



