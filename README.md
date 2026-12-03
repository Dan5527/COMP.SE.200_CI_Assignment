# COMP.SE.200 CI Assignment

[![CI](https://github.com/Dan5527/COMP.SE.200_CI_Assignment/actions/workflows/coverage.yml/badge.svg)](https://github.com/Dan5527/COMP.SE.200_CI_Assignment/actions/workflows/coverage.yml)
[![Coverage Status](https://coveralls.io/repos/github/Dan5527/COMP.SE.200_CI_Assignment/badge.svg?branch=main)](https://coveralls.io/github/Dan5527/COMP.SE.200_CI_Assignment?branch=main)

Automated unit testing and code coverage for a JavaScript (ESM) utility library used by an e-commerce scenario. Tests are written with Jest, run on every push by GitHub Actions, and coverage is reported to Coveralls.

## How the pipeline works

```mermaid
flowchart LR
    A[Push / PR to main] --> B[ubuntu-latest runner]
    B --> C[npm ci]
    C --> D[npm run coverage]
    D --> E[coverage/lcov.info]
    E --> F[Coveralls report]
```

The workflow is defined in `.github/workflows/coverage.yml`:

1. **Trigger:** runs on pushes to `main` and on pull requests.
2. **Environment:** a fresh `ubuntu-latest` VM, discarded after each run.
3. **Setup:** checks out the code and installs Node.js 20 with npm caching.
4. **Install:** `npm ci` installs the exact versions in `package-lock.json`.
5. **Test and coverage:** `npm run coverage` runs `jest --coverage` with `NODE_OPTIONS=--experimental-vm-modules` (needed for ESM) and writes `coverage/lcov.info`.
6. **Report:** the coverage file is uploaded to Coveralls using GitHub's built-in `GITHUB_TOKEN`. No secrets are stored in the repository.

## Run locally

```bash
npm ci
npm run coverage
```

## What is tested

Ten functions from the library's public `src` folder, chosen from three store scenarios (CSV product import, search and cart, single product entry) and ranked by MoSCoW priority:

`add`, `ceil`, `chunk`, `clamp`, `defaultTo`, `eq`, `isEmpty`, `isLength`, `toNumber`, `upperFirst`

For `toNumber` and `add`, manual tests (written from the test plan) and AI-generated tests (Gemini) are kept in separate files so their coverage can be compared. The AI tests raised `toNumber` branch coverage from 81.81% to 100%, but also contained a mistake, which is kept in the repo as a `test.failing` case. High branch coverage alone did not catch domain mismatches that the manual, requirement-driven tests surfaced, so the two approaches complement each other.

## Milestones

Snapshots are tagged so each stage can be inspected:

| Tag | Contents | Coverage |
| --- | --- | --- |
| `v1-working-pipeline` | CI, Jest ESM and Coveralls set up | - |
| `v2-manual-tests` | Manual tests for `toNumber` and `add` | 74% (Coveralls) |
| `v3-ai-tests` | Adds AI-generated tests for the same two functions | 77.04% (Coveralls) |
| `main` | Full 10-function suite (85 tests) | 89.62% statements, 67.16% branches (Jest) |

## Known failing tests

Four suites fail on `main` as expected, because they expose real defects in the library, which was left unmodified. Each is logged as a [GitHub issue](https://github.com/Dan5527/COMP.SE.200_CI_Assignment/issues):

| Issue | Function | Defect | Severity |
| --- | --- | --- | --- |
| E-001 | `clamp` | Returns wrong values for in-range, out-of-range and numeric string inputs | Critical |
| E-002 | `eq` | `eq(null, undefined)` returns `true` | Critical |
| E-003 | `defaultTo` | `defaultTo(NaN, 10)` returns `NaN` instead of `10` | Major |
| E-004 | `chunk` | `chunk(['a','b','c','d'], 2)` returns `[undefined, undefined]` | Minor |

Because Jest exits with a non-zero code, the workflow stops before the Coveralls upload, so Coveralls still shows the last passing build. Jest and coverage output for each stage is kept in the [`baselines/`](baselines/) folder.

## Conclusion

The library is not production-ready until E-001 and E-002 (both on "Must" functions) are fixed. Coverage shows which code ran, not whether it is correct, and only 10 functions were unit tested, so integration and end-to-end tests would still be needed for the full application.
