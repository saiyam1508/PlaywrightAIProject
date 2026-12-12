/**
 * Test Case: Product detail page flows
 *
 * Tags: @master @sanity @regression @web
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test.describe('Product detail page', () => {
  test('Product quantity test @master @sanity @regression @web', async ({
    homePage,
    productDetailPage,
    cartPage,
  }) => {
    await test.step('1) Open Blue Top product details', async () => {
      await homePage.clickProducts();
      await productDetailPage.open(1);
      await expect(await productDetailPage.getProductName()).toBe('Blue Top');
    });

    await test.step('2) Set quantity and add to cart', async () => {
      await productDetailPage.addToCart(3);
      await expect(
        await productDetailPage.isProductAddedConfirmationVisible(),
      ).toBeTruthy();
    });

    await test.step('3) Verify cart quantity', async () => {
      await productDetailPage.openCartFromConfirmation();
      await expect(await cartPage.getProductQuantity('Blue Top')).toBe('3');
    });

    console.log('✅ Product quantity completed successfully');
  });

  test('Product review test @master @regression @web', async ({
    homePage,
    productDetailPage,
  }) => {
    await test.step('1) Open a product detail page', async () => {
      await homePage.clickProducts();
      await productDetailPage.open(1);
    });

    await test.step('2) Submit a product review', async () => {
      await productDetailPage.submitReview(
        RandomDataUtil.getFullName(),
        RandomDataUtil.getEmail(),
        'This is a useful Playwright coverage review.',
      );
    });

    await test.step('3) Verify review confirmation', async () => {
      await expect(await productDetailPage.isReviewSuccessful()).toBeTruthy();
    });

    console.log('✅ Product review completed successfully');
  });
});
