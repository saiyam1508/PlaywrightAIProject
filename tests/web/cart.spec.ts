/**
 * Test Case: Shopping cart flows
 *
 * Tags: @master @sanity @regression @web
 */

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Shopping cart', () => {
  test('Add product to cart test @master @sanity @regression @web', async ({
    homePage,
    productsPage,
    cartPage,
  }) => {
    await test.step('1) Open products and add Blue Top', async () => {
      await homePage.clickProducts();
      await productsPage.addProductToCart('Blue Top');
    });

    await test.step('2) Verify add-to-cart confirmation', async () => {
      await expect(await productsPage.isProductAddedConfirmationVisible()).toBeTruthy();
    });

    await test.step('3) Open cart and verify product', async () => {
      await productsPage.openCartFromConfirmation();
      await expect(await cartPage.isProductPresent('Blue Top')).toBeTruthy();
      await expect((await cartPage.getProductQuantity('Blue Top'))?.trim()).toBe('1');
    });

    console.log('✅ Product added to cart successfully');
  });

  test('Shopping cart removal test @master @sanity @regression @web', async ({
    homePage,
    productsPage,
    cartPage,
  }) => {
    await test.step('1) Add Blue Top to cart', async () => {
      await homePage.clickProducts();
      await productsPage.addProductToCart('Blue Top');
      await productsPage.openCartFromConfirmation();
    });

    await test.step('2) Remove the product', async () => {
      await cartPage.removeProduct('Blue Top');
    });

    await test.step('3) Verify empty-cart state', async () => {
      await expect(await cartPage.isEmptyCartMessageVisible()).toBeTruthy();
    });

    console.log('✅ Product removed from cart successfully');
  });
});
