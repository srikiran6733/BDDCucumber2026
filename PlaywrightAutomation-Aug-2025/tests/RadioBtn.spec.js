const{test,expect}=require('@playwright/test')

test('Radio Btn Test',async({page})=>{

await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F')
const maleRadioBtn = page.locator("span[class='male'] input")
await expect(maleRadioBtn).toBeVisible();
await expect(maleRadioBtn).not.toBeChecked();
await expect(maleRadioBtn).toBeEnabled();
expect(await maleRadioBtn.isChecked()).toBeFalsy();
await maleRadioBtn.check();
expect(await maleRadioBtn.isChecked()).toBeTruthy();
const feMaleRadioBtn = page.locator("#gender-female")
await expect(feMaleRadioBtn).toBeVisible();
await expect(feMaleRadioBtn).not.toBeChecked();
await expect(feMaleRadioBtn).toBeEnabled();
expect(await feMaleRadioBtn.isChecked()).toBeFalsy();

})
