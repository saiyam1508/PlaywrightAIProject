import dotenv from 'dotenv';

dotenv.config();

export class Helper {
  static convertPriceToNumber(price: string): number {
    const numericPrice = price.replace(/[^0-9.]/g, '');
    return Number(numericPrice);
  }

  static getProductDetails(): {
    productName: string;
    productQuantity: string;
    totalPrice: string;
  } {
    return {
      productName: 'Blue Top',
      productQuantity: '1',
      totalPrice: 'Rs. 500',
    };
  }

  static getLoginDetails(): { email: string; password: string } {
    return {
      email: process.env.APP_EMAIL || 'abcxyz@xyz.com',
      password: process.env.APP_PASSWORD || 'abcxyz@123',
    };
  }
}
