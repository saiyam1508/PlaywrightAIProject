/**
 * Test Case: Product listing, search, category, and brand flows
 *
 * Tags: @master @sanity @regression @web
 */

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Products page', () => {
  test('Product search test @master @sanity @regression @web', async ({
    homePage,
    productsPage,
  }) => {
    await test.step('1) Open products', async () => {
      await homePage.clickProducts();
    });

    await test.step('2) Search for top products', async () => {
      await productsPage.search('top');
    });

    await test.step('3) Verify searched-products results', async () => {
      await expect(await productsPage.isSearchedProductsVisible()).toBeTruthy();
      await expect(await productsPage.getProductCardCount()).toBeGreaterThan(0);

      const productNames = await productsPage.getProductNames();
      expect(productNames.length).toBeGreaterThan(0);
    });

    console.log('✅ Product search completed successfully');
  });

  test('Category filtering test @master @regression @web', async ({
    homePage,
    productsPage,
  }) => {
    await test.step('1) Open Women Tops category', async () => {
      await homePage.clickProducts();
      await productsPage.openCategory(2);
    });

    await test.step('2) Verify filtered products', async () => {
      await expect(
        await productsPage.isFilteredHeadingVisible('Women - Tops Products'),
      ).toBeTruthy();
      await expect(await productsPage.getProductCardCount()).toBeGreaterThan(0);
    });

    console.log('✅ Category filtering completed successfully');
  });

  test('Brand filtering test @master @regression @web', async ({
    homePage,
    productsPage,
  }) => {
    await test.step('1) Open Polo brand', async () => {
      await homePage.clickProducts();
      await productsPage.openBrand('Polo');
    });

    await test.step('2) Verify brand products', async () => {
      await expect(
        await productsPage.isFilteredHeadingVisible('Brand - Polo Products'),
      ).toBeTruthy();
      await expect(await productsPage.getProductCardCount()).toBeGreaterThan(0);
    });

    console.log('✅ Brand filtering completed successfully');
  });
});
