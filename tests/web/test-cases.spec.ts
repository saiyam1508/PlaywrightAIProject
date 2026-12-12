/**
 * Test Case: Test Cases page navigation
 *
 * Tags: @master @sanity @regression @web
 */

import { test, expect } from '../../fixtures/pageFixtures';

test('Test Cases page navigation @master @sanity @regression @web', async ({
  homePage,
  testCasesPage,
}) => {
  await test.step('1) Open Test Cases from the site navigation', async () => {
    await homePage.clickTestCases();
  });

  await test.step('2) Verify the Test Cases heading', async () => {
    await expect(
      await testCasesPage.isTestCasesHeadingVisible(),
    ).toBeTruthy();
  });

  console.log('✅ Test Cases page opened successfully');
});
