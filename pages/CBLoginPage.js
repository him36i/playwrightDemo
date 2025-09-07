const { expect } = require("allure-playwright");
import testData from '../test-data/testData3.json';

// CBLoginPage.js
class CBLoginPage {
  constructor(page) {
    this.page = page;
  }

  async goToLogin() {
    await this.page.goto('/');
    await this.page.locator("//span[contains(text(), 'Use password')]").click();
    await this.page.fill('//input[@name="username"]', testData.username);
    await this.page.fill('//input[@name="password"]', testData.password);
    await this.page.locator("//div[@class='d-flex flex-column']").click();
    await expect(await this.page.locator("//h6[contains(text(), ' Understand your Code Faster ')]")).toHaveText('Understand your Code Faster')


    //check hover
    await this.page.waitForSelector("i[title='Notifications']", { timeout: 5000 });
    const icon = this.page.locator("i[title='Notifications']");
    await expect(icon).toBeVisible(); // Optional, to confirm visibility
    await expect(icon).toHaveAttribute('title', 'Notifications'); 

    //PressMethod()
    await this.page.press("//input[@class='form-control']", 'Enter');
    //type method used
    await this.page.type("//input[@class='form-control']", 'Test Enterprise');
    await this.page.press("//input[@class='form-control']", 'Enter');
    await expect(this.page.locator("//a[text()=' Test Enterprise ']")).toBeVisible()
    // await this.page.waitForTimeout(5000)

    //Upload the file in playwright
    await this.page.locator("//div/button/span[@class='cb-button__content']").click()
    await this.page.waitForSelector("//span[text()=' Upload ']");
    await this.page.locator("//span[text()=' Upload ']").click();
    await this.page.setInputFiles('input[type="file"]', 'C:/Users/DS/Downloads/appstore.png');
    await expect(await this.page.locator("//span[text()=' Remove']")).toHaveText('Remove')

    //used click method()
    await this.page.waitForSelector("//div[@class='nav-item ml-3']", { timeout: 9000 });
    await this.page.click("//div[@class='nav-item ml-3']")
    await this.page.click("//span[text()='View Profile']")
    await this.page.check("div input.custom-control-input");
    await this.page.waitForSelector("div input.custom-control-input", { state: 'visible', timeout: 10000 });
    // await expect(this.page.locator("//div/input[@class='custom-control-input']")).toBeVisible()
    await expect(this.page.locator("div input.custom-control-input")).toBeVisible();

  }
}

module.exports = { CBLoginPage };
