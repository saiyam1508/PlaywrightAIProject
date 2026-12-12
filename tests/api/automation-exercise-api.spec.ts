import { test, expect } from '@playwright/test';
import Ajv2020 from 'ajv/dist/2020';
import dotenv from 'dotenv';
import path from 'path';
import { ROUTES } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

const schemaPath = (fileName: string): string =>
  path.resolve(process.cwd(), 'api/schemas', fileName);

function validateSchema(fileName: string, responseBody: unknown): void {
  const schema = DataProvider.readJson(schemaPath(fileName));
  const ajv = new Ajv2020({ allErrors: true });
  const validate = ajv.compile(schema);
  const isValid = validate(responseBody);

  expect(isValid, `Schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
}

test.describe('Automation Exercise API Tests', () => {
  test('GET - All Products @master @sanity @api', async ({ request }) => {
    const response = await request.get(ROUTES.productsList);

    expect(response.status(), 'HTTP status should be 200').toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    const product = body.products[0];
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('brand');
    expect(product).toHaveProperty('category');
    validateSchema('products_api_schema.json', body);
  });

  test('POST - Products Method Not Supported @master @regression @api', async ({ request }) => {
    const response = await request.post(ROUTES.productsList);

    expect(response.status(), 'Transport status should be 200').toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('GET - All Brands @master @sanity @api', async ({ request }) => {
    const response = await request.get(ROUTES.brandsList);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.brands)).toBeTruthy();
    expect(body.brands.length).toBeGreaterThan(0);

    for (const brand of body.brands) {
      expect(typeof brand.id).toBe('number');
      expect(typeof brand.brand).toBe('string');
      expect(brand.brand.length).toBeGreaterThan(0);
    }
    validateSchema('brands_api_schema.json', body);
  });

  test('PUT - Brands Method Not Supported @master @regression @api', async ({ request }) => {
    const response = await request.put(ROUTES.brandsList);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('POST - Search Product @master @sanity @api', async ({ request }) => {
    const response = await request.post(ROUTES.searchProduct, {
      form: { search_product: 'top' },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    for (const product of body.products) {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('brand');
      expect(product).toHaveProperty('category');
    }
  });

  test('POST - Search Product Without Parameter @master @regression @api', async ({ request }) => {
    const response = await request.post(ROUTES.searchProduct);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe(
      'Bad request, search_product parameter is missing in POST request.',
    );
  });

  test('POST - Verify Login With Invalid Credentials @master @regression @api', async ({ request }) => {
    const response = await request.post(ROUTES.verifyLogin, {
      form: {
        email: `invalid-${Date.now()}@example.invalid`,
        password: 'invalid-password',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('POST - Verify Login Without Email @master @regression @api', async ({ request }) => {
    const response = await request.post(ROUTES.verifyLogin, {
      form: { password: 'invalid-password' },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe(
      'Bad request, email or password parameter is missing in POST request.',
    );
  });

  test('DELETE - Verify Login Method Not Supported @master @regression @api', async ({ request }) => {
    const response = await request.delete(ROUTES.verifyLogin);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('POST - Verify Login With Valid Disposable Account @master @sanity @api', async ({ request }) => {
    const account = RandomDataUtil.generateCreateAccountPayload();
    const email = `pw-api-login-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`;
    account.email = email;

    const createResponse = await request.post(ROUTES.createAccount, { form: account });
    expect(createResponse.status()).toBe(200);
    expect((await createResponse.json()).responseCode).toBe(201);

    const loginResponse = await request.post(ROUTES.verifyLogin, {
      form: { email: account.email, password: account.password },
    });

    expect(loginResponse.status()).toBe(200);
    const loginBody = await loginResponse.json();
    expect(loginBody.responseCode).toBe(200);
    expect(loginBody.message).toBe('User exists!');
    validateSchema('verify_login_api_schema.json', loginBody);

    await request.delete(ROUTES.deleteAccount, {
      form: { email: account.email, password: account.password },
    });
  });
});

test.describe.serial('Automation Exercise Account API Workflow', () => {
  const account = RandomDataUtil.generateCreateAccountPayload();
  account.email = `pw-api-account-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`;
  account.name = 'Playwright API User';

  test('POST - Create Account @master @regression @api', async ({ request }) => {
    const response = await request.post(ROUTES.createAccount, { form: account });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe('User created!');
  });

  test('PUT - Update Account @master @regression @api', async ({ request }) => {
    const updatePayload = {
      ...account,
      name: 'Updated Playwright API User',
      firstname: 'Updated',
    };

    const response = await request.put(ROUTES.updateAccount, {
      form: updatePayload,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User updated!');
  });

  test('GET - User Detail By Email @master @sanity @api', async ({ request }) => {
    const response = await request.get(ROUTES.getUserDetailByEmail, {
      params: { email: account.email },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.user.email).toBe(account.email);
    expect(body.user).toHaveProperty('id');
    expect(body.user).toHaveProperty('name');
    expect(body.user).toHaveProperty('title');
    validateSchema('user_api_schema.json', body);
  });

  test('DELETE - Account @master @regression @api', async ({ request }) => {
    const response = await request.delete(ROUTES.deleteAccount, {
      form: { email: account.email, password: account.password },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('Account deleted!');
  });
});
