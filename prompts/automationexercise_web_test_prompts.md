# Automation Exercise – Web Test Prompts

**Application:** `https://automationexercise.com/`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

Generate Playwright TypeScript tests in `tests/web/` using the existing project conventions. Use stable user-facing locators, `pages/` Page Object classes, `fixtures/` shared setup, and `testdata/` or environment values for reusable data.

## Common requirements

- Import from `@playwright/test`.
- Keep tests independent unless the prompt explicitly defines a workflow.
- Generate unique account data with `@faker-js/faker` or `utils/dataGenerator.ts`.
- Capture and assert only behavior visible on the live application.
- Use explicit assertions with meaningful messages.
- Do not add screenshots, network mocking, or alternate implementations unless requested.
- Clean up test accounts when the application provides a reliable deletion flow.

## 1. User Registration

Open the application and navigate to `Signup / Login`.

Fill the registration fields with valid unique data:
- Name
- Email
- Password
- Title
- Date of birth
- First name
- Last name
- Company
- Address
- Address 2
- Country
- State
- City
- Zipcode
- Mobile number

Submit the form and verify:
- The account is created successfully.
- `ACCOUNT CREATED!` is visible.
- The continue action is available.
- The authenticated account navigation is visible after continuing.

## 2. Valid Login

Open `Signup / Login`, enter valid credentials from environment variables or test data, and submit.

Verify:
- Login succeeds.
- `Logout` is visible.
- `Delete Account` is visible.
- `Logged in as <name>` is visible.

## 3. Invalid Login

Open `Signup / Login` and submit credentials that are not valid.

Verify the failure message `Your email or password is incorrect!` and confirm authenticated navigation is not visible.

## 4. Logout

Log in with valid credentials, select `Logout`, and verify:
- The login/signup page is displayed.
- `Logout` and `Delete Account` are no longer visible.

## 5. Product Search

Open `Products`, enter a valid search term such as `top`, and submit.

Verify:
- `SEARCHED PRODUCTS` is visible.
- At least one product card is displayed.
- Every returned product name contains or relates to the search term.

## 6. Add Product to Cart

Search for a known product, open or hover over a product card, and add it to the cart.

Verify:
- `Added!` is visible.
- The cart contains the selected product.
- The product quantity is `1`.

## 7. Shopping Cart Removal

Add a known product to the cart, open the cart, and remove it.

Verify the product row is removed and the cart displays its empty-cart state or confirmation.

## 8. Contact Us

Open `Contact us`, complete name, email, subject, message, and attach a local test fixture if the file-upload field is exercised.

Submit and verify `Success! Your details have been submitted successfully.`.

## 9. External Login Test Data

Create one independent test per row from `testdata/automationexercise_login_data.json`, `.csv`, or `.xlsx`.

Expected row fields:
- `testName`
- `email`
- `password`
- `expected`: `success` or `failure`

Do not replace blank fields with generated values. Submit exactly the provided values and assert success or the expected Automation Exercise login error.

## 10. Category Filtering

Open the Products page and select a known category such as Women > Tops.

Verify the category heading and that matching products are displayed.

## 11. Brand Filtering

Open a known brand page such as Polo.

Verify the brand heading and that products are displayed.

## 12. Product Details and Quantity

Open a known product detail page, verify its product name, set a quantity greater than one, and add it to the cart.

Verify the add-to-cart confirmation and that the cart displays the selected quantity.

## 13. Product Review

Open a product detail page, provide a valid name, email, and review, then submit.

Verify the `Thank you for your review.` confirmation.

## 14. Test Cases Navigation

Use the site navigation to open `Test Cases` and verify the page heading.

## 15. Newsletter Subscription

Submit a valid unique email in the homepage subscription form.

Verify `You have been successfully subscribed!`.

## 16. Scroll to Top

Scroll to the bottom of the homepage, use the scroll-to-top control, and verify the page returns near the top.

