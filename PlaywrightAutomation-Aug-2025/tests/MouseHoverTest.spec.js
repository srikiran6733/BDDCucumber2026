const{test,expect}=require('@playwright/test')

test('Mouse Hover Test',async({page})=>{

await page.goto('https://tutorialsninja.com/demo/index.php')
await page.waitForLoadState('domcontentloaded')
const desktop = await page.locator("//a[normalize-space()='Desktops']")
const macBook = await page.locator("//a[normalize-space()='Mac (1)']")
const showAllDesktops = await page.locator("//a[normalize-space()='Show AllDesktops']")

await desktop.hover();
//await macBook.hover();
await showAllDesktops.click(); 

})