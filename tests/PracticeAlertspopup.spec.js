
import { test,expect } from "@playwright/test";

test.skip('Handle Alert ok', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog=>{

       expect(dialog.type()).toContain('alert')
       expect(dialog.message()).toContain("I am an alert box!")
       await dialog.accept()
    })

    await page.click("//button[@id='alertBtn']")
    await page.waitForTimeout(9000)
})

test.skip('Confirmation Alert', async({page})=>{
    
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog=>{
      
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()

    })
    
    await page.click("//button[@id='confirmBtn']")
    await page.waitForTimeout(9000)
})

test('Prompt Alert',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog=>{
      
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('john')

    })

    await page.click("//button[@id='promptBtn']")
    await expect(page.locator("//p[@id='demo']")).toContainText("Hello john! How are you today?")
    await page.waitForTimeout(9000)

})