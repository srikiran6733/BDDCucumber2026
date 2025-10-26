import{test,expect}from'@playwright/test';

test('Locators test', async({page})=>{
    
    await page.goto('https://demoblaze.com/');
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("SriKiranch");
    await page.locator("#loginpassword").fill("test@143");
    await page.locator('//button[text()="Log in"]').click();
    await expect(page.locator("#nameofuser")).toHaveText("Welcome SriKiranch");
    await expect(page.locator("#cat")).toHaveText("CATEGORIES");
    await expect(page.locator("#logout2")).toBeVisible();
    await expect(page.locator("#logout2")).toBeEnabled();
    await page.locator("#logout2").click();

});