const { test, expect } = require('@playwright/test')

test('Double Click Test', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const copyTextBtn = await page.locator("//button[normalize-space()='Copy Text']")
    await copyTextBtn.dblclick();
    const field2 = await page.locator("//input[@id='field2']")
    await expect(field2).toHaveValue('Hello World!')
    await page.waitForTimeout(3000)

})
