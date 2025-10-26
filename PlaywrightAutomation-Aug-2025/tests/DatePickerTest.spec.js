const { test, expect } = require('@playwright/test')

test('Selecting the date from the date ppicker', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //await page.locator('#datepicker').fill('09/15/2025')

    const Year = "2026"
    const Month = "December"
    const date = "25"
    await page.locator('#datepicker').click()

    while (true) {
        const currentYear = await page.locator('.ui-datepicker-year').textContent()
        const currentMonth = await page.locator('.ui-datepicker-month').textContent()
        if (currentYear == Year && currentMonth == Month) {
            break;
        }
        await page.locator('//a[@data-handler="next" and @title="Next"]/span').click()
    }

    const dates = await page.$$('a[class="ui-state-default"]')
    /*
    Approach-1 to select the day
    for(let dt of dates){
        if(await dt.textContent()==date){
            await dt.click()
            break;
        }
    }
        */
    //Approach-2 to select the day

    await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

    await page.waitForTimeout(3000)

})