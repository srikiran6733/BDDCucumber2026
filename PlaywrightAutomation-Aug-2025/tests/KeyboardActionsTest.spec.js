const{test,expect}=require('@playwright/test')

test('KeyboardActions Test',async({page})=>{

await page.goto('https://gotranscript.com/text-compare')

const textbox1 = await page.locator("//textarea[@name='text1']")
const textbox2 = await page.locator("//textarea[@name='text2']")

await textbox1.fill("WelCome To Test Automation")

await page.keyboard.press('Control+A')
await page.keyboard.press('Control+C')
await page.keyboard.press("Tab")
await page.keyboard.press('Control+V')

await page.locator("//button[@id='recaptcha']").click();
const sucMsg = await page.locator("//div[@class='alert alert-info']").textContent()
// trim removes extra spaces/newlines
  await expect(sucMsg.trim()).toBe("WelCome To Test Automation");

  

await page.waitForTimeout(3000)

})