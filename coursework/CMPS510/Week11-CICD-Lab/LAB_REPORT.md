# Week 11 CI/CD Workflow Lab — Portfolio Website

**Student:** Gowtham Kanneganti, Bay Atlantic University

**Course:** CMPS 510 — Principles and Concepts of Software Engineering

**Instructor:** Dr. Tsige Tessema

**Project:** Personal Portfolio Page (Project 7) / Robotics Engineering Portfolio

**Evidence date:** November 10, 2026

## 1. Objective

This lab applies CI/CD to the [robotics portfolio](https://github.com/a5ura/robotics-portfolio), a static HTML/CSS/JavaScript site with responsive layouts, navigation, light/dark themes, and a demonstration contact form. The form has no message storage or delivery service.

## 2. Pipeline

The [Test and deploy portfolio workflow](../../../.github/workflows/pages.yml) triggers on pushes to `main`, pull requests, and manual dispatch. It uses Ubuntu 24.04 and Node.js 24. Deployment follows successful tests on main-branch, non-PR runs.

| Stage             | Command                   | Purpose                                     |
| ----------------- | ------------------------- | ------------------------------------------- |
| Dependencies      | `npm ci`                  | Reproducible installation from the lockfile |
| Unit tests        | `npm test`                | 22 email, form, and theme cases             |
| Static validation | `npm run validate`        | Syntax, HTML, assets, IDs, and anchors      |
| Build             | `npm run build`           | Assemble static files in `dist/`            |
| Browser tests     | `npm run test:browser`    | 13 checks against the built site            |
| Deployment        | `actions/deploy-pages@v4` | Publish the successful build                |

Browser artifacts are uploaded even after a failed check. Failed checks block publication. Pull requests are tested without deployment.

## 3. Hosted results

- [Run 42868682798](https://github.com/a5ura/robotics-portfolio/actions/runs/42868682798): dependencies, unit tests, validation, and build passed. Chromium installation failed on unsupported Ubuntu 26.04; browser tests and deployment were skipped.
- [Commit dd9099f](https://github.com/a5ura/robotics-portfolio/commit/dd9099f65e51080a7aa0dd39d5d904c0d3db08d2) pinned Ubuntu 24.04. [Run 42868833952](https://github.com/a5ura/robotics-portfolio/actions/runs/42868833952) passed both jobs, including 22 unit tests and 13 built-site checks.
- [Run 42899331317](https://github.com/a5ura/robotics-portfolio/actions/runs/42899331317) also passed setup, tests, validation, build, and deployment.

The [deployment record](../../../docs/verification/deployment-2026-11-10.json) reports HTTP 200 and 13 passing browser checks on the public site.

## 4. Broken-test exercise

I used an isolated copy of `utils.js` and `tests/utils.test.mjs` with Node.js 22:

1. Baseline: **22 passed, 0 failed**, exit code 0.
2. Changed the expected result of `toggleTheme("dark")` from `"light"` to `"dark"`: **21 passed, 1 failed**, exit code 1.
3. Restored the correct assertion: **22 passed, 0 failed**, exit code 0.

This local exercise demonstrates assertion failure and repair. The hosted failure in section 3 demonstrates runner compatibility recovery. The deliberate test edit was not committed.

## 5. Infrastructure

GitHub hosts source control and Actions runners; GitHub Pages serves `dist/`. The runner needs npm access and a supported Chromium installation. The deployed application has no backend, database, or email delivery. Browser and accessibility coverage is limited to the checks described in the [test plan](../../../docs/TEST_PLAN.md).

## 6. Monitoring

The [monitoring plan](MONITORING_PLAN.md) proposes checks for Actions health, HTTP availability, runtime errors, navigation, form feedback, theme persistence, mobile layout, keyboard access, reduced motion, and accessibility. Failed checks should be investigated before release, with logs retained for diagnosis.

## 7. Reflection

Automated validation and test-gated deployment give a small static site repeatable release criteria. The runner failure showed why environment compatibility matters; the local exercise showed how an incorrect assertion causes a nonzero test exit code. Post-release monitoring complements CI by detecting later regressions.

**AI assistance disclosure:** I defined the project scope and requirements. ChatGPT and OpenAI Codex Desktop assisted with implementation, testing, and documentation. See the [README disclosure](../../../README.md#development-approach-and-ai-assistance).
