# Test plan and results

Final release results were recorded on November 28, 2026. [Release notes](FINAL_RELEASE.md) summarize the outcome; [verification records](verification/) contain the dated evidence.

## Automated checks

| Command                | Coverage                                                                                                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`             | 22 cases for email/form validation, required fields, whitespace, input types, length bounds, and theme logic.                                                                     |
| `npm run validate`     | JavaScript syntax, HTML, unique IDs, local assets, and fragment targets.                                                                                                          |
| `npm run build`        | Copy the static site into `dist/`.                                                                                                                                                |
| `npm run test:browser` | 13 Playwright checks for content, navigation, form feedback, theme persistence, axe scans, mobile overflow, keyboard access, reduced motion, blocked storage, and runtime errors. |
| `npm run test:demo` | 11 checks for the exact final video hash, metadata, captions, desktop/mobile playback, pause/resume, volume, fullscreen, layout/accessibility, seeking, ending, and project links. |

To test the built site on Windows with Chrome:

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

`TEST_URL` selects the test origin. The November 28 local run used `http://127.0.0.1:4180/`; the public run used `https://a5ura.github.io/robotics-portfolio/`. CI installs Chromium and tests `dist/`. Browser results are written to `test-results/` and uploaded as CI artifacts.

The demonstration suite requires the built site (`SITE_ROOT=dist`) because the MP4 is downloaded during build. Its results are recorded separately in `test-results/demo-summary.json`; desktop/mobile screenshots are included in the same CI artifact. Mobile checks use a 390 × 844 browser viewport; they do not replace physical-device testing.

## November 28 automated results

| Check                          | Result                                                                    | Evidence                                                                        |
| ------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Unit tests                     | 22 passed, 0 failed                                                       | [Release verification](verification/final-verification-2026-11-28.json)         |
| Validation and build           | Passed                                                                    | Release verification                                                            |
| Local built-site browser suite | 13 passed, 0 failed                                                       | [Local results](verification/local-chrome-2026-11-28.json)                      |
| Deployed-site browser suite    | 13 passed, 0 failed                                                       | [Deployed results](verification/deployed-chrome-2026-11-28.json)                |
| Axe scans                      | Zero detected violations in both themes, locally and deployed             | Dated `local-axe-*` and `deployed-axe-*` files in [verification](verification/) |
| Responsive overflow            | Passed at 320, 375, 390, and 768px; screenshot checks also covered 1920px | Browser and screenshot records                                                  |
| Profile image                  | Visible and loaded from `assets/photo.jfif`                               | [Screenshot records](verification/screenshots-2026-11-28.json)                  |

## Manual testing

Gowtham Kanneganti reported the following results, recorded November 28, 2026. These hands-on checks complement the automated Chrome tests.

| Check               | Result              |
| ------------------- | ------------------- |
| Physical smartphone | Passed              |
| Safari              | Passed              |
| Firefox             | Passed              |
| External links      | Passed              |
| Screen reader       | Passed              |
| Profile photograph  | Visible and working |

## Screenshot review

The [desktop screenshot](screenshots/portfolio-desktop.png) uses a 1920 × 1080 viewport; the [mobile screenshot](screenshots/portfolio-mobile.png) uses 390 × 844. Both are full-page captures of the deployed site in light theme at device scale factor 1. Review covered image loading, clipping, overflow, section order, and the footer.

[Capture metadata](verification/screenshots-2026-11-28.json) records dimensions, timestamps, and hashes. The final desktop capture is 1920px wide; the standard regression harness produces a separate 1440px capture during test runs. [Publication checks](verification/publication-2026-11-28.json) verified the README image links and downloaded bytes.

## Limitations and ongoing testing

Axe covers selected WCAG A/AA rules; manual testing is needed for broader accessibility assessment. The contact form validates and confirms input without sending or storing messages. Repeat browser, accessibility, and link checks after changes.

## November 10 results

The checkpoint recorded 22 unit passes, 13 local Chrome passes, and 13 deployed Chrome passes, with zero failures in the final runs. Initial issues included restricted local network access, an implicit Playwright context, and Chromium installation on an unsupported Ubuntu 26.04 runner. An accessible preview, explicit browser context, and Ubuntu 24.04 resolved those issues. See the [checkpoint](CHECKPOINT_SUMMARY.md), [status update](WEEK_10_11_STATUS_UPDATE.md), and dated verification files for that release.
