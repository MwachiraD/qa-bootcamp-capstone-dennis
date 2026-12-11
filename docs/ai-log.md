# AI Usage Log – QA Bootcamp Capstone

## 1. Purpose of AI use

I used AI as a support tool during the capstone to help me understand unfamiliar concepts, investigate problems, review test ideas and improve documentation. I remained responsible for test design, implementation, execution, verification and final decisions.

## 2. How I used AI

| Area | How I used AI |
|---|---|
| Test planning | Discussed test scenarios, expected results, assumptions and coverage gaps. |
| Playwright automation | Asked for explanations of Playwright assertions, locators, waits and polling. |
| Failure investigation | Used AI to explore possible causes of intermittent test failures and understand trace and network behaviour. |
| Assertion design | Discussed ways to avoid brittle assertions based on hardcoded product names and counts. |
| Documentation | Used AI to review and organise the README, test plan, defect report and release recommendation. |
| Interview preparation | Used AI to restructure notes from the QA interview preparation session into organised topics and prompts. |
| Handover preparation | Used AI to organise the six-minute presentation into a logical sequence. |

## 3. Examples of critical thinking and verification

### Investigating flaky search tests

During investigation of the leading and trailing spaces test (TS05), I observed inconsistent search results in Playwright traces. Some results appeared to contain unrelated products.

I used the trace and observed application behaviour to investigate the issue rather than immediately assuming it was a product defect.

I also considered how to make the assertion less dependent on a fixed catalogue. Instead of hardcoding four expected product names, I used an assertion that checks whether the returned product names contain the search term.

I verified the changes by running the tests locally and from a fresh clone.

### Combined category and price filtering

During TS09, I encountered difficulties with category selection and price-range filtering. I investigated the selected category, slider values and API requests.

I documented the limitation honestly: the test checks the selected Hand Tools category and displayed price range but does not independently verify the category membership of every returned product.

### Reviewing test expectations

I used AI to discuss expected results and test coverage, but checked the suggestions against the product requirements, available documentation and actual application behaviour.

I did not treat AI-generated suggestions as proof that a feature worked.

## 4. How I verified AI output

- Compared suggested test scenarios with the requirements and product-owner clarifications.
- Checked suggested Playwright approaches against the actual application and test results.
- Used traces, logs and API responses to investigate failures.
- Ran tests rather than relying on explanations alone.
- Reviewed generated documentation and corrected statements that did not accurately reflect the work performed.
- Made the final decisions about what to automate, what to leave manual and what limitations to report.

## 5. What I learned about using AI

AI can help generate ideas, explain unfamiliar concepts and speed up investigation, but its answers can sound convincing even when they are incorrect.

I learned to question suggestions, look for supporting evidence and verify behaviour independently.

My aim is to use AI as a learning and review tool rather than allowing it to replace my own reasoning or testing decisions.

## 6. What I would improve

I want to become more independent in investigating automation failures, designing assertions and identifying root causes.

In future projects, I will continue using AI selectively while strengthening my ability to validate requirements, inspect application behaviour and make evidence-based testing decisions.