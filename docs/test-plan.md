# Toolshop Release 2.4 - Test Plan

**Status:** Execution status recorded
**Primary source:** Release 2.4 requirements, live Toolshop website, and API documentation

## Contents

1. [Scope](#1-scope)
2. [Exclusions](#2-exclusions)
3. [Assumptions](#3-assumptions)
4. [Risks](#4-risks)
5. [Test scenarios](#5-test-scenarios)
6. [Test data and environment](#6-test-data-and-environment)
7. [Release criteria](#7-release-criteria)

---

## 1. Scope

Testing will focus on the Release 2.4 product search, category filtering, price filtering, and sorting functionality.

### Coverage

- Search using complete and partial product names.
- Search using different letter cases.
- Search with no matching products.
- Search with leading and trailing spaces.
- Filtering by category.
- Filtering by a minimum and maximum price.
- Combining category and price filters.
- Sorting by name in both directions (A–Z and Z–A).
- Sorting by price
- Using search and filtering together.
- Sorting while search or filters are active.
- Comparing search results between the UI and API (in scope, but not executed).
- Recording basic response-time observations.
- Checking no-results messages.

---

## 2. Exclusions

| Excluded area | Reason |
|---|---|
| Checkout and payment processing | Outside the stated Release 2.4 feature scope. |
| User registration and login | Not part of the search, filter, and sort requirements. |
| Product creation and editing | Outside the functionality being changed. |
| Full security and penetration testing | Outside the available time and scope. |
| Extensive load and stress testing | Limited time and environment. Basic performance observations will still be made. |
| Eco-friendly and CO2 filtering | Not mentioned in the stated requirements; clarification has been requested from the product owner. |

---

## 3. Assumptions

The product owner's answers have confirmed several expected behaviours. The remaining undecided areas are documented as working assumptions and will not be treated as confirmed requirements.

### Confirmed product-owner requirements

| Topic | Confirmed requirement |
|---|---|
| Partial names | Search must return products whose names contain the entered search term anywhere in the name. |
| Letter case | Search must be case-insensitive. |
| Empty search | An empty search must display the full catalogue. |
| Extra spaces | Leading and trailing spaces must be ignored. |
| Special characters | Special characters must be treated as plain text and must never break the page. |
| No matches | A clear no-results message must be displayed; the page must never be blank. |
| Combined filters | Search, category and price filters must work together, with all selected conditions applied. |
| Price boundaries | Both minimum and maximum price boundaries must be inclusive. |
| Sorting with filters | Sorting must preserve the active search and filter conditions. |
| Sorting across results | Sorting must apply to all matching results, not only the currently visible page. |
| Response time | Search and filtering should respond within approximately 2 seconds under normal conditions. |

### Remaining assumptions

| Topic | Working assumption |
|---|---|
| Categories | Only one category can be selected at a time until confirmed otherwise. |
| Name sorting | Name sorting supports A–Z and Z–A, based on the available requirements and API documentation. |
| Price sorting | Price sorting supports lowest-to-highest and highest-to-lowest, based on the available requirements and API documentation. |
| Default order | The default product order will be observed and documented; the expected default has not been specified. |
| Equal-price products | Products with identical prices may appear in either order because the product owner has not specified a tie-breaking rule. |
| Product details | Product name and price should be visible; whether additional product details are required has not been decided. |
| Maximum search length | No maximum search length has been specified. |

### Undecided scope areas

| Topic | Current position |
|---|---|
| Mobile testing | Not decided by the product owner; excluded from this release's planned coverage. |
| Accessibility testing | Not decided by the product owner; excluded from this release's planned coverage. |
| Eco-friendly/CO2 filtering | Not included in the stated Release 2.4 requirements; remains outside scope. |

### Additional clarification needed

The product owner did not specify how the application should handle a price range where the minimum is greater than the maximum. This will be recorded as an unresolved requirement.

---

## 4. Risks

| Risk | Likelihood | Impact | Potential effect | Test idea |
|---|---|---|---|---|
| Incorrect or missing search results | Medium | High | Shoppers may fail to find products, reducing sales and trust. | Search known product names and verify every returned match. |
| Combined filters work incorrectly | Medium | High | Shoppers may see products outside their category or budget. | Apply both filters and verify every result. |
| Price filter includes products outside the range | Medium | High | Shoppers may make decisions using inaccurate results. | Check the prices of every returned product. |
| Category filter includes or omits incorrect products | Medium | High | Shoppers may struggle to find products. | Verify every returned product belongs to the selected category. |
| Name or price sorting is incorrect | Medium | Medium | Shoppers may struggle to compare products. | Verify both sorting directions. |
| Search or filtering is slow | Medium | Medium | Slow results may frustrate shoppers and increase abandonment. | Observe and record response times. |
| No-results behaviour is unclear | Medium | Medium | Shoppers may think the website is broken or not know what to do next. | Search for a term with no matches and inspect the feedback. |

---

## 5. Test scenarios

The scenario IDs are referenced in test results and defects.

### 5.1 Search

| ID | Scenario | Steps | Expected result | Source | Type | Execution status |
|---|---|---|---|---|---|---|
| TS01 | Full-name search | 1. Identify an existing product name. 2. Enter the full name. 3. Submit the search. | The relevant matching product is returned. | Brief | UI + API | Manual |
| TS02 | Partial-name search | 1. Identify an existing product. 2. Enter part of its name. 3. Submit the search. | Products containing the search term are returned. | Product owner | API | Automated |
| TS03 | Case-insensitive search | 1. Search using lowercase. 2. Repeat using uppercase. 3. Compare results. | Matching results are returned regardless of letter case. | Product owner | UI + API | Manual |
| TS04 | Search with no matches | 1. Enter a term that matches no product. 2. Submit the search. | No unrelated products appear, and a clear no-results message is displayed. | Brief; product owner | UI + API | Manual |
| TS05 | Search with extra spaces | 1. Search for a known product name. 2. Repeat with spaces before and after the name. 3. Compare results. | Extra spaces do not prevent matching. | Product owner | UI | Automated |

### 5.2 Category and price filtering

| ID | Scenario | Steps | Expected result | Source | Type | Execution status |
|---|---|---|---|---|---|---|
| TS06 | Category filter | 1. Select a category. 2. Inspect the returned products. 3. Verify each product's category. | Every displayed product belongs to the selected category. | Brief; API documentation | UI + API | Manual |
| TS07 | Price-range filter | 1. Enter or select a minimum and maximum price. 2. Apply the filter. 3. Inspect the returned prices. | Every displayed product is within the selected range. | Brief; API documentation | UI + API | Manual |
| TS08 | Price boundaries | 1. Identify products at or near the minimum and maximum. 2. Apply the range. 3. Check boundary products. | Products priced exactly at either boundary are included. | Product owner | API | Automated |
| TS09 | Combined category and price filters | 1. Select a category. 2. Apply a price range. 3. Inspect all results. | Every result matches the selected category and falls within the selected price range. | Product owner | UI | Automated (partial) |
| TS10 | Filters with no matches | 1. Select a category and range with no matching products. 2. Apply the filters. | No unrelated products appear, and a clear no-results message is displayed. | Brief; product owner | UI | Skipped |

### 5.3 Sorting

| ID | Scenario | Steps | Expected result | Source | Type | Execution status |
|---|---|---|---|---|---|---|
| TS11 | Name A-Z | 1. Display multiple products. 2. Select name ascending. 3. Inspect the order. | Products are ordered alphabetically A-Z. | Assumption; API documentation | UI + API | Manual |
| TS12 | Name Z-A | 1. Display multiple products. 2. Select name descending. 3. Inspect the order. | Products are ordered alphabetically Z-A. | Assumption; API documentation | UI + API | Manual |
| TS13 | Price low-to-high | 1. Display multiple products. 2. Select price ascending. 3. Inspect the prices. | Products are ordered from lowest to highest price. | Assumption; API documentation | UI + API | Manual |
| TS14 | Price high-to-low | 1. Display multiple products. 2. Select price descending. 3. Inspect the prices. | Products are ordered from highest to lowest price. | Assumption; API documentation | UI + API | Manual |

### 5.4 Search, filtering, and API integration

| ID | Scenario | Steps | Expected result | Source | Type | Execution status |
|---|---|---|---|---|---|---|
| TS15 | Search followed by category filter | 1. Search for a known term. 2. Select a category. 3. Inspect the results. | Every result matches the search and belongs to the selected category. | Product owner | UI | Skipped |
| TS16 | Sorting with an active filter | 1. Apply a category or price filter. 2. Select a sorting order. 3. Inspect the results. | The filter remains active and matching products are sorted correctly. | Product owner | UI | Skipped |
| TS17 | UI and API result consistency | 1. Search for the same term in the UI and API. 2. Collect the product names. 3. Compare the results. | The UI and API return equivalent matching products. | API documentation; assumption | UI + API | Skipped |
| TS18 | Response-time observation | 1. Perform a search. 2. Record response time. 3. Apply category and price filters. 4. Record response times. | Results load in approximately two seconds under normal conditions. | Product owner | UI + API | Skipped |

### Scenario notes

- Execution status is based on the tests and evidence in this repository. Four scenarios are automated, nine are documented as manually tested, and five are skipped.
- The test checks that Hand Tools is selected and validates displayed prices, but it does not verify the category membership of every returned product. Full combined-filter verification remains a coverage gap.
- Product data will be identified dynamically because the catalogue changes.
- The API documentation supports `/products/search` for name search and `/products` for category, price-range, and sorting parameters.
- The selected API tests cover partial-name search and inclusive price boundaries. Combined search, filtering, and sorting API behaviour was not automated because the available endpoint documentation did not establish the required combined operation.
- API documentation describes available operations but does not independently confirm every expected business behaviour.
- Product-owner answers may change the assumptions and expected results.
- The product owner specified an approximate two-second response target under normal conditions. TS18 was not executed, so performance against this target remains unverified.

---

## 6. Test data and environment

### Test data

| Data | Purpose |
|---|---|
| Existing product names | Test complete and partial name searches. |
| Product names with different letter cases | Test case-insensitive search. |
| A search term with no matches | Test negative search behaviour. |
| Products from different categories | Test category filtering. |
| Products with different prices | Test price-range filtering. |
| Products at or near selected price boundaries | Test boundary behaviour. |
| Products from different categories and price ranges | Test combined filtering. |
| Products with different names and prices | Test sorting in both directions. |

The catalogue changes during the week. Product data will therefore be identified dynamically. Tests will not depend on fixed product counts or hard-coded product IDs.

### Test environment

| Component | Configuration |
|---|---|
| UI | Live Toolshop website in a browser |
| API | Toolshop API using the available documentation and Swagger interface |
| Automation | TypeScript for selected UI and API scenarios |
| Comparison | UI and API results for operations that are available in both interfaces |

**Limitation:** The live site is a stand-in for Release 2.4. The release recommendation assumes that the live version accurately represents the release being assessed.

---

## 7. Release criteria

### Ship

Recommend ship when:

- Core search returns accurate results.
- Category and price filters return products that satisfy the selected criteria.
- Combined filters work correctly.
- Name and price sorting work in both directions.
- No high-impact defects remain unresolved.
- Critical automated tests pass.

### Hold

Recommend hold when:

- Search consistently returns incorrect results or misses relevant products.
- Category or price filtering shows products that do not satisfy the selected criteria.
- Combined filters fail to apply all selected conditions.
- Sorting produces materially incorrect results.
- A high-impact defect prevents shoppers from reliably finding or comparing products.
- Critical automated tests fail and the failure is confirmed as a product defect.

### Ship with known risks

Recommend ship with known risks when:

- Core search, filtering, and sorting work correctly.
- No release-blocking defects remain.
- Some lower-impact issues remain, such as unclear empty-result messaging or minor usability problems.
- Each accepted issue has documented impact and evidence.
- The product owner accepts the remaining risk.

### Release recommendation limitation

The recommendation will be based on the available live website and API evidence. It is conditional on the live version accurately representing Release 2.4.
