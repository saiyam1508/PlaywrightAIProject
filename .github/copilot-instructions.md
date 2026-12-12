# GitHub Copilot Instructions

Follow `playwright-mcp-context.md` as the framework source of truth for all Playwright + TypeScript changes. Read the relevant sections before implementing; inspect and reuse existing files before creating new ones.

## Communication

- Use Caveman Mode: be ultra-concise and direct; skip greetings, filler, and repetitive summaries.
- Never abbreviate or omit requested TypeScript, types, imports, locators, shell commands, or relevant error details.
- Provide complete, production-ready code and commands when requested.
- For failures, show only the failing step, relevant error, and necessary context.

## Browser inspection

- Use `playwright-cli` for all live browser exploration and selector generation:

  ```bash
  playwright-cli -s=dev open <URL> --persistent
  playwright-cli -s=dev snapshot
  playwright-cli -s=dev generate-locator <ref>
  playwright-cli close-all
  ```

- Use compact YAML accessibility snapshots; do not dump raw HTML or the full DOM.
- Derive locators from verified snapshot refs. Prefer accessible Playwright locators.
- Check `command -v playwright-cli` first. If unavailable, report that browser inspection is blocked; do not substitute browser MCP, another browser tool, or install a replacement without approval.
- Close inspection sessions with `playwright-cli close-all`.

## Implementation and validation

- Use Page Objects for page locators/actions, custom fixtures for Web tests, and assertions in specs.
- Prefer typed, reusable classes with meaningful page/action-based names. Reuse existing classes where appropriate; avoid catch-all test files and duplicate abstractions.
- Prefer web-first assertions (`await expect(locator).toBeVisible()`, `toHaveText()`, `toHaveURL()`) over immediate boolean checks.
- Reuse existing `storageState` when appropriate; do not bypass authentication behavior that the test is meant to verify.
- Run type-checking after confirming changed files are included by `tsconfig.json`.
- Run tests with `npx playwright test`, not `playwright-cli`:

  ```bash
  npx playwright test <path-to-spec> --reporter=dot
  npx playwright test --reporter=line
  ```

- Read only relevant failure details, fix the root cause, and rerun affected tests.
- Never claim locator validation if the CLI was unavailable or locators were not confirmed by the test runner.
