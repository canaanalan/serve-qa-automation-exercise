# TMDB API + UI Test Exercise

This is my submission for the QA automation exercise.

I focused mostly on the API side [ Option 1 ], and also included a lightweight UI test [ Option 2 ] using Playwright.

## Tech Stack

- Playwright (TypeScript)
- Node.js

I used Playwright for both API and UI just to keep things simple and consistent.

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
- For this project, environment values are stored in `automation-scripts/api-tests/.env`.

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