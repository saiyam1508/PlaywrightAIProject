/**
 * Test Case: Contact Us form
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open Contact us
 * 2) Submit valid contact details
 * 3) Verify success feedback
 */

import { test, expect } from '../../fixtures/pageFixtures';
test('Contact Us test @master @sanity @regression @web', async ({
  homePage,
  contactPage,
}) => {
  await test.step('1) Open Contact us', async () => {
    await homePage.clickContactUs();
  });

  await test.step('2) Submit contact details', async () => {
    await contactPage.submitContactForm(
      'Automation Test User',
      'automation@example.com',
      'Automation Exercise test',
      'This is a Playwright contact form test.',
    );
  });

  await test.step('3) Verify success message', async () => {
    await expect(await contactPage.isSuccessMessageVisible()).toBeTruthy();
  });

  console.log('✅ Contact form submitted successfully');
});
