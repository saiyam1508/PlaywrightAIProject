# Automation Exercise – API Test Prompts

**Base URL:** `https://automationexercise.com/api`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

Generate Playwright API tests in `tests/api/` using the `request` fixture and route constants from `api/endpoints/routes.ts`. Validate live response contracts using schemas in `api/schemas/` and clear assertions.

## Common requirements

- Use `ROUTES` constants; do not hard-code endpoint URLs in tests.
- Assert status codes and response structure.
- Parse JSON and report meaningful assertion messages.
- Use AJV only if existing schema validation helpers are present.
- Keep tests independent unless the prompt defines a workflow.
- Do not assume a cart API exists because the website uses a separate browser-cart implementation.

## 1. Get All Products

Send `GET ROUTES.productsList`.

Verify:
- Status `200`.
- `responseCode` is `200`.
- `products` is a non-empty array.
- At least one product has `id`, `name`, `price`, `brand`, and `category`.

## 2. Products POST Method Validation

Send `POST ROUTES.productsList`.

Verify status `200` or `405` only according to the live response contract and verify a non-empty `message` when the response is method-not-supported.

## 3. Get All Brands

Send `GET ROUTES.brandsList`.

Verify:
- Status `200`.
- `responseCode` is `200`.
- `brands` is a non-empty array.
- Each brand has a numeric `id` and string `brand`.

## 4. Brands PUT Method Validation

Send `PUT ROUTES.brandsList`.

Verify the live method-not-supported response and assert `responseCode: 405` plus the exact supported message.

## 5. Search Products

Send `POST ROUTES.searchProduct` with form field `search_product: top`.

Verify:
- Status `200`.
- `responseCode` is `200`.
- `products` is a non-empty array.
- Returned products contain the expected product fields.

## 6. Search Products Without Parameter

Send `POST ROUTES.searchProduct` without form data.

Verify:
- Status `400`.
- `responseCode` is `400`.
- The missing-parameter message is:
  `Bad request, search_product parameter is missing in POST request.`

## 7. Valid Login

Send `POST ROUTES.verifyLogin` using valid form fields `email` and `password`.

Verify status `200`, `responseCode: 200`, and `message: "User exists!"`.

## 8. Login Without Email

Send `POST ROUTES.verifyLogin` with only `password`.

Verify status `400`, `responseCode: 400`, and the missing-email-or-password message.

## 9. Login With Invalid Credentials

Send `POST ROUTES.verifyLogin` with a clearly invalid email/password pair.

Verify status `404`, `responseCode: 404`, and `message: "User not found!"`.

## 10. Verify Login DELETE Method

Send `DELETE ROUTES.verifyLogin`.

Verify status `405`, `responseCode: 405`, and the method-not-supported message.

## 11. Create Account

Send `POST ROUTES.createAccount` with all required form fields.

Generate deterministic or unique test values so the request is repeatable. Verify status `201`, `responseCode: 201`, and `message: "User created!"`.

If account creation is successful, use the generated email/password in a cleanup `DELETE ROUTES.deleteAccount` request.

## 12. Update Account

Create a disposable account first, then send `PUT ROUTES.updateAccount` with the required account fields.

Verify status `200`, `responseCode: 200`, and `message: "User updated!"`.

Delete the account afterward.

## 13. Get User Detail

Send `GET ROUTES.getUserDetailByEmail` with query parameter `email`.

Verify:
- Status `200`.
- `responseCode` is `200`.
- `user.email` matches the requested email.
- The user object contains the fields defined in `user_api_schema.json`.

## 14. Delete Account

Create or obtain valid disposable credentials, send `DELETE ROUTES.deleteAccount` with form fields `email` and `password`, and verify status `200`, `responseCode: 200`, and `message: "Account deleted!"`.

