# Final release and verification - November 28, 2026

**Project:** CMPS 510 Personal Portfolio Page - Robotics Engineering Portfolio

**Student:** Gowtham Kanneganti, Bay Atlantic University

**Status:** Website, final screenshots, and documentation prepared for submission and video recording. Video generation has not started.

[Live portfolio](https://a5ura.github.io/robotics-portfolio/) · [Source repository](https://github.com/a5ura/robotics-portfolio) · [Test plan](TEST_PLAN.md) · [Machine-readable final evidence](verification/final-verification-2026-11-28.json)

## Release scope

This update refreshes deployed-site screenshots and active documentation/verification records. It makes no application, design, feature, test, workflow, or dependency changes. Application source at `4d4e4ac336918f2503768fcffe29ca43f9fdad38`, including the supplied `assets/photo.jfif`, matched the deployed files byte for byte during final capture.

## Fresh README screenshots

| Image                                        | Browser viewport | Full-page PNG | Source             |
| -------------------------------------------- | ---------------- | ------------- | ------------------ |
| [Desktop](screenshots/portfolio-desktop.png) | 1920 × 1080      | 1920 × 4240   | Deployed portfolio |
| [Mobile](screenshots/portfolio-mobile.png)   | 390 × 844        | 390 × 6971    | Deployed portfolio |

Captured with Playwright using local Chrome 158.0.8127.88 on November 28, 2026, at device scale factor 1 in light theme. The full-page images show all sections, the actual photograph, and the footer. Full desktop review and mobile section close-ups were used to inspect image loading, clipping, overflow, and section layout. No layout problem was observed in the reviewed final images. Capture timestamps, PNG hashes, and viewport/image dimensions are in [screenshot evidence](verification/screenshots-2026-11-28.json).

## Executed automated verification

| Check                                        | Passed | Failed |
| -------------------------------------------- | ------ | ------ |
| Node unit tests                              | 22     | 0      |
| Local built-output Chrome integration checks | 13     | 0      |
| Deployed-site Chrome integration checks      | 13     | 0      |

JavaScript/HTML/static validation and the build passed. Local and deployed axe scans detected zero violations in each theme for their configured rules. Responsive checks covered 320, 375, 390, and 768px, with additional no-overflow checks at the final 1920px desktop and 390px mobile capture widths. The public page and supplied photo responded successfully; the photo decoded at 400 × 400 pixels and was visible in both captures.

These automated outcomes were executed by Codex and are separate from student-confirmed manual testing. Automated scans are not a complete accessibility certification.

## Student-confirmed manual outcomes

All six results were supplied by the student and recorded November 28, 2026: **physical smartphone testing, Safari, Firefox, external links, manual screen-reader verification, and the actual profile photograph passed**. The [manual verification table](TEST_PLAN.md#student-confirmed-manual-verification) preserves attribution. Device models, browser versions, screen-reader details, and individual manual execution dates were not supplied and are not inferred.

## CI/CD and publication

The [application/photo workflow](https://github.com/a5ura/robotics-portfolio/actions/runs/46194400148) completed successfully for application commit `4d4e4ac336918f2503768fcffe29ca43f9fdad38`.

Final screenshot/documentation snapshot commit `4a1d586cc6d100cfb95f09bdefca9b9ab8dd6bda` was pushed to `main`. Its [test-and-deploy run](https://github.com/a5ura/robotics-portfolio/actions/runs/46200836173) completed successfully: both jobs passed, including **22 unit tests and 13 built-output Chromium checks, zero failures**, plus validation/build. The established workflow was not modified.

Post-publication Playwright verification confirmed HTTP 200 for the live site and GitHub repository, successful portrait display, and unchanged deployed application files. The rendered GitHub README decoded the desktop image at 1920 × 4240; its mobile link resolves to the updated image. Both screenshot URLs returned HTTP 200 and bytes matching the visually reviewed local captures. See [publication evidence](verification/publication-2026-11-28.json) and [final verification](verification/final-verification-2026-11-28.json). The publication evidence is recorded in a follow-up documentation commit; [Actions history](https://github.com/a5ura/robotics-portfolio/actions) lists each actual run.

## Preserved academic and historical records

Both PDFs remain unchanged:

- [Previous short report](CMPS510_Portfolio_Short_Report.pdf), SHA-256 `0dc0d55cc72a0bd0dc1ecc8ccb2a3ddb06552833221ad53bfeca5e79fde84d37`.
- [Final project report](CMPS510_Portfolio_Final_Report.pdf), SHA-256 `9eee9931d5df37e843d99280e4e57a235e887275ff0b8b4874b5fdb724609ab3`.

The [November checkpoint](CHECKPOINT_SUMMARY.md), [delayed status update](WEEK_10_11_STATUS_UPDATE.md), and November 10 verification files are preserved as dated history. Their earlier open items describe the checkpoint state; the final records above describe the current completed checks.

## Readiness and post-submission maintenance

No website verification tasks remain open in the recorded final checks. The site and documentation are ready for video recording; **no video has been generated**. Recording remains a separate next activity. The demonstration form intentionally sends and stores no messages.

Optional post-submission maintenance consists of richer non-confidential engineering case studies, routine link/dependency checks, and renewed compatibility/accessibility checks after future changes. These are future improvements, not outstanding submission defects.
