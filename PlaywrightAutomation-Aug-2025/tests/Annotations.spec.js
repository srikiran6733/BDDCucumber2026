const{test,expect}=require('@playwright/test')

/*
test.only('Annotations test-1',async ({page})=>{
console.log('this is test-1')
})
*/

test.skip('Annotations test-2',async ({page})=>{

console.log('this is test-2')

})

test.fail('Annotations test-3',async ({page})=>{

console.log('this is test-3')

})


test('Annotations test-4',async ({page})=>{

console.log('this is test-4')

})

test('Login test', async ({ page }) => {

    //Login
test.slow();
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