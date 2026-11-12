import{test,expect} from '@playwright/test';
import { LoginPage} from '../pages/LoginPage';
import{testUsers} from '../test-data/testData';

test("Verify Successful Login", async({page}) => {
    const LoginPg = new LoginPage(page);

    await LoginPg.navigatePage();

    await LoginPg.login(
        testUsers.valiedUser.username,
        testUsers.valiedUser.password,
    );
    
    await expect(page).toHaveURL(/inventory.html/);

})

test("verify Invalied Login", async({page})=>{
    const loginPg = new LoginPage(page);

    await loginPg.navigatePage();

    await loginPg.login(
        testUsers.invaliedUser.username,
        testUsers.invaliedUser.password,
    );
    await expect (loginPg.errorMessege).toContainText('Username and password do not match any user in this service');
});

test("Verify Locked User", async ({page})=>{
   const loginPg = new LoginPage(page);

   await loginPg.navigatePage();

   await loginPg.login(
    testUsers.lockedUser.username,
    testUsers.lockedUser.password
   );

   const msg = loginPg.errorMessege;
   await expect(msg).toContainText("Epic sadface: Sorry, this user has been locked out.");
})