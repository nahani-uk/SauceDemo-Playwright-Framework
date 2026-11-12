import{test,expect} from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../test-data/testData';
import { ProductsPage } from '../pages/ProductsPage';

test.beforeEach('login to application',async({page})=>{
const loginPg = new LoginPage(page);
const productPg = new ProductsPage(page);


await loginPg.navigatePage();
await loginPg.login(testUsers.valiedUser.username,testUsers.valiedUser.password);
await productPg.addBackpackToCart();
await productPg.selectAddtoCart();

});

test('Verify Cart page', async({page})=>{
    const cartPg = new CartPage(page);

    await expect(cartPg.cartTitle).toBeVisible();
    await expect(cartPg.CartItmNames).toHaveText(['Sauce Labs Backpack']);
});

test('Verify proceed check out', async({page})=>{
    const cartPg = new CartPage(page);

    await cartPg.SelectCheckOut();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
})