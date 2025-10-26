const{test,expect} = require('@playwright/test')

test('Dropdown options selection',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
//await page.locator('#country').selectOption('India')
//await page.locator('#country').selectOption({label:'India'})
//await page.locator('#country').selectOption({index:2})
//await page.selectOption('#country','India')

//check number of dropdown options
//const options=await page.$$('#country option')
//console.log('number of options count is :',options.length)
/*
const options=await page.$$('#country option')
let available=false
for(const option of options){
const value=await option.textContent();
if(value.includes('India')){
available=true
}
}
expect(available).toBeTruthy();
*/

const options=await page.$$('#country option')
for(const option of options){
let value=await option.textContent();
if(value.includes('india')){
await page.selectOption('#country', value)
break;
}
}

await page.waitForTimeout(3000)
})