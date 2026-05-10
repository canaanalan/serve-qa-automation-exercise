# TMDB + SauceDemo QA Automation Playground

This is a fun QA automation project focused on building a foundational API and UI testing framework with Playwright.

It combines API coverage against TMDB with lightweight UI coverage against SauceDemo to practice clean test structure, reusable helpers, and maintainable automation patterns.

## Tech Stack

- Playwright (TypeScript)
- Node.js

Playwright is used for both API and UI testing to keep the framework consistent and easy to extend.

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in: 

automation-scripts/api-tests/.env

```bash
TMDB_API_URL=https://api.themoviedb.org/3
TMDB_API_TOKEN=
```

Alternatively, you can use an API key:

```bash
TMDB_API_KEY=
```

Optional UI test config:

```bash
UI_BASE_URL=https://www.saucedemo.com
UI_USERNAME=standard_user
UI_PASSWORD=secret_sauce
```

The tests will automatically use whichever auth method is available.

## Notes

- Run tests from the project root (the folder with `package.json` and `playwright.config.ts`).
- Environment values are stored in `automation-scripts/api-tests/.env`.

Example:

```bash
cd serve-qa-tooling-automation-exercise
npx playwright test
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test automation-scripts/api-tests/tests/movie-details.spec.ts
```