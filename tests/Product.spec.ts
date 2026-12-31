import{test,expect} from '@playwright/test';
import { ProductsPage} from '../pages/ProductsPage';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../test-data/testData';


test.describe("All productpage tests", ()=>{
    test.beforeEach("login first", async({page})=>{
           const loginPage =new LoginPage(page);

           await loginPage.navigatePage();
           await loginPage.login(
            testUsers.valiedUser.username,
            testUsers.valiedUser.password
        );
    });

    test("display product page Title", async ({page}) =>{
        const productPage = new ProductsPage(page);

        await expect(productPage.productPageTitle).toBeVisible();
    });

    test("Add product to cart", async({page})=>{
        const productpage =new ProductsPage(page);

        await productpage.addBackpackToCart();

        await expect(productpage.BagpackRemoveButton).toBeVisible();
        await expect(productpage.cartBadge).toHaveCount(1);
    });

    test("add multiple products to cart",async({page})=>{
        const productPg = new ProductsPage(page);
         
        await productPg.addBackpackToCart();
        await productPg.addLightToCart();

        await expect(productPg.cartBadge).toHaveText('2');
    });

    test("remove product from cart", async({page}) =>{
            const productPage = new ProductsPage(page);

            await productPage.addBackpackToCart();
            await productPage.removeBagpackFromCart();

            await expect(productPage.cartBadge).toHaveCount(0);
            await expect(productPage.BagpackAddButton).toBeVisible();
    });

    test('Go cart Details', async({page})=>{
        const produtPage = new ProductsPage(page);

        await produtPage.addBackpackToCart();
        await produtPage.selectAddtoCart();

        await expect(page).toHaveURL(/cart.html/);
    })

    test('sort product from law to high', async({page})=>{
        const productPage = new ProductsPage(page);

       
        await productPage.sortEliments('Price (low to high)');

        await expect(productPage.productNames.first()).toHaveText('Sauce Labs Onesie');
        await expect(productPage.productPrices.first()).toHaveText('$7.99');
    });

    test('sort product from Z to A', async({page})=>{
        const productPg = new ProductsPage(page);

        await productPg.sortEliments('Name (Z to A)');
        await expect (productPg.productNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
        await expect (productPg.productPrices.first()).toHaveText('$15.99');
   
    })

})