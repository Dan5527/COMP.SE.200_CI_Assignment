# COMP.SE.200_CI_Assignment

[![Coverage Status](https://coveralls.io/repos/github/Dan5527/COMP.SE.200_CI_Assignment/badge.svg?branch=main)](https://coveralls.io/github/Dan5527/COMP.SE.200_CI_Assignment?branch=main)

## Introduction

This report documents the implementation, execution, and evaluation of an automated unit testing and code coverage pipeline for the project repository. It builds on the initial test plan from Part 1 by translating planned test cases into executable Jest unit tests, integrating continuous integration (CI) via GitHub Actions, and tracking coverage metrics through Coveralls.

### Contents of This Document

* **CI Pipeline and Test Implementation:** An overview of the GitHub Actions workflow, Jest ECMAScript Modules (ESM) test configuration, Coveralls integration, local execution instructions, and alterations made to the original test plan (including function-selection adjustments from internal helpers to the main `src` library).
* **Test Execution and Coverage Results:** Console test outcomes, milestone comparisons across tagged repository snapshots (`v1-pipeline`, `v2-manual-tests`, and `v3-ai-tests`), and coverage reports from Coveralls.
* **Manual vs. AI-Generated Test Comparison:** An evaluation of coverage changes, newly discovered edge cases, and behavioral findings when supplementing manual unit tests with AI-generated tests.

### Purpose of This Document

The purpose of this document is to provide a reproducible technical record of how automated testing and coverage reporting were configured and verified, explain any deviations from the Part 1 test plan, and present empirical evidence of test results and code coverage across development milestones.

## Implementation of CI Pipeline and Tests

### Implementation Overview

The project uses an ESM codebase with Jest configured for ESM execution via `NODE_OPTIONS=--experimental-vm-modules` and coverage reporting uploaded to Coveralls. To track project milestones cleanly without cluttering branches, commit snapshots are tagged on GitHub:

* `v1-working-pipeline`: the initial working CI setup.
* `v2-manual-tests`: after adding the manual unit tests from the Part 1 test plan (`toNumber.js` and `add.js`).
* `v3-ai-tests`: after supplementing the manual tests with AI-generated tests.

### Test Plan Alterations

In Part 1, 10 functions were selected based on three use-case scenarios to guide unit testing. During implementation it became clear that 4 of those 10 functions were internal helpers (from the library's internal helper path) and not part of the public `src` library that the test suite is meant to cover. They were replaced with the public `src` functions that fill the same role in the scenarios. The other 6 selections (`isEmpty.js`, `toNumber.js`, `defaultTo.js`, `chunk.js`, `upperFirst.js`, `isLength.js`) are public `src` functions and were kept unchanged.

#### Replaced functions

| Part 1 selection (internal helper) | Replacement (`src`) | Aspect tested | Flow count (Part 1 → now) |
| --- | --- | --- | --- |
| `baseInRange.js` | `clamp.js` | Stock, quantity and price range check | 20 → 19 |
| `baseSum.js` | `add.js` | Sum of stock and cart lines (financial) | 12 → 12 |
| `baseIsMatch.js` | `eq.js` | Comparison of a product with an existing one (matching rule) | 17 → 14 |
| `createRound.js` | `ceil.js` | Rounding to cents (financial) | 6 → 6 |

The scenarios describe what the system must do and do not name library functions, so the scenario flows themselves are unchanged. The aspect tested by each replacement, its MoSCoW priority and the overall ranking order are also unchanged. The flow counts were recalculated against the scenarios for the new functions, which is why two of them differ from Part 1.

#### Differences from the original selection

Replacing a function is not always like-for-like. The following differences are recorded here:

* **Reduced filter coverage:** `eq.js` compares values (used for the matching rule on name, producer, price and content), but it does not evaluate several filters together the way `baseIsMatch.js` did. The filter-evaluation logic in S2-M1, S2-F1 and S3-F9 is therefore no longer executed. Those paths still reach other selected functions (`clamp.js`, `isEmpty.js`, `chunk.js` and `defaultTo.js`), and the plan already states that paths not covered by the ten selected functions are not executed.
* **Price range check S2-F2:** the case where the minimum price is above the maximum is a comparison between two bounds rather than a check of a single value against bounds, so it is no longer counted under `clamp.js`. It remains a requirement in the scenario.
* **Rounding rule:** `ceil.js` always rounds up. The scenarios do not define how cents are rounded, so an assumption was added to the test plan (Testing Related Assumptions, new item 2.5.7): amounts are rounded up to the next cent.
* **Numeric input:** user-entered quantities arrive as text, so tests that add quantities convert them with `toNumber.js` first.

#### Other adjustments during implementation

Manual unit tests for `toNumber.js` (`TN-01` through `TN-17`) and `add.js` (`TN-18` through `TN-27`) were added to the test suite to verify numeric identity, zero/sign boundaries, `valueOf()` object conversion, symbol coercion to `NaN`, string parsing (decimal, hex, binary, and non-numeric text), and boolean conversion. While translating the test plan into executable code, a few adjustments were made:

* **Method casing:** Table C1 wrote `valueof`, whereas JavaScript's numeric conversion hook is `valueOf` with an uppercase `O`.
* **Assertion alignment:** `TN-08` specifies an object with `valueOf()` returning `{ result: 5 }` and expects `"[object Object]"`, which is tested directly and any runtime discrepancy between string coercion and returning the object is noted in test results rather than silently altered.
* **Separate test files:** Manual tests and AI-generated tests for `toNumber.js` and `add.js` are kept in separate `manual_toNumber.test.js` and `manual_add.test.js` respectively, while the AI version of these tests will be labelled `ai_toNumber.test.js` and `ai_add.test.js`.

### GitHub Actions Workflow and Configuration

The CI pipeline is defined in `.github/workflows/coverage.yml` and runs on GitHub-hosted cloud runners (`ubuntu-latest`) rather than on the local machine:

* **Triggers (`on`):** Configured to run automatically on pushes to `main` (and pull requests, where applicable) so every change is verified and reported without manual intervention.
* **Runner environment (`runs-on: ubuntu-latest`):** Provisions a fresh Linux virtual machine for each run, executes the job in isolation from local files, and tears down the VM after completion.
* **Checkout (`actions/checkout@v4`):** Clones the repository source code at the triggered commit into the runner workspace.
* **Node.js setup (`actions/setup-node@v4`):** Installs Node.js v20 and enables npm dependency caching (`cache: 'npm'`) so repeated runs reuse cached packages instead of re-downloading every tarball from scratch.
* **Clean dependency install (`npm ci`):** Installs exact versions from `package-lock.json` for deterministic, reproducible builds in CI.
* **Test and coverage execution (`npm run coverage`):** Executes `NODE_OPTIONS=--experimental-vm-modules jest --coverage`, printing test results and console coverage output to the GitHub Actions log while writing `./coverage/lcov.info`.
* **Coveralls upload (`coverallsapp/github-action`):** Sends `coverage/lcov.info` to Coveralls using GitHub's built-in `${{ secrets.GITHUB_TOKEN }}`. No tokens, passwords, or secrets are hardcoded in the repository, and the `README.md` badge links dynamically to the Coveralls report.

### Running Unit Tests and Generating Coverage Locally

Tests and coverage reports can be executed locally without GitHub Actions or any external CI runner:

1. **Install dependencies:** Run `npm ci` from the project root so local packages match `package-lock.json`.
2. **Run the full test suite with coverage:**
   ```bash
   npm run coverage
   ```