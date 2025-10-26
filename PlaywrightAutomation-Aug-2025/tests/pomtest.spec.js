const { test, expect } = require('@playwright/test')
import { LoginPage } from '../pages/LoginPage'
import {HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

let page;
test('Login Page Scenario', async ( { page } ) => {

    const loginPage = new LoginPage( page );

    await loginPage.goToLoginpage()
    await loginPage.login("SriKiranch", "test@143")
    await page.waitForTimeout(3000)

//HomePage
const homePage=new HomePage(page);
await homePage.addProductToCart("Samsung galaxy s6")
await homePage.goToCart()
await page.waitForTimeout(3000)


//CartPage
const cart = new CartPage(page);
const isProductAvailable = await cart.checkProductInCart("Samsung galaxy s6")
expect(isProductAvailable).toBe(true);

// 🔄 delete all products from cart
const deleteLinks = page.locator("tbody[id='tbodyid'] tr td a");

while (await deleteLinks.count() > 0) {
    await deleteLinks.first().click();   // always click the first row's delete
    //await page.waitForTimeout(1000);     // wait for DOM update
}
expect(await deleteLinks.count()).toBe(0); // verify all products deleted
}
)