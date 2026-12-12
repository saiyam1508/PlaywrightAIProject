# Automation Exercise – Database Validation Prompt

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

Create or update a Playwright TypeScript test for MySQL validation using `utils/dbClient.ts`.

Do not assume Automation Exercise exposes or shares its internal database. Validate only the configured test database and compare application-created test data against a row in that database when the environment and schema explicitly provide one.

## Configuration

Read database settings through environment variables loaded by `utils/dbClient.ts`:

- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`

Use parameterized SQL only. Never concatenate test data into SQL.

## Scenario

1. Generate unique test values with `utils/dataGenerator.ts`.
2. Use those values in the application or API operation being validated.
3. Query the configured test database with a parameterized statement.
4. Verify exactly one matching record exists.
5. Compare relevant database fields with the values submitted by the test.
6. Validate cleanup by querying again after account deletion, if deletion is part of the scenario.
7. Let `executeQuery()` own connection creation and closure.

## Example Assertions

- Exactly one row is returned.
- Email fields match exactly.
- Generated name fields match exactly.
- Status or timestamps match the database contract.
- Deleted test data is no longer present after successful cleanup.

Fail with a clear assertion message identifying the missing, duplicated, or mismatched record.

