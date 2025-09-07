
const {test, expect}= require('@playwright/test')

test('Test IRCTC', async({page})=>{
  
    await page.goto("https://www.devstringx.com/") 
    await page.hover("#nav-menu-item-2354")
    await page.click("#nav-menu-item-21376")
    await expect(page).toHaveURL("https://www.devstringx.com/clovehr")
    await page.hover("#nav-menu-item-27205")
    await page.click("#nav-menu-item-27218")
    await page.locator("//select[@id='services']").selectOption({value: "Product Development"})
    await expect(page).toHaveURL("https://www.devstringx.com/product-development")
  

})