import { test, expect } from '@playwright/test';

test('Handling the auto suggestions', async ({ page }) => {
  await page.goto('https://www.redbus.in/');

  // Open the "From" field
  await page.getByRole('button', { name: 'From' }).click();

  // Fill the textbox inside the dialog
  await page.getByRole('textbox', { name: 'From' }).fill('Delhi');
await page.waitForSelector("//div[contains(@class,'searchSuggestionWrapper')]//div[@role='heading']")
const options=await page.$$("//div[contains(@class,'searchSuggestionWrapper')]//div[@role='heading']")
for(let option of options){
   const value=option.textContent();
   if(options.includes("Majnu Ka Tilla, Delhi")){
    option.click()
    break;
   }
}

  await page.waitForTimeout(3000);
});
