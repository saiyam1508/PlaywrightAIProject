import { Locator, Page } from '@playwright/test';

export class ProductDetailPage {
  private readonly page: Page;

  // Locators
  private readonly productName: Locator;
  private readonly quantity: Locator;
  private readonly addToCartButton: Locator;
  private readonly addedConfirmation: Locator;
  private readonly viewCartLink: Locator;
  private readonly reviewName: Locator;
  private readonly reviewEmail: Locator;
  private readonly reviewText: Locator;
  private readonly reviewSubmit: Locator;
  private readonly reviewSuccess: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productName = page.locator('.product-information h2');
    this.quantity = page.locator('#quantity');
    this.addToCartButton = page.locator('.product-information button.cart');
    this.addedConfirmation = page.getByText('Added!', { exact: true });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    this.reviewName = page.locator('#name');
    this.reviewEmail = page.locator('#email');
    this.reviewText = page.locator('#review');
    this.reviewSubmit = page.locator('#button-review');
    this.reviewSuccess = page.locator('#review-section');
  }

  /** Opens a product detail page by product ID. */
  async open(productId: number): Promise<void> {
    const productUrl = new URL(`/product_details/${productId}`, this.page.url());
    await this.page.goto(productUrl.toString());
  }

  /** Returns the product name. */
  async getProductName(): Promise<string> {
    return (await this.productName.textContent())?.trim() ?? '';
  }

  /** Sets quantity and adds the product to the cart. */
  async addToCart(quantity: number): Promise<void> {
    await this.quantity.fill(String(quantity));
    await this.addToCartButton.click();
  }

  /** Checks whether the add-to-cart confirmation is displayed. */
  async isProductAddedConfirmationVisible(): Promise<boolean> {
    await this.addedConfirmation.waitFor({ state: 'visible' });
    return this.addedConfirmation.isVisible();
  }

  /** Opens the cart from the add-to-cart confirmation. */
  async openCartFromConfirmation(): Promise<void> {
    await this.viewCartLink.click();
  }

  /** Submits a product review. */
  async submitReview(name: string, email: string, review: string): Promise<void> {
    await this.reviewName.fill(name);
    await this.reviewEmail.fill(email);
    await this.reviewText.fill(review);
    await this.reviewSubmit.click();
    await this.page.waitForFunction(
      () => !document.querySelector('#review-section')?.classList.contains('hide'),
    );
  }

  /** Checks whether the product-review confirmation is visible. */
  async isReviewSuccessful(): Promise<boolean> {
    return (await this.reviewSuccess.textContent())?.trim() ===
      'Thank you for your review.';
  }
}
