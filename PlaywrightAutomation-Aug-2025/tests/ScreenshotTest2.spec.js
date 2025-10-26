const { test, expect } = require('@playwright/test')

test('Screenshots test', async ({ page }) => {

    await page.goto('https://demoblaze.com/')
    const loginLink = page.locator('#login2')
    await expect(loginLink).toBeVisible()
    await expect(loginLink).toBeEnabled()
    await loginLink.click()
    await page.locator('#loginusername').fill('SriKiranch')
    await page.locator('#loginpassword').fill('test@143')
    await page.click("//button[normalize-space()='Log in']")


//use: {

    //screenshot:'on'
  //},

})
