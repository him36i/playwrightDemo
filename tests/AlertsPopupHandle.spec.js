const {test,expect}= require('@playwright/test')


test.skip('Handle ALert ok', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    
    page.on('dialog', async dialog=>{

        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })

    await page.click('//button[@id="alertBtn"]')
    await page.waitForTimeout(9000)
})

test.skip('Confiramation Dialog-Alert with Ok and cancel', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog', async dialog=>{

        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()
        // await dialog.dismiss()
    })
    await page.click('//button[@id="confirmBtn"]')
    expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed OK!')
})

test('Prompt Dialog', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog', async dialog=>{

        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('john')
    })

     await page.click('//button[@id="promptBtn"]')
     expect(page.locator('//p[@id="demo"]')).toHaveText('Hello john! How are you today?')
     await page.waitForTimeout(5000)
})