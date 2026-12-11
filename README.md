# QA Bootcamp Capstone – Toolshop Release 2.4

This repository contains Playwright tests for the Toolshop Release 2.4 product search and filtering functionality.

## Run the tests

Run these three commands from the project directory:

```bash
npm ci
npx playwright install chromium
Copy-Item .env.example .env
npm test
```

The test suite runs in Chromium and records traces for test runs to support failure investigation.

The suite contains five tests: four Release 2.4 scenarios (TS02, TS05, TS08, and TS09), plus one homepage smoke test.

## What the suite covers

- Toolshop homepage availability.
- Partial-name product search through the API (TS02).
- Leading and trailing spaces in UI search (TS05).
- Inclusive API price-boundary filtering (TS08).
- Combined category and price filtering in the UI (TS09, partial coverage).

**TS09 limitation:** The test confirms that the Hand Tools category is selected and checks the displayed prices against the selected range. It does not independently verify that every returned product belongs to the selected category.

The test plan also records manual coverage for full-name search, case-insensitive search, no-results search, category filtering, price-range filtering, and name/price sorting.

## What the suite does not cover

- Checkout, payment, registration, login, and product administration.
- Security and penetration testing.
- Load, stress, mobile, and accessibility testing.
- No-results filtering, search-plus-category filtering, sorting with active filters, and UI/API consistency.
- The approximately two-second response-time target, which has not been verified.
- Minimum-price-greater-than-maximum behaviour and maximum search length.
- Equal-price sorting behaviour.

See [the test plan](docs/test-plan.md) for the full scenario list and execution status.

## Known defects and expected failures

No confirmed product defects were identified during the testing performed. The current suite has five passing tests, with no expected failures documented.

Testing was limited to the available environment, and its equivalence to the actual Release 2.4 release candidate has not been independently verified.

See [the defect report](docs/defects.md) for the findings and limitations.