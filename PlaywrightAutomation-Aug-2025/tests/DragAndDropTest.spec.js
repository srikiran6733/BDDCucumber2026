const { test, expect } = require('@playwright/test')

test('Drag And Drop Test', async ({ page })=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const draggable = await page.locator('[id="draggable"] p')
    const droppable = await page.locator('#droppable')

    await draggable.dragTo(droppable)

    await page.waitForTimeout(3000)

})