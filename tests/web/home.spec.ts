/**
 * Test Case: Homepage subscription and navigation controls
 *
 * Tags: @master @regression @web
 */

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Home page', () => {
  test('Newsletter subscription test @master @regression @web', async ({
    homePage,
  }) => {
    await test.step('1) Submit a subscription email', async () => {
      await homePage.subscribe(`coverage-${Date.now()}@example.com`);
    });

    await test.step('2) Verify subscription confirmation', async () => {
      await expect(await homePage.isSubscriptionSuccessful()).toBeTruthy();
    });

    console.log('✅ Newsletter subscription completed successfully');
  });

  test('Scroll to top test @master @regression @web', async ({ homePage }) => {
    await test.step('1) Scroll down the homepage', async () => {
      await homePage.scrollToBottom();
    });

    await test.step('2) Use the scroll-to-top control', async () => {
      await homePage.scrollToTop();
    });

    await test.step('3) Verify the page scrolled upward', async () => {
      await expect.poll(() => homePage.getScrollY()).toBeLessThan(100);
    });

    console.log('✅ Scroll to top completed successfully');
  });
});
