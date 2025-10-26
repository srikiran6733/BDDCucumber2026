const { test, expect } = require('@playwright/test')

test('Handling the Web Tables Test', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    const table = page.locator('#productTable')

    // tbody rows, not thead
    const rows = table.locator('tbody tr')
    console.log('Number of rows are:', await rows.count())
    await expect(rows).toHaveCount(5)

    // header columns
    const columns = table.locator('thead tr th')
    console.log('Number of columns are:', await columns.count())
    await expect(columns).toHaveCount(4)

    // find the row containing "Smartphone"
    /** 
     * Approach-2
      const matchedRow = rows.filter({ 
        has:page.locator('td'),
        hasText: 'Smartphone' })
    
      // check the checkbox in that row
      await matchedRow.locator('input[type=checkbox]').check()
    */
    /*
    approach-3
    await selectProduct(rows,page,'Smartphone');
    await selectProduct(rows,page,'Tablet');
    await selectProduct(rows,page,'Wireless Earbuds');
    */
    /**
     //approach-4
     //print all the products from the page
     for (let i = 0; i < await rows.count(); i++) {
         const row = rows.nth(i);
         const tds = row.locator('td');
         for (let j = 0; j < await tds.count()-1; j++) {
             console.log(await tds.nth(j).textContent())
         }
     }
     */
    const pages = await page.locator('.pagination li a')
   console.log('Number of pages are :', await pages.count());
    for (let p = 0; p < await pages.count(); p++) {
        if (p > 0) {
            await pages.nth(p).click();
        }
        for (let i = 0; i < await rows.count(); i++) {
            const row = rows.nth(i);
            const tds = row.locator('td');
            for (let j = 0; j < await tds.count()-1; j++) {
                console.log(await tds.nth(j).textContent());
            }
        }
        await page.waitForTimeout(3000)
    }

    await page.waitForTimeout(2000)

})
async function selectProduct(rows, page, name) {
    const matchedRow = rows.filter({
        has: page.locator('td'),
        hasText: name
    })

    // check the checkbox in that row
    await matchedRow.locator('input[type=checkbox]').check()
}