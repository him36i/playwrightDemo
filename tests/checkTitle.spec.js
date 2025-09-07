const {chromium } = require ('playwright');

(async() =>{
const browser = await chromium.launch({headless: false})
const page = await browser.newPage()
await page.goto("https://testautomationpractice.blogspot.com/")

const title = await page.title()
if(title === 'Automation Testing Practice')
{
    console.log("Title is correct")
}else{
    console.log("title is not correct")
}
}) ();