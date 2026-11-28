# Gowtham Kanneganti — Robotics & AI Engineer

I work at the intersection of robotics deployment, industrial automation, systems integration, computer vision, and applied AI. This portfolio brings together a few examples of my work and the engineering skills I use to take systems from development into real-world operation.

**[View my portfolio](https://a5ura.github.io/robotics-portfolio/)** · [GitHub](https://github.com/a5ura) · [LinkedIn](https://www.linkedin.com/in/gowtham-c-kanneganti/) · [Email](mailto:gowthamkanneganti@outlook.com)

![Desktop view of the portfolio](docs/screenshots/portfolio-desktop.png)

[View the mobile layout](docs/screenshots/portfolio-mobile.png)

Fresh full-page captures of the deployed site, November 28, 2026: desktop viewport **1920 × 1080** and mobile viewport **390 × 844**, both showing the actual profile photograph. Full-page image heights extend beyond the viewport to include the complete website.

## Featured work

**[MaintainAI](https://github.com/a5ura/MaintainAI)** — An AI-assisted equipment maintenance and troubleshooting project. It brings together issue tracking, maintenance history, retrieval of similar incidents, and guided investigation of equipment problems.

**Robotic server disassembly and automation** — Engineering experience with industrial robotic workcells, including deployment, integration, commissioning, testing, and troubleshooting.

**Computer vision and robotic inspection** — Machine-vision and inspection workflows used to support automated verification and quality checks.

The latter two cards describe engineering experience, not public source-code projects. Their illustrations are conceptual rather than photographs of deployed systems.

## About the website

This is a responsive, single-page portfolio built with HTML, CSS, and JavaScript. It includes:

- An introduction, professional background, education, and technical skills.
- Three featured project/experience cards and links to my professional profiles.
- Light and dark themes, with the selected preference saved in the browser.
- A contact-form **demonstration** with input validation and a confirmation message.
- Keyboard-friendly navigation, semantic page structure, and reduced-motion support.

**The contact form does not send or save messages.** For an actual inquiry, use the [email link](mailto:gowthamkanneganti@outlook.com).

## Run locally

You'll need Node.js 22 or newer and npm.

```powershell
git clone https://github.com/a5ura/robotics-portfolio.git
cd robotics-portfolio
npm ci
npm run dev
```

Then open **http://127.0.0.1:4173/**. The application itself is static; Node.js is used for the local development server and tests, not for a production backend.

## Tests and deployment

The project uses Node's built-in test runner for form/theme logic, HTML and JavaScript validation, and Playwright for browser checks. GitHub Actions runs the checks against the built site before deploying the `main` branch to GitHub Pages.

```powershell
npm test
npm run validate
npm run build

# In a separate terminal while npm run dev is running:
npx playwright install chromium
npm run test:browser
```

The November 28 final verification passed **22 unit tests, 13 local browser checks, and 13 deployed-site browser checks**, with zero failures. JavaScript/HTML validation, static asset checks, and the build passed. See the [test plan](docs/TEST_PLAN.md), [final release record](docs/FINAL_RELEASE.md), and [GitHub Actions history](https://github.com/a5ura/robotics-portfolio/actions).

**Student-confirmed manual verification, recorded November 28:** physical smartphone testing, Safari, Firefox, external links, manual screen-reader verification, and the actual profile photograph all passed. These are the student's reported hands-on results, separate from the Codex-executed Chrome automation. Browser/device versions and assistive-technology details were not supplied.

## Project files

- `index.html`, `styles.css`, `script.js` — Page content, styling, and browser interactions.
- `utils.js` — Reusable contact validation and theme utilities.
- `assets/` — Site graphics and the replaceable profile image.
- `tests/` and `tools/` — Automated tests, local server, and build utilities.
- `.github/workflows/pages.yml` — Continuous integration and GitHub Pages deployment.
- `docs/` — Requirements, design, verification records, and course deliverables.

## CMPS 510 project

This website is also my **Personal Portfolio Page** project for CMPS 510, _Principles and Concepts of Software Engineering_, at Bay Atlantic University.

The assignment focuses on planning, building, testing, and publishing a small working application. The supporting materials include:

- [Final project report (PDF)](docs/CMPS510_Portfolio_Final_Report.pdf) — Final submission, November 28, 2026.
- [Application of CMPS 510 Course Concepts in My Final Project](docs/CMPS510_Course_Concepts_Reflection_Final.pdf).
- [Short project report (PDF)](docs/CMPS510_Portfolio_Short_Report.pdf) — Five user stories, acceptance criteria, and a layout diagram.
- [Final release and verification record](docs/FINAL_RELEASE.md).
- [Requirements](docs/REQUIREMENTS.md) and [architecture notes](docs/ARCHITECTURE.md).
- [November 15 checkpoint summary](docs/CHECKPOINT_SUMMARY.md).
- [Week 10–11 status update](docs/WEEK_10_11_STATUS_UPDATE.md).

## Development Approach and AI Assistance

This portfolio was developed as an individual software engineering project. I established the project goals, selected the technology stack, defined the requirements, provided the professional content, and directed the development process.

I used ChatGPT to help organize the requirements and OpenAI Codex Desktop as an AI-assisted implementation tool for application development, testing, documentation, and deployment automation.

I personally reviewed portions of the source code and tested the deployed website. The application code was generated with Codex assistance rather than manually written by me.

A detailed explanation of my contributions, development workflow, tools, and verification process is available in the [Development Process](docs/DEVELOPMENT_PROCESS.md).

## Post-submission maintenance (optional)

- Expand engineering case studies with additional non-confidential examples.
- Repeat browser, accessibility, external-link, and dependency checks when content or tooling changes.

The final website and documentation are ready for video recording after the recorded verification. Video generation has not been started. The dated checkpoint documents remain historical records, and both academic PDFs are preserved unchanged.
