//const{test,expect}= require('@playwright/test');
import {test,expect} from '@playwright/test';
/*
test('locating multiple elements',async({page})=>{

 await page.goto('https://demoblaze.com/');
 const links = await page.$$('a');

 for(const link of links) {
    const linkText = await link.textContent();
   console.log('link text is :',linkText);

 }

});
*/
test('locating multiple products', async({page})=>{

 await page.goto('https://demoblaze.com/');
await page.waitForSelector("//div[@id='tbodyid']//h4/a");
const products=await page.$$("//div[@id='tbodyid']//h4/a");

for(const product of products) {
   const productName = await product.textContent();
   console.log(productName);
}

});