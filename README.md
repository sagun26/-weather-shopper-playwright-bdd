# Weather Shopper Automation

Playwright + TypeScript + playwright-bdd automation project for the Weather Shopper practice website.

## About the project

Weather Shopper shows a random temperature.
- Below 19°C: buy moisturizers
- Above 34°C: buy sunscreens

This project automates reading the temperature, choosing the correct product type, finding the cheapest product, and completing checkout.

## Tech used

- Playwright
- TypeScript
- playwright-bdd (Gherkin feature files)
- Page Object Model
- GitHub Actions for CI

## Project structure

- `e2e/features` - feature files (test stories)
- `e2e/pages` - Page Objects (locators and actions)
- `e2e/steps` - step definitions
- `e2e/test-data` - test data
- `e2e/utils` - helper functions

## Setup

```bash
npm ci
npx playwright install