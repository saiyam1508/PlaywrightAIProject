import { Locator, Page } from '@playwright/test';

export class TestCasesPage {
  // Locators
  private readonly heading: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Test Cases', exact: true });
  }

  /** Checks whether the Test Cases page heading is visible. */
  async isTestCasesHeadingVisible(): Promise<boolean> {
    return this.heading.isVisible();
  }
}
