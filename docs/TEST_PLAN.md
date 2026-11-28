# Test plan and execution

Final verification recorded November 28, 2026. Automated checks were executed by Codex; manual outcomes below were confirmed by the student. The [final release](FINAL_RELEASE.md) and [dated evidence](verification/final-verification-2026-11-28.json) collect the current results. The November 10 evidence remains unchanged in `docs/verification/` and the checkpoint documents.

## Existing automated checks

- `npm test`: Node built-in runner; 22 cases covering valid/invalid email, missing/whitespace/non-string fields, length bounds, valid contact data, and theme resolution/toggling.
- `npm run validate`: JavaScript syntax, recommended HTML validation, unique IDs, local asset existence, and fragment targets.
- `npm run build`: explicit static file allowlist into `dist/`.
- `npm run test:browser`: 13 Playwright checks: page/sections/cards/portrait, navigation, required-field errors/focus, invalid email, honest successful form/no requests or stored message, persisted theme, axe dark, axe light, four mobile widths, keyboard skip link, reduced motion, disabled storage, and JavaScript errors.

For local Windows Chrome, serve the built output:

```powershell
npm test
npm run validate
npm run build
$env:SITE_ROOT = 'dist'
npm run dev
# In another terminal:
$env:BROWSER_CHANNEL = 'chrome'
npm run test:browser
```

`TEST_URL` selects another origin, including the deployed site. The final local run used `http://127.0.0.1:4180/`; the deployed run used `https://a5ura.github.io/robotics-portfolio/`. CI installs Playwright Chromium and serves `dist/`. The existing test harness was not changed.

## Automated results - November 28, 2026

| Check                             | Result                                                                                              | Evidence                                                                        |
| --------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Unit tests                        | 22 passed, 0 failed                                                                                 | [Final verification](verification/final-verification-2026-11-28.json)           |
| JavaScript/HTML/static validation | Passed                                                                                              | Final verification record                                                       |
| Static build                      | Passed                                                                                              | Final verification record                                                       |
| Local built-output Chrome suite   | 13 passed, 0 failed                                                                                 | [Local browser results](verification/local-chrome-2026-11-28.json)              |
| Deployed-site Chrome suite        | 13 passed, 0 failed                                                                                 | [Deployed browser results](verification/deployed-chrome-2026-11-28.json)        |
| axe light/dark scans              | Zero detected violations in each theme, locally and deployed                                        | Dated `local-axe-*` and `deployed-axe-*` files in [verification](verification/) |
| Responsive overflow               | Passed at 320, 375, 390, 768px in the existing suite; final captures also checked at 1920 and 390px | Browser and screenshot evidence                                                 |
| Actual deployed portrait          | Loaded, visible, and matches the supplied `assets/photo.jfif` file                                  | [Screenshot/source evidence](verification/screenshots-2026-11-28.json)          |

The configured axe rules cover WCAG A/AA checks, not complete WCAG conformance. Automated Chrome/Chromium execution does not constitute a manual Safari, Firefox, physical-phone, or screen-reader test.

## Student-confirmed manual verification

These outcomes were supplied by Gowtham Kanneganti in the final-update request and recorded on **November 28, 2026**. The confirmation date is not an invented execution date. Specific device models, browser versions, operating systems, screen-reader products, and step-by-step logs were not supplied.

| Activity                          | Result                       | Evidence source                                                                        |
| --------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------- |
| Physical smartphone testing       | Passed                       | Student confirmation                                                                   |
| Safari browser testing            | Passed                       | Student confirmation                                                                   |
| Firefox browser testing           | Passed                       | Student confirmation                                                                   |
| External links                    | Passed - working             | Student confirmation                                                                   |
| Manual screen-reader verification | Passed                       | Student confirmation                                                                   |
| Actual profile photograph         | Passed - visible and working | Student confirmation; also independently loaded in the automated deployed-site capture |

These confirmations resolve the corresponding previously open manual items. They are separate from the Codex-executed automated checks. The contact form remains a demonstration and does not send or store messages; working links are not a claim that the form delivered email.

## Final screenshot capture and visual inspection

Fresh Playwright captures came from the deployed site, after both regression suites finished:

- [Desktop full page](screenshots/portfolio-desktop.png): viewport **1920 × 1080**, device scale factor 1, light theme.
- [Mobile full page](screenshots/portfolio-mobile.png): viewport **390 × 844**, device scale factor 1, light theme.

Full-page PNG heights exceed viewport heights to include the entire website. Both include the actual photograph. Dimensions, source URL, capture time, hashes, and portrait information are recorded in [screenshots-2026-11-28.json](verification/screenshots-2026-11-28.json). The standard browser suite emits a 1440px desktop screenshot; the dedicated final capture replaces it with the requested 1920px README image. CI-generated temporary captures do not replace the committed README screenshots.

The final images are visually reviewed for clipping, overflow, image loading, section order, and footer completion. Mobile section/portrait close-ups support that review. Visual inspection is an agent screenshot review, distinct from the student's manual device/browser confirmations.

## Publication, preservation, and maintenance

The final documentation is committed and pushed through the existing test-and-deploy workflow; the final release record identifies verified CI evidence. Both academic PDF reports, the dated checkpoint/status documents, and the November 10 verification files are preserved unchanged. No application behavior, design, tests, dependencies, or workflow configuration is modified.

No website verification items remain open after the recorded checks. Optional post-submission maintenance includes periodic compatibility/accessibility/link checks, dependency review, and richer non-confidential case studies. Video generation has not been started; recording is the next separately requested activity.

## Historical November 10 verification

The original record reported 22 unit passes, 13 local Chrome passes, and 13 deployed Chrome passes, zero failures in those final runs. Initial local browser attempts were blocked by sandbox networking; the accessible local preview and corrected explicit Playwright context resolved the harness issues before the passing results. The first CI attempt could not install the test browser on Ubuntu 26.04, so the workflow was pinned to Ubuntu 24.04 before the successful run. Historical results and dated artifacts remain in the [checkpoint summary](CHECKPOINT_SUMMARY.md), [status update](WEEK_10_11_STATUS_UPDATE.md), and November 10 verification files; they are not relabeled as current results.
