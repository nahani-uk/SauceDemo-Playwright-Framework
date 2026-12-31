
import {Page,Locator} from "@playwright/test";

export class CartPage{

    readonly page : Page;
    readonly cartTitle : Locator;
    readonly CartItmNames : Locator;
    readonly checkOutBtn : Locator;
    readonly removeLightBtn : Locator;
    readonly contShopping : Locator;

constructor (page:Page){
    this.page = page;
    this.cartTitle = page.getByText("Your Cart");
    this.CartItmNames = page.locator('[data-test="inventory-item-name"]');
    //this.CartItmNames = page.locator(
    //'[data-test="cart-item"] [data-test="inventory-item-name"]');
    this.checkOutBtn = page.locator("[data-test='checkout']")
    this.removeLightBtn = page.locator("[data-test='remove-sauce-labs-backpack']");
    this.contShopping = page.locator("[data-test='continue-shopping']");
}

async SelectCheckOut(){
 await this.checkOutBtn.click();
}

async RemoveLightFromCart(){
this.removeLightBtn.click();
}

async ContinueShopping(){
this.contShopping.click();
}

}