import { Locator, Page } from '@playwright/test';


export class CheckOutPage{

    readonly page : Page

    readonly CheckOuttitle: Locator;
    readonly firstName : Locator;
    readonly lastName : Locator;
    readonly postCode : Locator;
    readonly continueBtn : Locator;
    readonly errorMsg: Locator;

constructor(page: Page){
    this.page = page;
    this.CheckOuttitle =page.locator('[data-test="title"]');
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postCode = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');
    this.errorMsg = page.locator('[data-test="error"]');
}


async AddCustomerDetail(firstName: string, lName: string, postCode: string ){

    await this.firstName.fill(firstName);
    await this.lastName.fill(lName);
    await this.postCode.fill(postCode);
   
}

async ContinueToOverview() {
        await this.continueBtn.click();
    }


}