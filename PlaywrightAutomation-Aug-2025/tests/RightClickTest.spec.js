const{test,expect}=require('@playwright/test')

test('Right click actions test',async({page})=>{

await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html')

const button = await page.locator('.context-menu-one.btn.btn-neutral')
await button.click({button:'right'});

await page.waitForTimeout(3000)
})