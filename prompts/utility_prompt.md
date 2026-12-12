# Utility Files – Automation Exercise Prompts

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

Create or update files in `utils/` using TypeScript and only dependencies already declared in `package.json`.

## Common requirements

- Use clear beginner-friendly code.
- Export only the names specified in each prompt.
- Do not add unrelated helpers, logging, validation layers, or dependencies.
- Preserve existing project conventions.
- Return complete code only when generating an implementation.

## 1. `helper.ts`

Create or update `utils/helper.ts`.

Export class `Helper` with exactly:

- `convertPriceToNumber(price: string): number`
- `getProductDetails(): { productName: string; productQuantity: string; totalPrice: string }`
- `getLoginDetails(): { email: string; password: string }`

Requirements:

- `convertPriceToNumber()` removes every character except digits and a decimal point, then converts the result to a number.
- `getProductDetails()` returns the Automation Exercise test values:
  - `productName: "Blue Top"`
  - `productQuantity: "1"`
  - `totalPrice: "Rs. 500"`
- `getLoginDetails()` reads `APP_EMAIL` and `APP_PASSWORD` from environment variables when available. If unavailable, return the current environment placeholders if present.

## 2. `dataGenerator.ts`

Create or update `utils/dataGenerator.ts`.

Import `faker` exactly from `@faker-js/faker`. Export class `RandomDataUtil` with reusable static methods for:

- Person: first name, last name, full name, email, phone, username, password, country, state, city, street, address, zipcode, latitude, and longitude.
- Dates: current, recent, future, and past dates in `YYYY-MM-DD`.
- Commerce: product name, description, price, department, image URL, and integer.

Use these existing utility methods in the following Automation Exercise payload generators:

- `generateInvalidLoginPayload()`
- `generateCreateAccountPayload()`
- `generateUpdateAccountPayload()`
- `generateSearchProductPayload(searchTerm?: string)`
- `generateLoginPayload()`

Required account payload fields:

- `name`
- `email`
- `password`
- `title`
- `birth_date`
- `birth_month`
- `birth_year`
- `firstname`
- `lastname`
- `company`
- `address1`
- `address2`
- `country`
- `zipcode`
- `state`
- `city`
- `mobile_number`

The update payload must contain the same fields with updated or newly generated values. `generateSearchProductPayload()` must return a `search_product` field. `generateLoginPayload()` must return `email` and `password`.

Do not include cart, authentication, or unrelated product payloads outside the listed Automation Exercise account operations.

## 3. `dbClient.ts`

Create or update `utils/dbClient.ts`.

Use `mysql2/promise` and `dotenv`.

Export exactly one async function:

```ts
executeQuery(sql: string, params?: any[])
```

Call `dotenv.config()`, create one MySQL connection from `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`, execute with `connection.execute(sql, params)`, close with `connection.end()`, and return the result.

Do not add pooling, retries, logging, transactions, classes, or custom error handling.

## 4. `DataReader.ts`

Create or update `utils/DataReader.ts`.

Export class `DataProvider` with:

- `readJson(filePath: string)`
- `readCsv(filePath: string)`
- `readExcel(filePath: string)`

Use:

- `fs.readFileSync(filePath, 'utf8')` plus `JSON.parse()` for JSON.
- `parse()` from `csv-parse/sync` with `columns: true` and `skip_empty_lines: true` for CSV.
- `XLSX.readFile(filePath)` and the first worksheet for Excel.
