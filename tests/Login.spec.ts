import{test,expect} from '@playwright/test';
import { LoginPage} from '../pages/LoginPage';
import{testUsers} from '../test-data/testData';

//functional Test-input validation
test("Verify Successful Login", async({page}) => {
    const LoginPg = new LoginPage(page);

    await LoginPg.navigatePage();

    await LoginPg.login(
        testUsers.valiedUser.username,
        testUsers.valiedUser.password,
    );
    
    await expect(page).toHaveURL(/inventory.html/);

})

//functional test- negative test
test("verify Invalied Login", async({page})=>{
    const loginPg = new LoginPage(page);

    await loginPg.navigatePage();

    await loginPg.login(
        testUsers.invaliedUser.username,
        testUsers.invaliedUser.password,
    );
    await expect (loginPg.errorMessege).toContainText('Username and password do not match any user in this service');
});

//security test -locked user 
test("Verify Locked User", async ({page})=>{
   const loginPg = new LoginPage(page);

   await loginPg.navigatePage();

   await loginPg.login(
    testUsers.lockedUser.username,
    testUsers.lockedUser.password
   );

   const msg = loginPg.errorMessege;
   await expect(msg).toContainText("Epic sadface: Sorry, this user has been locked out.");
});

//Negative input test -reject SQL injection-like input and doesn't display database-related errors

test("Reject SQL injection like input", async({page})=>{
    const loginPg = new LoginPage(page);

    await loginPg.navigatePage();
    await loginPg.login(
        testUsers.sqlInjectionUser.username,
        testUsers.sqlInjectionUser.password);
    await expect(loginPg.errorMessege).toBeVisible();
    await expect(loginPg.errorMessege).not.toContainText(/SQL|database|syntax error|query field|exception/i);
    
});

//performance test - time taken for login interaction should fail with given glitch user input

test("measure login time", async({page})=>{
    const loginPg = new LoginPage(page);

    await loginPg.navigatePage();
     const startTime = Date.now();
    
    await loginPg.login(
        testUsers.performanceGlitchUser.username,
        testUsers.performanceGlitchUser.password);
    await expect(page).toHaveURL(/inventory.html/);
    
        const endTime = Date.now();
        const loginTime = endTime - startTime;

    console.log(`Time taken to login is ${loginTime} ms`);

    expect(loginTime).toBeLessThan(3000);

    
});

//usability Test : Verify user can navigate between login fields using the keyboard
test("Verify kayboard navigation on login page",async({page}) =>{
   const loginPg = new LoginPage(page);

   await loginPg.navigatePage();
    await page.keyboard.press('Tab');

    await expect(loginPg.usernameInput).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(loginPg.passwordInput).toBeFocused();

})