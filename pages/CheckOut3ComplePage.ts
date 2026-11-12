import{Page,Locator} from '@playwright/test';

export class CheckOutCompletePage{

    readonly page: Page;

    readonly checkOutCompleTitle : Locator;
    readonly backHomeBtn : Locator;
    readonly ThankYouTxt : Locator;

constructor (page: Page){
    this.page = page;
    this.checkOutCompleTitle = page.locator('[data-test="title"]');
    this.ThankYouTxt = page.locator('[data-test="complete-header"]');
    this.backHomeBtn = page.locator('[data-test="back-to-products"]');
}

async backtoHOmePage(){
    await this.backHomeBtn.click();
}
}