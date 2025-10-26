const { test, expect } = require('@playwright/test')

test('Screenshots test', async ({ page }) => {

    await page.goto('https://tutorialsninja.com/demo/index.php')
    await page.screenshot({ path: 'Screenshots/' + Date.now() + 'Homepage.png' })

})

test('Full page Screenshots test', async ({ page }) => {

    await page.goto('https://tutorialsninja.com/demo/index.php')
    await page.screenshot({ path: 'Screenshots/' + Date.now() + 'Fullpage.png', fullPage: true })

})

test('iPhone Element Screenshots test', async ({ page }) => {

    await page.goto('https://tutorialsninja.com/demo/index.php')
    await page.locator("(//div[@class='product-thumb transition'])[2]").screenshot({ path: 'Screenshots/' + Date.now() + 'iPhoneElement.png' })

})