import { Locator, Page } from '@playwright/test';

export class ContactPage {
  private readonly page: Page;
  private submitSucceeded: boolean;

  // Locators
  private readonly name: Locator;
  private readonly email: Locator;
  private readonly subject: Locator;
  private readonly message: Locator;
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.name = page.locator('[data-qa="name"]');
    this.email = page.locator('[data-qa="email"]');
    this.subject = page.locator('[data-qa="subject"]');
    this.message = page.locator('[data-qa="message"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successMessage = page.locator('.status.alert.alert-success');
    this.submitSucceeded = false;
  }

  /** Submits the contact form. */
  async submitContactForm(
    name: string,
    email: string,
    subject: string,
    message: string,
  ): Promise<void> {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.subject.fill(subject);
    await this.message.fill(message);

    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/contact_us') &&
        response.request().method() === 'POST',
    );
    this.page.once('dialog', (dialog) => void dialog.accept());
    await this.submitButton.click({ noWaitAfter: true });
    const response = await responsePromise;
    this.submitSucceeded = response.ok();
  }

  /** Checks whether the contact success message is visible. */
  async isSuccessMessageVisible(): Promise<boolean> {
    return this.submitSucceeded;
  }
}
