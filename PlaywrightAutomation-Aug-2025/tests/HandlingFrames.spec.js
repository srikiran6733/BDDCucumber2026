const{test,expect}=require('@playwright/test')

test('Handling Frames Test', async({page})=>{

await page.goto('https://ui.vision/demo/webtest/frames/')

/** 
//Approach 1
await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']").fill("GeethaSree")
*/

//Approach 2
const frame = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"})
await frame.fill("[name='mytext1']","GeethaSree")
await page.waitForTimeout(5000)

})