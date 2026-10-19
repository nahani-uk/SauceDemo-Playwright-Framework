import{test,expect} from '@playwright/test';
import { LoginPage} from '../pages/LoginPage';

test("Verify Successful Login", async({page}) => {

    const LoginPg = new LoginPage(page);

    await LoginPg.navigatePage();

    await LoginPg.login("standard_user","secret_sauce");
    
    await expect(page).toHaveURL(/inventory.html/);

})

