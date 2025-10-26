const{test,expect} = require('@playwright/test')

test('Handling the multi selection dropdown',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.selectOption('#colors',['Red','Blue','Yellow'])

//assertions
const options = await page.$$('#colors option')
await expect(options).toHaveLength(7)
await expect(options.length).toBe(7)

//presence of value
const optionText=await page.locator('#colors').textContent()
await expect(optionText.includes('Yellow')).toBeTruthy();

await page.waitForTimeout(3000)
})