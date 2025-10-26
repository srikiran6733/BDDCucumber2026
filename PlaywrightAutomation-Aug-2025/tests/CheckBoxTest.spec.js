import { test, expect } from '@playwright/test';

test('checkBox Test', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await expect(page.locator('#sunday')).toBeVisible();
    expect(await page.locator('#sunday').isChecked()).toBeFalsy();
    await page.locator('#sunday').check();
    await expect(page.locator('#sunday')).toBeChecked();

    await page.waitForTimeout(3000)

    const checkboxLocators = [
        "input[id='saturday']",
        "input[id='tuesday']",
        "input[id='thursday']",
    ]
    for (const checkbox of checkboxLocators) {

        await page.locator(checkbox).check();
        await page.waitForTimeout(1000)
    }
    await page.waitForTimeout(2000)

    for (const checkbox of checkboxLocators) {
        if (await page.locator(checkbox).isChecked) {
            await page.locator(checkbox).uncheck();
            await expect(checkbox.toBeChecked).toBeFalsy();

        }
    }
    await page.waitForTimeout(3000)
})