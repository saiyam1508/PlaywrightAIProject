/**
 * Test Case: External login data
 *
 * Tags: @master @regression @datadriven @web
 */

import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

type LoginDataRow = {
  testName: string;
  email: string;
  password: string;
  expected: 'success' | 'failure';
};

const loginDataPath = path.resolve(
  process.cwd(),
  'testdata/automationexercise_login_data.json',
);
const loginData = DataProvider.readJson(loginDataPath) as LoginDataRow[];

for (const data of loginData) {
  test(`${data.testName} @master @regression @datadriven @web`, async ({
    homePage,
    loginPage,
    page,
  }) => {
    await test.step('1) Open login page', async () => {
      await homePage.clickSignupLogin();
    });

    await test.step('2) Submit external login data', async () => {
      await loginPage.login(data.email, data.password);
    });

    await test.step('3) Validate expected result', async () => {
      if (data.expected === 'success') {
        await expect(await homePage.isAuthenticatedNavigationVisible()).toBeTruthy();
      } else {
        if (data.email === '' || data.password === '') {
          await expect(page).toHaveURL(/\/login/);
        } else {
          await expect(await loginPage.getLoginError()).toBe(
            'Your email or password is incorrect!',
          );
        }
        await expect(await homePage.isAuthenticatedNavigationVisible()).toBeFalsy();
      }
    });
  });
}
