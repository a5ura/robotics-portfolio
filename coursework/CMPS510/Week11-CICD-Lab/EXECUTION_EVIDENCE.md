# Week 11 execution evidence

## Hosted workflow runs

| Run                                                                                 | Result  | Details                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [42868682798](https://github.com/a5ura/robotics-portfolio/actions/runs/42868682798) | Failed  | Dependencies, unit tests, validation, and build passed. Browser installation failed with `Playwright does not support chromium on ubuntu26.04-x64`; browser checks and deployment were skipped. |
| [42868833952](https://github.com/a5ura/robotics-portfolio/actions/runs/42868833952) | Success | [Commit dd9099f](https://github.com/a5ura/robotics-portfolio/commit/dd9099f65e51080a7aa0dd39d5d904c0d3db08d2) pinned Ubuntu 24.04. Test and deployment jobs passed.                             |
| [42899331317](https://github.com/a5ura/robotics-portfolio/actions/runs/42899331317) | Success | Setup, unit/static/browser checks, build, and deployment passed.                                                                                                                                |

The [deployment record](../../../docs/verification/deployment-2026-11-10.json) reports 22 passing CI unit tests, 13 passing CI browser checks, HTTP 200, and 13 passing deployed-site browser checks.

## Local broken-test exercise

An isolated copy of `utils.js` and `tests/utils.test.mjs` was tested with Node.js 22.

| Stage              | Assertion                                       | Passed | Failed | Exit code |
| ------------------ | ----------------------------------------------- | -----: | -----: | --------: |
| Baseline           | Original assertion                              |     22 |      0 |         0 |
| Deliberate failure | Expect `toggleTheme("dark")` to return `"dark"` |     21 |      1 |         1 |
| Repair             | Restore expected `"light"`                      |     22 |      0 |         0 |

The assertion change stayed local. The hosted failure above concerned runner compatibility.

## Source files

- [Workflow](../../../.github/workflows/pages.yml).
- [Unit tests](../../../tests/utils.test.mjs).
- [Application utilities](../../../utils.js).
- [Test plan](../../../docs/TEST_PLAN.md).
