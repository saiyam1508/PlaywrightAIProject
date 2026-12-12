import { Locator, Page } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly signupLoginLink: Locator;
  private readonly productsLink: Locator;
  private readonly cartLink: Locator;
  private readonly contactLink: Locator;
  private readonly logoutLink: Locator;
  private readonly deleteAccountLink: Locator;
  private readonly loggedInText: Locator;
  private readonly testCasesLink: Locator;
  private readonly subscriptionEmail: Locator;
  private readonly subscriptionButton: Locator;
  private readonly subscriptionSuccess: Locator;
  private readonly scrollUpButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.signupLoginLink = page.locator('header a[href="/login"]');
    this.productsLink = page.locator('header a[href="/products"]');
    this.cartLink = page.locator('header a[href="/view_cart"]');
    this.contactLink = page.locator('header a[href="/contact_us"]');
    this.logoutLink = page.locator('header a[href="/logout"]');
    this.deleteAccountLink = page.locator('header a[href="/delete_account"]');
    this.loggedInText = page.locator('header').getByText(/Logged in as/);
    this.testCasesLink = page.locator('header a[href="/test_cases"]');
    this.subscriptionEmail = page.locator('#susbscribe_email');
    this.subscriptionButton = page.locator('#subscribe');
    this.subscriptionSuccess = page.locator('.alert-success');
    this.scrollUpButton = page.locator('#scrollUp');
  }

  /** Navigates to the signup and login page. */
  async clickSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  /** Navigates to the products page. */
  async clickProducts(): Promise<void> {
    await this.productsLink.click();
  }

  /** Navigates to the shopping cart page. */
  async clickCart(): Promise<void> {
    await this.cartLink.click();
  }

  /** Navigates to the contact page. */
  async clickContactUs(): Promise<void> {
    await this.contactLink.click();
  }

  /** Logs out the current user. */
  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }

  /** Deletes the current user account. */
  async clickDeleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }

  /** Checks whether the user is authenticated. */
  async isLoggedIn(name: string): Promise<boolean> {
    return this.loggedInText.filter({ hasText: name }).isVisible();
  }

  /** Checks whether logout and delete account navigation is displayed. */
  async isAuthenticatedNavigationVisible(): Promise<boolean> {
    return (await this.logoutLink.isVisible()) && (await this.deleteAccountLink.isVisible());
  }

  /** Checks whether the account-deleted confirmation is visible. */
  async isAccountDeletedVisible(): Promise<boolean> {
    const confirmation = this.page.locator('[data-qa="account-deleted"]');
    await confirmation.waitFor({ state: 'visible' });
    return confirmation.isVisible();
  }

  /** Navigates to the Test Cases page. */
  async clickTestCases(): Promise<void> {
    await this.testCasesLink.click();
  }

  /** Subscribes to the homepage newsletter. */
  async subscribe(email: string): Promise<void> {
    await this.subscriptionEmail.fill(email);
    await this.subscriptionButton.click();
  }

  /** Checks for the successful subscription message. */
  async isSubscriptionSuccessful(): Promise<boolean> {
    await this.subscriptionSuccess.waitFor({ state: 'visible' });
    return (await this.subscriptionSuccess.textContent())?.includes(
      'You have been successfully subscribed!',
    ) ?? false;
  }

  /** Clicks the scroll-to-top control when available. */
  async scrollToTop(): Promise<void> {
    await this.scrollUpButton.click();
  }

  /** Scrolls the homepage to the bottom. */
  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  /** Returns the current vertical scroll position. */
  async getScrollY(): Promise<number> {
    return this.page.evaluate(() => window.scrollY);
  }
}
