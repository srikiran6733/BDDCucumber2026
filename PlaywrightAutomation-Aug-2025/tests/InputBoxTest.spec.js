const{test,expect}=require('@playwright/test')

test('input box test',async({page})=>{

await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F')
const firstNameEditbox = await page.locator('#FirstName');
await expect(firstNameEditbox).toBeVisible();
await expect(firstNameEditbox).toBeEnabled();
await expect(firstNameEditbox).toBeEditable();
await expect(firstNameEditbox).toBeEmpty();

})