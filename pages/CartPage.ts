import { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly cartRows: Locator;
  private readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.getByText(/Cart is empty!/);
  }

  /** Checks whether the named product is present in the cart. */
  async isProductPresent(productName: string): Promise<boolean> {
    return this.cartRows.filter({ hasText: productName }).isVisible();
  }

  /** Returns the quantity for the named product. */
  async getProductQuantity(productName: string): Promise<string | null> {
    const row = this.cartRows.filter({ hasText: productName });
    return row.locator('.cart_quantity button').textContent();
  }

  /** Removes the named product from the cart. */
  async removeProduct(productName: string): Promise<void> {
    const row = this.cartRows.filter({ hasText: productName });
    await row.locator('a.cart_quantity_delete').click();
    await row.waitFor({ state: 'detached' });
  }

  /** Checks whether the cart is empty. */
  async isEmptyCartMessageVisible(): Promise<boolean> {
    await this.emptyCartMessage.waitFor({ state: 'visible' });
    return this.emptyCartMessage.isVisible();
  }
}
