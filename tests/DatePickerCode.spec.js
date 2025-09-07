const { test, expect } = require('@playwright/test');

test('Date picker or Calendar code', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const year = '2026';
    const month = 'March';
    const date = '24';

    // Open the date picker
    await page.click('#datepicker');

    // Loop to navigate to the correct year and month
    let maxTries = 10;

    while (maxTries-- > 0) {
        await page.waitForSelector('.ui-datepicker-year', { timeout: 5000 });
        const currentYear = await page.locator('.ui-datepicker-year').textContent();

        await page.waitForSelector('.ui-datepicker-month', { timeout: 5000 });
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();

        if (currentYear.trim() === year && currentMonth.trim() === month) {
            break;
        }

        // Click the next button to move to the next month
        await page.locator('[title="Next"]').click();
        await page.waitForTimeout(500); // Small delay for smooth transitions
    }

    // Now select the date
    await page.locator(`.ui-datepicker-calendar td a:text-is("${date}")`).click();

    // Optional: validate that the selected date is correct
    const selectedDate = await page.inputValue('#datepicker');
    console.log("Selected Date:", selectedDate);
    expect(selectedDate).toContain(`${month.slice(0, 3)}/${date}/`); // e.g., Mar/24/2026
});
