
const {test,expect}= require ('@playwright/test')

test.skip('Double click method test',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    // await page.waitForSelector("//button[@ondblclick='myFunction1()']")
    await page.dblclick("//button[text()='Copy Text']")
    await page.waitForTimeout(3000)
    expect(page.locator('//div/input[@id="field2"]')).toHaveValue('Hello World!') //we have pass value so we use toHaveValue method
})

test.skip('Press method use with Enter', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.fill("//input[@class='wikipedia-search-input']", 'System')
    await page.press("//input[@class='wikipedia-search-button']", 'Enter') // I have used press method and Enter
    await expect(page.locator("//a[normalize-space(text())='System']")).toBeVisible()

})

test.skip('Upload the File', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//div/form/input[@id='singleFileInput']").setInputFiles("C:/Users/DS/Downloads/appstore.png")
                                 // or we can use this one
    // await page.setInputFiles("//input[@id='singleFileInput']", "C:/Users/DS/Downloads/appstore.png")
    await page.click("//button[contains(text(),'Upload Single File')]")
    await expect(page.locator("//p[contains(text(), 'Single file selected')]")).toHaveText('Single file selected: appstore.png, Size: 29629 bytes, Type: image/png')
    // or
    // await expect(page.locator("//p[@id='singleFileStatus']")).toContainText('Single file selected: appstore.png')


})
test.skip('Upload Multiple Files', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//div/form/input[@id='multipleFilesInput']").setInputFiles("C:/Users/DS/Downloads/appstore.png", "C:\Users\DS\Downloads\testapps856962006 - 2014 - 2025_Jun_09 - prd.pdf")
    await page.click("//button[contains(text(),'Upload Multiple Files')]")
    await expect(page.locator("//p[@id='multipleFilesStatus']")).toContainText('Multiple files selected: ') //Verify inner text


})

test.skip('Drag and drop method', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.dragAndDrop('//div[@id="draggable"]', "//div[@id='droppable']")
    await expect(page.locator("//div[@id='droppable']")).toContainText('Dropped')
})

test.skip('Select Multi select Drop-down', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    // await page.selectOption('#colors', ['Red','Blue','Yellow']) // we can select all value once we passed in array

    //  const  options = await page.locator('#colors option')
    //  await expect(options).toHaveCount(7) // checked the total count of the value 

    const content = await page.locator('#colors').textContent()
    await expect(content.includes('Blue')).toBeTruthy()

    await page.waitForTimeout(5000)
})

test.skip('click Method',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator(".wikipedia-search-input").fill('Sssssss')
    await page.click('.wikipedia-search-button')
    await expect(page.locator("//a[contains(text(),'Sssssss')]")).toHaveText('Sssssss')
})

test.skip('mouse hover over', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.hover("//button[@class='dropbtn']")
    await expect(page.locator("//a[contains(text(),'Mobiles')]")).toHaveText("Mobiles")

    await page.waitForTimeout(5000)
})

test.skip('Right click method', async({page})=>{

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
    const button = await page.locator("//p/span[@class='context-menu-one btn btn-neutral']")
    await button.click({button: 'right'})
    await page.waitForTimeout(5000)
})

test.skip('Keyboard actions', async({page})=>{

    await page.goto("https://gotranscript.com/text-compare")
    await page.type('[name="text1"]','My first Automation test')
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')

    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')

    await page.keyboard.press('Control+V')
    await page.waitForTimeout(5000)
})

test.skip('Multiple checkbox drop-down', async({page})=>{

    await page.goto("https://demoqa.com/checkbox")

    await page.locator('//button[@class="rct-collapse rct-collapse-btn"]').click()

    // const options = await page.locator('//span[@class="rct-title"]') // Validate the count
    // await expect(options).toHaveCount(4)

    const options = await page.$$('//span[@class="rct-title"]') // value fetch is an array with help of $$
    for(let option of options)
    {
        const value = await option.textContent() // content the text value
        if(value.includes('Desktop') || value.includes('Downloads')) // Select multiple checkbox dropown value
        {
            await option.click() // click on the selected check boxes
        }
    }

    await page.waitForTimeout(5000)
})

test.skip('Auto suggest Drop-down', async({page})=>{
    
    await page.goto('https://www.makemytrip.com/bus-tickets/')

    await page.click("//span[@class='commonModal__close']")
     await page.locator("//input[@id='fromCity']").click()

  
    await page.getByPlaceholder('From').fill('Delhi') // search the value in box like delhi
    await page.waitForSelector("//li[contains(@class,'react-autosuggest')]")
    const FromMyCity= await page.$$("//li[contains(@class,'react-autosuggest')]") // sugest and select any city

    for(let option of FromMyCity)
    {
       const value = await option.textContent()
        if(value.includes('Delhi Airport, Delhi State')) // valu has selected and licked on it in make my trip
        {
            await option.click();
            break;
        }
    }

        await page.waitForTimeout(5000)
})

test.skip('Handle Frames/I frames', async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

    //Handle Frame with help of URL or we can handle with name as well(approach 1)
    // const frame1 = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1.html"})
    // await frame1.fill("[name='mytext1']", "Hello")

    //approach 2 using frame locator
    const inputbox = await page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']")
    await inputbox.fill('Hello')

    await page.waitForTimeout(5000)
})

test.skip('Handle Inneer Frames', async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

    const frame3 = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_3.html"})
    // await frame3.fill("[name='mytext3']","Hello") // send the value inside the input box

    //Nested Inner Frame
    const childFrames = await frame3.childFrames() // here we select inner frames 
    await childFrames[0].locator("//*[@id='i6']/div[3]/div").click()
    await page.waitForTimeout(5000)
})

test('Handling webtable/pagination', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    const table = await page.locator("//table[@id='productTable']")

    //1 total number of columns 
    const columns = await table.locator('thead tr th')
    console.log('Total numbers of columns'+ await columns.count()) 

   //total numbers of rows
   const rows = await table.locator('tbody tr')
   console.log('Total numbers of rows'+ await rows.count()) 

   expect(await columns.count()).toBe(4)
   expect(await rows.count()).toBe(5)

   //2 Select specific check box for product 4
//    const matchRows = rows.filter({
      
//     has: page.locator('td'),
//     hasText: 'Smartwatch'

//    })
//     await matchRows.locator('input').check()

//3 Select multiple options or poduct by reusable function
//  await selectProduct(rows,page,'Smartphone')
//  await selectProduct(rows,page,'Tablet')
//  await selectProduct(rows,page,'Smartwatch')


//Print All products details using loop
// for(let i=0; i<await rows.count(); i++)
// {
//     const row = rows.nth(i);
//     const tds = row.locator('td')

//     for(let j=0; j<await tds.count()-1; j++)
//     {
//         console.log(await tds.nth(j).textContent())
//     }
// }

// Read data from all the pages in the table or pagination
const pages = await page.locator('.pagination li a')
console.log('Number of the table in the pages: '+await pages.count())

for(let p=0; p<await pages.count(); p++)
{
    if(p>0)
    {
        await pages.nth(p).click()
    }
    for(let i=0; i<await rows.count(); i++)
{
    const row = rows.nth(i);
    const tds = row.locator('td')

    for(let j=0; j<await tds.count()-1; j++)
    {
        console.log(await tds.nth(j).textContent())
    }
}
  await page.waitForTimeout(5000)
}
    await page.waitForTimeout(3000)
})

async function selectProduct(rows, page, name){
     const matchRows = rows.filter({
      
    has: page.locator('td'),
    hasText: name

   })
    await matchRows.locator('input').check()

}