const{test,expect}=require('@playwright/test')

test.skip('HandlingAlerts Test',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog', async dialog=>{

expect(dialog.type()).toContain('alert')
expect(dialog.message()).toContain('I am an alert box!')
dialog.accept();


})
await page.click('#alertBtn')
//await expect(page.locator('demo')).toHaveText('You pressed OK!')
await page.waitForTimeout(5000)

})

test.skip('Handling Confirmation Alerts Test',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog', async dialog=>{

expect(dialog.type()).toContain('confirm')
expect(dialog.message()).toContain('Press a button!')
dialog.accept();


})
await page.click('#confirmBtn')
await expect(page.locator('#demo')).toHaveText('You pressed OK!')
await page.waitForTimeout(5000)

})

test('Handling Prompt Alerts Test',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog', async dialog=>{

expect(dialog.type()).toContain('prompt')
expect(dialog.message()).toContain('Please enter your name:')
dialog.accept('GeethaSree');


})
await page.click('#promptBtn')
await expect(page.locator('#demo')).toHaveText('Hello GeethaSree! How are you today?')
await page.waitForTimeout(5000)

})
