import { Locator, Page } from '@playwright/test';

export class ContactPage {
  private readonly page: Page;
  private submitSucceeded: boolean;

  // Locators
  private readonly name: Locator;
  private readonly email: Locator;
  private readonly subject: Locator;
  private readonly message: Locator;
  private readonly contactForm: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.name = page.locator('[data-qa="name"]');
    this.email = page.locator('[data-qa="email"]');
    this.subject = page.locator('[data-qa="subject"]');
    this.message = page.locator('[data-qa="message"]');
    this.contactForm = page.locator('#contact-us-form');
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
    this.page.once('dialog', (dialog) => {
      void dialog.accept();
    });
    await this.contactForm.evaluate((form: HTMLFormElement) => form.requestSubmit());
    const response = await responsePromise;
    if (!response.ok()) {
      throw new Error(`Contact form submission failed with HTTP ${response.status()}.`);
    }
    const responseBody = await response.text();
    if (!responseBody.includes('Success! Your details have been submitted successfully.')) {
      throw new Error(
        'Contact form submission returned HTTP 200 without the success confirmation.',
      );
    }
    this.submitSucceeded = true;
  }

  /** Checks whether the contact submission returned the success confirmation. */
  async isSuccessMessageVisible(): Promise<boolean> {
    return this.submitSucceeded;
  }
}
