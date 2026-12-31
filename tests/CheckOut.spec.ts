import{test,expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../test-data/testData';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckOutPage } from '../pages/CheckOut1InfoPage';
import { CheckOutOverviewPage } from '../pages/CheckOut2OverviewPage';
import { CheckOutCompletePage } from '../pages/CheckOut3ComplePage';

//Verify checkout
test.describe('End to end checkout functionality',()=>{

    test('complete Purchase', async({page})=>{
         const loginPg = new LoginPage(page);
         const productPg = new ProductsPage(page);
         const cartPg = new CartPage(page);
         const checkoutPg =new CheckOutPage(page);
         const overviewPg = new CheckOutOverviewPage(page);
         const completePg = new CheckOutCompletePage(page);


         //login
         await loginPg.navigatePage();
         await loginPg.login(testUsers.valiedUser.username, testUsers.valiedUser.password);
         
         //add product to cart and go to cart details
         await productPg.addBackpackToCart();
         await productPg.selectAddtoCart();
         
         //verify cart content
         await expect(cartPg.CartItmNames).toHaveText(["Sauce Labs Backpack"]);

         //start checkout
         await cartPg.SelectCheckOut();
         await checkoutPg.AddCustomerDetail('nadeesha','Karunarathne','BS32 8GB');
         await checkoutPg.ContinueToOverview();

         //finish payment 
         await overviewPg.finishPayment();

         //verify payment complete
         await expect(completePg.checkOutCompleTitle).toHaveText('Checkout: Complete!');
         await expect(completePg.ThankYouTxt).toHaveText(['Thank you for your order!',]);

         
         //Post transaction state of the application: verify completed order clears 
         // the cart and returns to the inventory page.
         await completePg.backtoHOmePage();

         await expect(page).toHaveURL(/inventory.html/);
         await expect(productPg.cartBadge).toHaveCount(0);

    
        })

        // negative Test1
        test('Verify validation Error when last name is missing', async({page})=>{
         const loginPg = new LoginPage(page);
         const productPg = new ProductsPage(page);
         const cartPg = new CartPage(page);
         const checkoutPg =new CheckOutPage(page);
         const overviewPg = new CheckOutOverviewPage(page);
         const completePg = new CheckOutCompletePage(page);

         await loginPg.navigatePage();
         await loginPg.login(testUsers.valiedUser.username, testUsers.valiedUser.password);
         await productPg.addBackpackToCart();
         await productPg.selectAddtoCart();
         await cartPg.SelectCheckOut();
         await checkoutPg.AddCustomerDetail('nadeesha','','BS32 8GB');
         await checkoutPg.ContinueToOverview();
         

         await expect(checkoutPg.errorMsg).toContainText('Error: Last Name is required');
         

        })

        //Negative Test2 : Verify cancellation returns to inventory and preserves the cart
        test("verify cancell transaction", async({page})=>{
            const loginPg =new LoginPage(page);
            const productPg = new ProductsPage(page);
            const cartPg = new CartPage(page);
            const checkoutPg = new CheckOutPage(page);
            const overviewPg = new CheckOutOverviewPage(page);
            const completePg = new CheckOutCompletePage(page);

            await loginPg.navigatePage();
            await loginPg.login(testUsers.valiedUser.username, testUsers.valiedUser.password);
            await productPg.addBackpackToCart();
            await productPg.selectAddtoCart();
            await cartPg.SelectCheckOut();
            await checkoutPg.AddCustomerDetail('Sara','Brown','BS46 9BT');
            await checkoutPg.ContinueToOverview();
            await overviewPg.cancelPayment();

            //verify cancellation of payment returns to inventory page
            await expect(page).toHaveURL(/inventory.html/);
            await expect(productPg.cartBadge).toHaveCount(1);




        })

})
