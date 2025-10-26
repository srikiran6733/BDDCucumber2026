const { test, expect } = require('@playwright/test');

test('HardAssertions Test',async({page}) => {
    
    await page.goto('https://demo.nopcommerce.com/register');

    //1.toHaveURL()
    await expect.soft(page).toHaveURL('https://demo.nopcommerce.com/register');
    
    //2.toHaveTitle()
    await expect.soft(page).toHaveTitle('nopCommerce demo store. Register');

    //3.toBeVisible()
    await expect.soft(page.locator("//img[@alt='nopCommerce demo store']")).toBeVisible();

    //4.toBeEnabled()
    await expect.soft(page.locator(".button-1.search-box-button")).toBeEnabled();

    //5.toBeChecked()
    await expect.soft(page.locator('#Newsletter')).toBeChecked();

    //6.toHaveAttribute(
    await expect.soft(page.locator('//input[@name="q"]')).toHaveAttribute('type','text');

    //7.toHaveText()
    await expect.soft(page.locator("//div[@class='page-title']")).toHaveText('Register');

    //8.toContainText()
    await expect.soft(page.locator("//div[@class='page-title']")).toContainText('Reg');

    //9.toHaveValue()
    const searchInput = await page.locator("#small-searchterms")
    searchInput.fill('John');
    await expect.soft(searchInput).toHaveValue('John');

    //10.toHaveCount()
    await expect.soft(page.locator("div[class='footer-upper'] div")).toHaveCount(15);

});