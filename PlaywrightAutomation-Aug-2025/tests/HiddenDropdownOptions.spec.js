const {test,expect}=require('@playwright/test')


test('Hidden dropdown options test',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await page.locator("input[name='username']").fill("Admin");
await page.fill("input[name='password']","admin123");
await page.waitForSelector("//button[@type='submit']");
await page.click("//button[@type='submit']");

await page.click("//span[text()='PIM']")
await page.click("(//div[@class='oxd-select-wrapper']//div/i)[1]");
const options=await page.$$("//div[@role='option']/span");

for(let option of options){
    const val=await option.textContent();
    await page.waitForEvent(val)
    //console.log('val');
    if(val.includes("Full-Time Probation")){
        option.click();
        break;
    }
}


await page.waitForTimeout(5000)
})