# Toolshop Release 2.4 - Test Plan

**Status:** Working test plan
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
- Sorting by name in both directions. A-Z Z-A
- Sorting by price
- Using search and filtering together.
- Sorting while search or filters are active.
- Comparing search results between the UI and API.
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

The following working assumptions require confirmation from the product owner.

### Search

| Topic | Working assumption |
|---|---|
| Partial names | Product names containing the entered search term should be returned. |
| Letter case | Search should be case-insensitive. |
| Extra spaces | Leading and trailing spaces should not prevent matching. |
| No matches | A clear no-results message should be displayed. |

### Filters

| Topic | Working assumption |
|---|---|
| Categories | One category can be selected at a time. |
| Combined filters | Category and price filters can be combined; every result must satisfy both. |
| Price boundaries | Products at exactly the minimum or maximum price should be included. |
| No filter matches | A clear no-results message should be displayed. |

### Sorting

| Topic | Working assumption |
|---|---|
| Name sorting | Name sorting supports A-Z and Z-A. |
| Price sorting | Price sorting supports lowest-to-highest and highest-to-lowest. |
| Sorting with search or filters | Sorting should reorder matching results without clearing or removing active conditions. |
| Default order | Record the current behaviour and confirm the expected default with the product owner. |

### Display and performance

| Topic | Working assumption |
|---|---|
| Response time | Record observed response times; confirm the pass/fail threshold with the product owner. |
| Product details | Product name and price should be visible; confirm whether additional details are required. |
| Eco-friendly/CO2 filtering | This remains outside scope unless the product owner confirms otherwise. |

These assumptions will be reviewed against the product owner's answers.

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

| ID | Scenario | Steps | Expected result | Source | Type | Automate |
|---|---|---|---|---|---|---|
| TS01 | Full-name search | 1. Identify an existing product name. 2. Enter the full name. 3. Submit the search. | The relevant matching product is returned. | Brief | UI + API | Yes |
| TS02 | Partial-name search | 1. Identify an existing product. 2. Enter part of its name. 3. Submit the search. | Products containing the search term are returned. | Assumption | UI + API | Yes |
| TS03 | Case-insensitive search | 1. Search using lowercase. 2. Repeat using uppercase. 3. Compare results. | Matching results are returned regardless of letter case. | Assumption | UI + API | Yes |
| TS04 | Search with no matches | 1. Enter a term that matches no product. 2. Submit the search. | No unrelated products appear, and a clear no-results message is displayed. | Brief; assumption | UI + API | Yes |
| TS05 | Search with extra spaces | 1. Search for a known product name. 2. Repeat with spaces before and after the name. 3. Compare results. | Extra spaces do not prevent matching. | Assumption | UI | Yes |

### 5.2 Category and price filtering

| ID | Scenario | Steps | Expected result | Source | Type | Automate |
|---|---|---|---|---|---|---|
| TS06 | Category filter | 1. Select a category. 2. Inspect the returned products. 3. Verify each product's category. | Every displayed product belongs to the selected category. | Brief; API documentation | UI + API | Yes |
| TS07 | Price-range filter | 1. Enter or select a minimum and maximum price. 2. Apply the filter. 3. Inspect the returned prices. | Every displayed product is within the selected range. | Brief; API documentation | UI + API | Yes |
| TS08 | Price boundaries | 1. Identify products at or near the minimum and maximum. 2. Apply the range. 3. Check boundary products. | Products priced exactly at either boundary are included. | Assumption | UI + API | Yes |
| TS09 | Combined category and price filters | 1. Select a category. 2. Apply a price range. 3. Inspect all results. | Every result belongs to the category and falls within the price range. | Assumption; API documentation | UI + API | Yes |
| TS10 | Filters with no matches | 1. Select a category and range with no matching products. 2. Apply the filters. | No unrelated products appear, and a clear no-results message is displayed. | Brief; assumption | UI | Yes |

### 5.3 Sorting

| ID | Scenario | Steps | Expected result | Source | Type | Automate |
|---|---|---|---|---|---|---|
| TS11 | Name A-Z | 1. Display multiple products. 2. Select name ascending. 3. Inspect the order. | Products are ordered alphabetically A-Z. | Assumption; API documentation | UI + API | Yes |
| TS12 | Name Z-A | 1. Display multiple products. 2. Select name descending. 3. Inspect the order. | Products are ordered alphabetically Z-A. | Assumption; API documentation | UI + API | Yes |
| TS13 | Price low-to-high | 1. Display multiple products. 2. Select price ascending. 3. Inspect the prices. | Products are ordered from lowest to highest price. | Assumption; API documentation | UI + API | Yes |
| TS14 | Price high-to-low | 1. Display multiple products. 2. Select price descending. 3. Inspect the prices. | Products are ordered from highest to lowest price. | Assumption; API documentation | UI + API | Yes |

### 5.4 Search, filtering, and API integration

| ID | Scenario | Steps | Expected result | Source | Type | Automate |
|---|---|---|---|---|---|---|
| TS15 | Search followed by category filter | 1. Search for a known term. 2. Select a category. 3. Inspect the results. | Every result matches the search and belongs to the selected category. | Assumption | UI | Yes |
| TS16 | Sorting with an active filter | 1. Apply a category or price filter. 2. Select a sorting order. 3. Inspect the results. | The filter remains active and matching products are sorted correctly. | Assumption | UI | Yes |
| TS17 | UI and API result consistency | 1. Search for the same term in the UI and API. 2. Collect the product names. 3. Compare the results. | The UI and API return equivalent matching products. | API documentation; assumption | UI + API | Yes |
| TS18 | Response-time observation | 1. Perform a search. 2. Record the response time. 3. Apply category and price filters. 4. Record their response times. | Results load within the target once confirmed by the product owner. | Product owner, pending | UI + API | No initially |

### Scenario notes

- Product data will be identified dynamically because the catalogue changes.
- The API documentation supports `/products/search` for name search and `/products` for category, price-range, and sorting parameters.
- Combined search, filtering, and sorting API support must be verified against the documentation before automation.
- API documentation describes available operations but does not independently confirm every expected business behaviour.
- Product-owner answers may change the assumptions and expected results.
- Performance will be observed, but no pass/fail threshold will be applied until a threshold is confirmed.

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
