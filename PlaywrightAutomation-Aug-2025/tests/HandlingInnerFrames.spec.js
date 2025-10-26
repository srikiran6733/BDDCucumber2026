const{test,expect}=require('@playwright/test')

test('Handling the Inner frames Test ',async ({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/")
const frame3=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
const childFrames = frame3.childFrames()
await childFrames[0].locator("#i9").click();

await page.waitForTimeout(5000)
})