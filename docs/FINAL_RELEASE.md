# Final release — November 28, 2026

**Project:** CMPS 510 Personal Portfolio Page — Robotics Engineering Portfolio

**Student:** Gowtham Kanneganti, Bay Atlantic University

**Status:** Website, documentation, academic reports, and demonstration video complete for final submission.

[Live portfolio](https://a5ura.github.io/robotics-portfolio/) · [Repository](https://github.com/a5ura/robotics-portfolio) · [Test plan](TEST_PLAN.md) · [Verification record](verification/final-verification-2026-11-28.json)

## Release contents

The release includes the profile photograph, full-page screenshots, and final engineering documentation. Deployed application files matched commit `4d4e4ac336918f2503768fcffe29ca43f9fdad38` during verification.

| Screenshot                                   | Viewport    | Full-page PNG |
| -------------------------------------------- | ----------- | ------------- |
| [Desktop](screenshots/portfolio-desktop.png) | 1920 × 1080 | 1920 × 4240   |
| [Mobile](screenshots/portfolio-mobile.png)   | 390 × 844   | 390 × 6971    |

Playwright captured the live site on November 28 using Chrome 158.0.8127.88, light theme, and device scale factor 1. Visual review found no clipping, overflow, or image-loading problems. [Screenshot metadata](verification/screenshots-2026-11-28.json) includes capture times, dimensions, and hashes.

## Verification results

| Automated check                 | Passed | Failed |
| ------------------------------- | ------ | ------ |
| Unit tests                      | 22     | 0      |
| Local built-site browser checks | 13     | 0      |
| Deployed-site browser checks    | 13     | 0      |

Validation and build passed. Axe detected zero violations under the configured rules in both themes, locally and on the live site. Responsive checks covered 320, 375, 390, 768, and 1920px widths. The 400 × 400 profile image loaded in both screenshot viewports.

Manual testing by Gowtham Kanneganti covered a physical smartphone, Safari, Firefox, external links, a screen reader, and the profile photograph. All six results were recorded as passed on November 28; see the [manual testing table](TEST_PLAN.md#manual-testing).

## Deployment evidence

- [Application/photo run 46194400148](https://github.com/a5ura/robotics-portfolio/actions/runs/46194400148) passed for commit `4d4e4ac336918f2503768fcffe29ca43f9fdad38`.
- [Release run 46200836173](https://github.com/a5ura/robotics-portfolio/actions/runs/46200836173) passed both test and deployment jobs for commit `4a1d586cc6d100cfb95f09bdefca9b9ab8dd6bda`, including 22 unit tests and 13 built-site browser checks.
- [Publication checks](verification/publication-2026-11-28.json) returned HTTP 200 for the site, repository, and screenshot URLs. The README displayed the desktop image at 1920 × 4240, and both downloadable images matched the reviewed captures.
- [Actions history](https://github.com/a5ura/robotics-portfolio/actions) records subsequent runs.

## Final demonstration

**[Watch the demonstration in your browser](https://a5ura.github.io/robotics-portfolio/demo/)** with native playback and fullscreen controls. The Pages build serves the verified final MP4; the release remains available for downloads.

[CMPS 510 — Final Project Submission](https://github.com/a5ura/robotics-portfolio/releases/tag/v1.0.0-final) publishes the [submission video](https://github.com/a5ura/robotics-portfolio/releases/download/v1.0.0-final/CMPS510_Final_Project_Demonstration_Submission.mp4) and [SRT subtitles](https://github.com/a5ura/robotics-portfolio/releases/download/v1.0.0-final/CMPS510_Final_Subtitles.srt) as release attachments.

- Duration: **2:56 (176 seconds)**; size: **22,518,036 bytes (22.52 MB)**.
- Format: **1920 × 1080, 30 FPS, H.264 video and AAC audio**.
- All ten scenes are included, with replacement narration for Scenes 3, 5.5, and 6 and regenerated embedded subtitles.
- Full decode and complete browser playback passed, with zero dropped or corrupted frames. All 53 subtitle cue frames were visually inspected.
- Narration measures −16.04 LUFS integrated and −1.34 dBTP; no digital clipping was detected. Direct perceptual listening was unavailable.

Video SHA-256: 5f23e1969887724295949292fdb30edd8c6ee7c19417877cb4e5f34f92a3c5e7.

## Academic reports

- [Short report](CMPS510_Portfolio_Short_Report.pdf).
- [Final project report](CMPS510_Portfolio_Final_Report_Updated.pdf).
- [Course concepts reflection](CMPS510_Course_Concepts_Reflection_Final.pdf).

Report hashes and earlier results are available in the [verification records](verification/). The [checkpoint](CHECKPOINT_SUMMARY.md) and [status update](WEEK_10_11_STATUS_UPDATE.md) document the November 10 project state.

## Limitations and maintenance

The contact form is a local demonstration without message delivery or storage. Automated accessibility scans cover selected rules rather than full WCAG conformance. Future maintenance includes richer case studies and periodic compatibility, accessibility, link, and dependency checks.
