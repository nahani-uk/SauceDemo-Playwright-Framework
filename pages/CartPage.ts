
import {Page,Locator} from "@playwright/test";

export class CartPage{

    readonly page : Page;
    readonly cartTitle : Locator;
    readonly CartItmNames : Locator;
    readonly checkOutBtn : Locator;

constructor (page:Page){
    this.page = page;
    this.cartTitle = page.getByText("Your Cart");
    this.CartItmNames = page.locator('[data-test="inventory-item-name"]');
    //this.CartItmNames = page.locator(
    //'[data-test="cart-item"] [data-test="inventory-item-name"]');
    this.checkOutBtn = page.locator("[data-test='checkout']")
}

async SelectCheckOut(){
 await this.checkOutBtn.click();
}

}