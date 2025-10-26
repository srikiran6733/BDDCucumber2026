import { test, expect } from '@playwright/test'

test('Login test', async ({ page }) => {

    //Login

    await page.goto('https://demoblaze.com/')
    const loginLink = page.locator('#login2')
    await expect(loginLink).toBeVisible()
    await expect(loginLink).toBeEnabled()
    await loginLink.click()
    await page.locator('#loginusername').fill('SriKiranch')
    await page.locator('#loginpassword').fill('test@143')
    await page.click("//button[normalize-space()='Log in']")

    //HomePage
    const userName = await page.locator("//li[@class='nav-item']/a[@id='nameofuser']")
    await expect(userName).toContainText('Welcome SriKiranch')
    const products = await page.locator('div[id="tbodyid"] div div a img')
    await expect(products).toHaveCount(9)

    //logout
    await page.locator('#logout2').click()

})

test('AddToCart test', async ({ page }) => {

    //Login
    await page.goto('https://demoblaze.com/')
    const loginLink = page.locator('#login2')
    await expect(loginLink).toBeVisible()
    await expect(loginLink).toBeEnabled()
    await loginLink.click()
    await page.locator('#loginusername').fill('SriKiranch')
    await page.locator('#loginpassword').fill('test@143')
    await page.click("//button[normalize-space()='Log in']")

    //HomePage
    await page.locator("//h4[@class='card-title']/a[text()='Samsung galaxy s6']").click()
    await page.click("//a[normalize-space()='Add to cart']")

    page.on('dialog', async dialog => {
        dialog.message().match('Product added.')
        dialog.accept()
    });

    //logout
    await page.locator('#logout2').click()

})