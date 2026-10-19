import { Locator,Page } from "@playwright/test"


export class LoginPage{

    readonly page : Page;
    readonly usernameInput : Locator;
    readonly passwordInput : Locator;
    readonly loginButton : Locator;
    readonly errorMessege : Locator;

    constructor(page:Page){
        this.page =page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessege  = page.locator('[data-test="error"]');

    }   
async navigatePage(){
    await this.page.goto("https://www.saucedemo.com/");
}

async login(userName: string, passward:string){
    await this.usernameInput.fill(userName);
    await this.passwordInput.fill(passward);
    await this.loginButton.click();
}

async displayError(){
    return await this.errorMessege.textContent();
}

}