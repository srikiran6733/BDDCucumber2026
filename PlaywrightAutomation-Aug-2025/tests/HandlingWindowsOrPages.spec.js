const { test, expect, chromium } = require('@playwright/test')

test('Handling windows or pages', async () => {
    //const browser=await chromium.launch({headless:false,slowMo:1000,args:['--start-maximized']})
    const browser = await chromium.launch({ headless: false })
    const context = await browser.newContext()
    const page1 = await context.newPage()
    const page2 = await context.newPage()
    const allPages = context.pages()
    console.log('No Of Pages Created:', allPages.length)

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle("OrangeHRM")
    await page2.goto('https://demoblaze.com/index.html')
    await expect(page2).toHaveTitle("STORE")


})

test.only('Handling multiple windows or pages', async () => {
    //const browser=await chromium.launch({headless:false,slowMo:1000,args:['--start-maximized']})
    const browser = await chromium.launch({ headless: false })
    const context = await browser.newContext()
    const page1 = await context.newPage()


    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle("OrangeHRM")

    const newPagePromise = context.waitForEvent('page');
    await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click();
    const newPage = await newPagePromise;
    await expect(newPage).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM")

    await page1.waitForTimeout(3000)
    await newPage.waitForTimeout(3000)
    await browser.close()
})