/**
 * Test Case: Login and logout flows
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Create a disposable account
 * 2) Log out
 * 3) Verify valid login
 * 4) Verify logout
 * 5) Verify invalid login
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { RegistrationPage } from '../../pages/RegistrationPage';

async function createAccount(
  homePage: HomePage,
  loginPage: LoginPage,
  registrationPage: RegistrationPage,
) {
  const account = {
    name: RandomDataUtil.getFullName(),
    email: `pw-login-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`,
    password: RandomDataUtil.getPassword(12),
  };

  await homePage.clickSignupLogin();
  await loginPage.startSignup(account.name, account.email);
  await registrationPage.completeRegistration(account);
  await expect.poll(() => registrationPage.isAccountCreatedVisible()).toBeTruthy();
  await registrationPage.continueFromAccountCreated();
  return account;
}

test('Valid login test @master @sanity @regression @web', async ({
  homePage,
  loginPage,
  registrationPage,
}) => {
  const account = await test.step('1) Create and log out of a disposable account', async () => {
    const createdAccount = await createAccount(homePage, loginPage, registrationPage);
    await homePage.clickLogout();
    return createdAccount;
  });

  await test.step('2) Log in with valid credentials', async () => {
    await homePage.clickSignupLogin();
    await loginPage.login(account.email, account.password);
  });

  await test.step('3) Verify authenticated navigation', async () => {
    await expect(await homePage.isLoggedIn(account.name)).toBeTruthy();
    await expect(await homePage.isAuthenticatedNavigationVisible()).toBeTruthy();
  });

  await test.step('4) Clean up the account', async () => {
    await homePage.clickDeleteAccount();
  });

  console.log('✅ Valid login completed successfully');
});

test('Invalid login test @master @sanity @regression @web', async ({
  homePage,
  loginPage,
}) => {
  await test.step('1) Navigate to login', async () => {
    await homePage.clickSignupLogin();
  });

  await test.step('2) Submit invalid credentials', async () => {
    await loginPage.login(
      `invalid-${Date.now()}@example.invalid`,
      'invalid-password',
    );
  });

  await test.step('3) Verify login failure', async () => {
    await expect(await loginPage.getLoginError()).toBe(
      'Your email or password is incorrect!',
    );
  });

  console.log('✅ Invalid login rejected as expected');
});

test('Logout test @master @sanity @regression @web', async ({
  homePage,
  loginPage,
  registrationPage,
}) => {
  const account = await test.step('1) Create a disposable logged-in account', async () =>
    createAccount(homePage, loginPage, registrationPage),
  );

  await test.step('2) Log out', async () => {
    await homePage.clickLogout();
  });

  await test.step('3) Verify logged-out state', async () => {
    await expect(await loginPage.isLoginPageVisible()).toBeTruthy();
    await expect(await homePage.isAuthenticatedNavigationVisible()).toBeFalsy();
  });

  void account;
  console.log('✅ Logout completed successfully');
});
