import { Locator, Page } from '@playwright/test';
import { RandomDataUtil } from '../utils/dataGenerator';

export type AccountData = {
  name: string;
  email: string;
  password: string;
};

export class RegistrationPage {
  private readonly page: Page;

  // Locators
  private readonly name: Locator;
  private readonly email: Locator;
  private readonly password: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly address: Locator;
  private readonly address2: Locator;
  private readonly country: Locator;
  private readonly state: Locator;
  private readonly city: Locator;
  private readonly zipcode: Locator;
  private readonly mobileNumber: Locator;
  private readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.name = page.locator('[data-qa="name"]');
    this.email = page.locator('[data-qa="email"]');
    this.password = page.locator('[data-qa="password"]');
    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.address = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');
    this.country = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobileNumber = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
  }

  /** Creates an account using unique generated values. */
  async completeRegistration(account: AccountData): Promise<void> {
    await this.page.locator('#id_gender1').check();
    await this.password.fill(account.password);
    await this.page.locator('[data-qa="days"]').selectOption('10');
    await this.page.locator('[data-qa="months"]').selectOption('5');
    await this.page.locator('[data-qa="years"]').selectOption('1995');
    await this.firstName.fill(RandomDataUtil.getFirstName());
    await this.lastName.fill(RandomDataUtil.getLastName());
    await this.address.fill(RandomDataUtil.getStreetAddress());
    await this.address2.fill('');
    await this.country.selectOption('United States');
    await this.state.fill(RandomDataUtil.getState());
    await this.city.fill(RandomDataUtil.getCity());
    await this.zipcode.fill('90001');
    await this.mobileNumber.fill(RandomDataUtil.getPhoneNumber());
    await this.createAccountButton.click();
  }

  /** Checks whether the account-created confirmation is visible. */
  async isAccountCreatedVisible(): Promise<boolean> {
    return this.page.locator('[data-qa="account-created"]').isVisible();
  }

  /** Continues from the account-created page. */
  async continueFromAccountCreated(): Promise<void> {
    await this.page.locator('[data-qa="continue-button"]').click();
  }
}
