import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  private readonly page: Page;

  // Locators
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly searchedProductsTitle: Locator;
  private readonly productCards: Locator;
  private readonly addedConfirmation: Locator;
  private readonly viewCartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsTitle = page.getByText('Searched Products', { exact: true });
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.addedConfirmation = page.getByText('Added!', { exact: true });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
  }

  /** Searches for products by name or category. */
  async search(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm);
    await this.searchButton.click();
  }

  /** Checks whether the searched-products heading is displayed. */
  async isSearchedProductsVisible(): Promise<boolean> {
    return this.searchedProductsTitle.isVisible();
  }

  /** Adds the named product to the cart. */
  async addProductToCart(productName: string): Promise<void> {
    const productCard = this.productCards.filter({ hasText: productName });
    await productCard.scrollIntoViewIfNeeded();
    await productCard.hover();
    const addButton = productCard.locator('.overlay-content a.add-to-cart');
    await addButton.waitFor({ state: 'visible' });
    await addButton.click();
    await this.addedConfirmation.waitFor({ state: 'visible' });
  }

  /** Checks whether the add-to-cart confirmation is displayed. */
  async isProductAddedConfirmationVisible(): Promise<boolean> {
    await this.addedConfirmation.waitFor({ state: 'visible' });
    return this.addedConfirmation.isVisible();
  }

  /** Opens the cart from the add-to-cart confirmation. */
  async openCartFromConfirmation(): Promise<void> {
    await this.viewCartLink.waitFor({ state: 'visible' });
    await this.viewCartLink.click();
  }

  /** Returns the number of product cards displayed in the results. */
  async getProductCardCount(): Promise<number> {
    return this.productCards.count();
  }

  /** Returns product names displayed in the search results. */
  async getProductNames(): Promise<string[]> {
    return this.productCards.locator('.productinfo p').allTextContents();
  }

  /** Opens a category result page using the live category route. */
  async openCategory(categoryId: number): Promise<void> {
    const categoryUrl = new URL(
      `/category_products/${categoryId}`,
      this.page.url(),
    );
    await this.page.goto(categoryUrl.toString());
  }

  /** Opens a brand result page using the live brand route. */
  async openBrand(brandName: string): Promise<void> {
    const brandUrl = new URL(
      `/brand_products/${encodeURIComponent(brandName)}`,
      this.page.url(),
    );
    await this.page.goto(brandUrl.toString());
  }

  /** Checks whether the category or brand heading is visible. */
  async isFilteredHeadingVisible(heading: string): Promise<boolean> {
    return this.page.getByText(heading, { exact: true }).isVisible();
  }
}
