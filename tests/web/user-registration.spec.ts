/**
 * Test Case: User registration flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the signup page
 * 2) Submit unique account data
 * 3) Verify account creation
 * 4) Continue and verify authenticated navigation
 * 5) Delete the test account
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration test @master @sanity @regression @web', async ({
  homePage,
  loginPage,
  registrationPage,
}) => {
  const account = {
    name: RandomDataUtil.getFullName(),
    email: `pw-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`,
    password: RandomDataUtil.getPassword(12),
  };

  await test.step('1) Navigate to signup', async () => {
    await homePage.clickSignupLogin();
  });

  await test.step('2) Start account registration', async () => {
    await loginPage.startSignup(account.name, account.email);
  });

  await test.step('3) Complete account registration', async () => {
    await registrationPage.completeRegistration(account);
  });

  await test.step('4) Verify account-created confirmation', async () => {
    await expect.poll(() => registrationPage.isAccountCreatedVisible()).toBeTruthy();
  });

  await test.step('5) Continue and verify authenticated navigation', async () => {
    await registrationPage.continueFromAccountCreated();
    await expect(await homePage.isAuthenticatedNavigationVisible()).toBeTruthy();
  });

  await test.step('6) Delete the test account', async () => {
    await homePage.clickDeleteAccount();
    await expect(await homePage.isAccountDeletedVisible()).toBeTruthy();
  });

  console.log('✅ User registration completed successfully');
});
