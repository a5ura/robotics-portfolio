# Gowtham Kanneganti — Robotics & AI Engineer

I work in robotics deployment, industrial automation, systems integration, computer vision, and applied AI. This portfolio presents my engineering background, selected work, and technical skills.

**[View my portfolio](https://a5ura.github.io/robotics-portfolio/)** · [GitHub](https://github.com/a5ura) · [LinkedIn](https://www.linkedin.com/in/gowtham-c-kanneganti/) · [Email](mailto:gowthamkanneganti@outlook.com)

## Final Project Demonstration

**[Watch Final Project Demonstration](https://a5ura.github.io/robotics-portfolio/demo/)** — **2 minutes 56 seconds**. Play directly in your browser with fullscreen controls and embedded English subtitles.

The demonstration covers project requirements, website functionality, technical decisions, software engineering principles, testing, deployment, and academic deliverables.

[Final project report](docs/CMPS510_Portfolio_Final_Report.md) · [Course concepts reflection](docs/CMPS510_Course_Concepts_Reflection.md) · [Live website](https://a5ura.github.io/robotics-portfolio/) · [Release and subtitles](https://github.com/a5ura/robotics-portfolio/releases/tag/v1.0.0-final)

![Desktop view of the portfolio](docs/screenshots/portfolio-desktop.png)

[View the mobile layout](docs/screenshots/portfolio-mobile.png)

Full-page screenshots captured from the live site on November 28, 2026, at desktop viewport **1920 × 1080** and mobile viewport **390 × 844**.

## Featured work

**[MaintainAI](https://github.com/a5ura/MaintainAI)** — An AI-assisted equipment maintenance and troubleshooting project covering issue tracking, maintenance history, similar-incident retrieval, and guided investigation.

**Robotic server disassembly and automation** — Engineering experience with industrial robotic workcells, including deployment, integration, commissioning, testing, and troubleshooting.

**Computer vision and robotic inspection** — Machine-vision and inspection workflows supporting automated verification and quality checks.

MaintainAI is a public software project. The other cards describe engineering experience, with conceptual illustrations.

## Website features

- Professional background, education, and technical skills.
- Three project and experience cards, plus professional contact links.
- Responsive layouts, light/dark themes, and a saved theme preference.
- A demonstration contact form with validation and confirmation.
- Keyboard navigation, semantic markup, and reduced-motion support.

**The contact form does not send or store messages.** For inquiries, use the [email link](mailto:gowthamkanneganti@outlook.com).

## Run locally

Requirements: Node.js 22 or newer and npm.

```powershell
git clone https://github.com/a5ura/robotics-portfolio.git
cd robotics-portfolio
npm ci
npm run dev
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Node.js supports local development and testing; the deployed website is static.

## Tests and deployment

```powershell
npm test
npm run validate
npm run build

# With the local server running in another terminal:
npx playwright install chromium
npm run test:browser
```

The November 28 release passed **22 unit tests, 13 local browser checks, and 13 deployed-site browser checks**, with zero failures. Validation and build passed. Manual testing by Gowtham Kanneganti covered a physical smartphone, Safari, Firefox, external links, a screen reader, and the profile photograph; all results were recorded as passed on November 28.

GitHub Actions tests the built site before deploying `main` to GitHub Pages. See the [test plan](docs/TEST_PLAN.md), [release record](docs/FINAL_RELEASE.md), and [Actions history](https://github.com/a5ura/robotics-portfolio/actions).

The demonstration player is checked with `npm run test:demo`. Build first and serve `dist/` with `SITE_ROOT=dist`; the build fetches and verifies the final video from the existing GitHub Release. See [demonstration hosting](docs/DEPLOYMENT.md#demonstration-video-hosting).

## Project structure

- `index.html`, `styles.css`, `script.js` — Content, layout, and browser interactions.
- `utils.js` — Form validation and theme utilities.
- `assets/` — Profile photograph and graphics.
- `demo/` — Demonstration player and English captions; video media is added during build.
- `tests/`, `tools/` — Tests, development server, validation, and build tools.
- `.github/workflows/pages.yml` — CI and GitHub Pages deployment.
- `docs/`, `coursework/` — Engineering documentation, verification records, and course deliverables.

## CMPS 510 project

This is my **Personal Portfolio Page (Project 7)** for CMPS 510, _Principles and Concepts of Software Engineering_, at Bay Atlantic University.

### Academic Deliverables

- **Final Project Report** — [Read online](docs/CMPS510_Portfolio_Final_Report.md) | [View PDF](https://github.com/a5ura/robotics-portfolio/blob/main/docs/CMPS510_Portfolio_Final_Report_Updated.pdf) | [Download PDF](https://raw.githubusercontent.com/a5ura/robotics-portfolio/main/docs/CMPS510_Portfolio_Final_Report_Updated.pdf)
- **Course Concepts Reflection** — [Read online](docs/CMPS510_Course_Concepts_Reflection.md) | [View PDF](https://github.com/a5ura/robotics-portfolio/blob/main/docs/CMPS510_Course_Concepts_Reflection_Final.pdf) | [Download PDF](https://raw.githubusercontent.com/a5ura/robotics-portfolio/main/docs/CMPS510_Course_Concepts_Reflection_Final.pdf)
- **Final Project Demonstration** — [Watch online](https://a5ura.github.io/robotics-portfolio/demo/) | [Download video](https://github.com/a5ura/robotics-portfolio/releases/download/v1.0.0-final/CMPS510_Final_Project_Demonstration_Submission.mp4)

### Supporting documentation

- [Short project report (PDF)](docs/CMPS510_Portfolio_Short_Report.pdf) — Five user stories, acceptance criteria, and a layout diagram.
- [Final release record](docs/FINAL_RELEASE.md).
- [Requirements](docs/REQUIREMENTS.md) and [architecture](docs/ARCHITECTURE.md).
- [November 15 checkpoint](docs/CHECKPOINT_SUMMARY.md) and [Week 10–11 update](docs/WEEK_10_11_STATUS_UPDATE.md).

## Development Approach and AI Assistance

I defined the project goals, requirements, technology stack, and professional content, and reviewed portions of the code and the deployed website. ChatGPT helped organize the requirements; OpenAI Codex Desktop generated the application code, tests, documentation, and deployment configuration under my direction.

The [development process](docs/DEVELOPMENT_PROCESS.md) explains the engineering decisions, review, and verification.

## Post-submission maintenance

- Expand case studies with additional non-confidential engineering examples.
- Repeat compatibility, accessibility, link, and dependency checks after future changes.
