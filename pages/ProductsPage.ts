import { Page,Locator } from "@playwright/test";

export class ProductsPage{

private page: Page;

private BagpackTitle : Locator;
private BagpackAddButton : Locator;
private linkCart :Locator

constructor(page: Page){
    this.page = page;

    this.BagpackTitle  = page.locator(".inventory_item_name");
    this.BagpackAddButton = page.locator(".inventory_item_img")
    this.linkCart = page.locator(".shopping_cart_link");

}
async addFirstItemToCart(){
    await this.BagpackTitle.click();
}

async selectAddtoCart(){
    await this.linkCart.click();
}

}