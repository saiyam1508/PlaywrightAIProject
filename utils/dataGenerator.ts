import { faker } from '@faker-js/faker';

export class RandomDataUtil {
  static getFirstName(): string {
    return faker.person.firstName();
  }

  static getLastName(): string {
    return faker.person.lastName();
  }

  static getFullName(): string {
    return faker.person.fullName();
  }

  static getEmail(): string {
    return faker.internet.email();
  }

  static getPhoneNumber(): string {
    return faker.phone.number();
  }

  static getUsername(): string {
    return faker.internet.username();
  }

  static getPassword(length: number = 10): string {
    return faker.internet.password({ length });
  }

  static getCountry(): string {
    return faker.location.country();
  }

  static getState(): string {
    return faker.location.state();
  }

  static getCity(): string {
    return faker.location.city();
  }

  static getStreet(): string {
    return faker.location.street();
  }

  static getStreetAddress(): string {
    return faker.location.streetAddress();
  }

  static getZipCode(): string {
    return faker.location.zipCode();
  }

  static getLatitude(): string {
    return faker.location.latitude().toString();
  }

  static getLongitude(): string {
    return faker.location.longitude().toString();
  }

  private static formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
  }

  static getCurrentDate(): string {
    return this.formatDate(new Date());
  }

  static getRecentDate(days: number = 10): string {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return this.formatDate(date);
  }

  static getFutureDate(years: number = 1): string {
    const date = new Date();
    date.setFullYear(date.getFullYear() + years);
    return this.formatDate(date);
  }

  static getPastDate(years: number = 1): string {
    const date = new Date();
    date.setFullYear(date.getFullYear() - years);
    return this.formatDate(date);
  }

  static getProductName(): string {
    return faker.commerce.productName();
  }

  static getProductDescription(): string {
    return faker.commerce.productDescription();
  }

  static getProductPrice(): string {
    return faker.commerce.price({ min: 1, max: 500, dec: 2 });
  }

  static getDepartment(): string {
    return faker.commerce.department();
  }

  static getImageUrl(): string {
    return faker.image.url();
  }

  static getNumber(): number {
    return faker.number.int({ min: 1, max: 999 });
  }

  static generateInvalidLoginPayload() {
    return {
      username: this.getUsername(),
      password: this.getPassword(),
    };
  }

  static generateLoginPayload() {
    return {
      email: this.getEmail(),
      password: this.getPassword(),
    };
  }

  static generateSearchProductPayload(searchTerm?: string) {
    return {
      search_product: searchTerm || this.getProductName(),
    };
  }

  private static generateAccountPayload() {
    const title = faker.helpers.arrayElement(['Mr', 'Mrs', 'Miss']);
    const birthDate = faker.date.birthdate({
      min: 18,
      max: 65,
      mode: 'age',
    });

    return {
      name: this.getFullName(),
      email: this.getEmail(),
      password: this.getPassword(),
      title,
      birth_date: String(birthDate.getUTCDate()),
      birth_month: String(birthDate.getUTCMonth() + 1),
      birth_year: String(birthDate.getUTCFullYear()),
      firstname: this.getFirstName(),
      lastname: this.getLastName(),
      company: faker.company.name(),
      address1: this.getStreetAddress(),
      address2: faker.location.secondaryAddress(),
      country: faker.helpers.arrayElement([
        'India',
        'United States',
        'Canada',
        'Australia',
        'Israel',
        'New Zealand',
        'Singapore',
      ]),
      zipcode: this.getZipCode(),
      state: this.getState(),
      city: this.getCity(),
      mobile_number: this.getPhoneNumber(),
    };
  }

  static generateCreateAccountPayload() {
    return this.generateAccountPayload();
  }

  static generateUpdateAccountPayload() {
    const payload = this.generateAccountPayload();
    return {
      ...payload,
      name: `Updated ${payload.name}`,
      email: `updated-${payload.email}`,
    };
  }
}
