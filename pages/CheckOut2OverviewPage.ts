import{Page,Locator} from '@playwright/test';

export class CheckOutOverviewPage{
    readonly page : Page;

    readonly overviewPageTitle : Locator;
    readonly bagpackName : Locator;
    readonly paymentInfo :Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;

constructor(page: Page){
    this.page = page;

    this.overviewPageTitle = page.locator('[data-test="title"]');
    this.bagpackName = page.locator('[data-test="inventory-item-name"]');
    this.paymentInfo = page.locator('[data-test="payment-info-value"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
}



async finishPayment(){
    await this.finishButton.click();
}

async cancelPayment(){
    await this.cancelButton.click();
}

}