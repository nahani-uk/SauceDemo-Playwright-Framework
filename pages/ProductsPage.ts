import { Page,Locator } from "@playwright/test";

export class ProductsPage{

readonly page: Page;

readonly productPageTitle : Locator;
readonly BagpackAddButton : Locator;
readonly lightAddButton : Locator;
readonly BagpackRemoveButton : Locator;
readonly cartBadge : Locator;
readonly linkCart :Locator;
readonly sortDropdown : Locator;
readonly productNames : Locator;
readonly productPrices : Locator;


constructor(page: Page){
    this.page = page;

    this.productPageTitle = page.locator("span[data-test='title']")//*
    this.BagpackAddButton  = page.locator("[data-test='add-to-cart-sauce-labs-backpack']");
    this.lightAddButton = page.locator("[data-test='add-to-cart-sauce-labs-bike-light']");
    this.BagpackRemoveButton = page.locator('#remove-sauce-labs-backpack');
    this.linkCart = page.locator(".shopping_cart_link");
    this.cartBadge =page.locator("span[data-test='shopping-cart-badge']"); //*
    this.sortDropdown = page.locator(".product_sort_container")
    this.productNames = page.locator('[data-test="inventory-item-name"]')//*
    this.productPrices = page.locator(".inventory_item_price")//*

}



async addBackpackToCart(){
    await this.BagpackAddButton.click();
}

async addLightToCart(){
  await this.lightAddButton.click();   
}

async removeBagpackFromCart(){
    await this.BagpackRemoveButton.click();

}

async selectAddtoCart(){
    await this.linkCart.click();
}

async sortEliments(option : string){
    await this.sortDropdown.selectOption({label : option});
}

}