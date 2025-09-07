import { test, expect, chromium } from '@playwright/test';

(async ()=>{

    //Browser launch
    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.google.com/")
    await expect(page).toHaveURL("https://www.google.com/")
});
