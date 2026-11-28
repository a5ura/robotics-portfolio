# Development process and individual contributions

**Student:** Gowtham Kanneganti

**Course:** CMPS 510 — Principles and Concepts of Software Engineering, Bay Atlantic University

**Project:** Personal Portfolio Page (Project 7)

**Initial review:** November 10, 2026. Final verification: November 28, 2026.

## 1. Purpose and responsibilities

I selected Project 7 on November 6, 2026, to meet the course requirements while creating a professional robotics engineering portfolio. I defined the audience, professional content, feature set, technology choices, and acceptance criteria. I reviewed portions of the implementation and tested the published website.

The [README disclosure](../README.md#development-approach-and-ai-assistance) describes the implementation tools and AI assistance.

## 2. Requirements and design decisions

| Decision                           | Rationale and implementation                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Recruiter and engineering audience | Present my robotics background, education, skills, and selected work with direct contact links.              |
| Three work cards                   | Separate MaintainAI, a public software project, from server-disassembly and vision/inspection experience.    |
| Plain HTML, CSS, and JavaScript    | Keep the codebase small and compatible with static GitHub Pages hosting.                                     |
| Responsive design and themes       | Support mobile reading and retain the visitor's light/dark preference in localStorage.                       |
| Demonstration form                 | Validate name, email, and message and show confirmation without a backend or message delivery.               |
| Testable structure                 | Separate pure validation/theme functions from browser event handlers.                                        |
| Automated release checks           | Run unit, static, build, and browser checks before deployment.                                               |
| Engineering documentation          | Record requirements, user stories, acceptance criteria, architecture, a wireframe, and verification results. |

The professor's rubric set the acceptance baseline. The [requirements](REQUIREMENTS.md) map features to verification; the [short report](CMPS510_Portfolio_Short_Report.pdf) contains five user stories and the [wireframe](layout-wireframe.png).

## 3. Implementation and code review

| File                                                    | Responsibility                                       | Review focus                                              |
| ------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| [`index.html`](../index.html)                           | Page content, navigation, and form structure         | Section IDs, links, labels, accessibility attributes      |
| [`styles.css`](../styles.css)                           | Layout, responsive rules, themes, and visual states  | CSS variables, breakpoints, focus, reduced motion         |
| [`utils.js`](../utils.js)                               | Pure validation and theme functions                  | Inputs, outputs, boundaries, and error cases              |
| [`script.js`](../script.js)                             | Browser events, theme persistence, and form feedback | Utility calls, DOM updates, and unavailable storage       |
| [`tests/utils.test.mjs`](../tests/utils.test.mjs)       | Unit tests                                           | Valid, invalid, and boundary inputs                       |
| [`tools/browser-tests.mjs`](../tools/browser-tests.mjs) | Playwright integration and axe checks                | User interactions, responsive behavior, and accessibility |

I reviewed selected source files rather than conducting a line-by-line audit. Separating validation from event handlers makes the utilities easy to test without a browser. The [architecture notes](ARCHITECTURE.md) explain this structure.

## 4. Testing and review

### Unit coverage — 22 cases

| Cases   | Coverage                                                                                                                                  | Expected result                                     |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| U01–U03 | Ordinary email, plus-addressed subdomain, surrounding whitespace                                                                          | Accepted                                            |
| U04–U13 | Empty, missing username/domain or `@`, double `@`, internal whitespace, localhost-only domain, repeated dot, invalid domain start, `null` | Rejected                                            |
| U14–U15 | Missing fields and whitespace-only values                                                                                                 | Required-field errors                               |
| U16–U17 | Valid form and malformed email                                                                                                            | No errors for valid input; email feedback otherwise |
| U18–U19 | Excessive lengths and non-string values                                                                                                   | Validation errors without a crash                   |
| U20     | Stored preference conflicts with system theme                                                                                             | Stored preference wins                              |
| U21     | Missing or invalid stored theme                                                                                                           | System preference applies                           |
| U22     | Toggle light to dark and dark to light                                                                                                    | Correct theme returned                              |

Email validation is designed for this contact form rather than complete RFC mailbox parsing.

### Browser coverage — 13 checks

| Case    | Check                                     | Expected result                                        |
| ------- | ----------------------------------------- | ------------------------------------------------------ |
| I01     | Page, sections, three cards, and portrait | Successful load and required content                   |
| I02     | Main navigation                           | Correct section anchors                                |
| I03     | Empty form                                | Errors, invalid attributes, and focus on name          |
| I04     | Invalid email                             | Email feedback                                         |
| I05     | Valid form                                | Confirmation, reset fields, no message request/storage |
| I06     | Toggle theme and reload                   | Saved theme retained                                   |
| I07–I08 | Axe scans in dark and light themes        | No violations under configured rules                   |
| I09     | 320, 375, 390, and 768px widths           | No horizontal overflow                                 |
| I10     | Keyboard skip link                        | Main-content navigation                                |
| I11     | Reduced-motion preference                 | Smooth scrolling disabled                              |
| I12     | Blocked localStorage                      | Theme and form remain usable                           |
| I13     | JavaScript error monitoring               | No uncaught errors                                     |

The November 10 and November 28 records each report **22 unit passes, 13 local browser passes, and 13 deployed browser passes**, with zero failures in those final runs. See the [test plan](TEST_PLAN.md) and [dated evidence](verification/).

### Manual review

I tested the live [portfolio](https://a5ura.github.io/robotics-portfolio/), reviewed portions of the code and README, and checked repository synchronization. My final manual results covered a physical smartphone, Safari, Firefox, external links, a screen reader, and the profile photograph. All six passed, as recorded on November 28 in the [manual testing table](TEST_PLAN.md#manual-testing).

## 5. Version control and deployment

The [workflow](../.github/workflows/pages.yml) installs dependencies, runs unit/static/build/browser checks, and publishes successful main-branch builds to GitHub Pages. Pull requests run checks without deployment.

The first hosted browser installation failed because the runner image was incompatible with Playwright. Pinning Ubuntu 24.04 resolved the issue. The [Actions history](https://github.com/a5ura/robotics-portfolio/actions), [commit history](https://github.com/a5ura/robotics-portfolio/commits/main/), [checkpoint](CHECKPOINT_SUMMARY.md), and [deployment notes](DEPLOYMENT.md) document the progression.

## 6. Reflection and maintenance

The project demonstrates the value of clear requirements, a focused scope, separation of concerns, repeatable testing, and verification of the deployed site. I directed the project decisions and content, reviewed selected code, and evaluated the public interface. Automated checks supported that review and made release criteria repeatable.

Future maintenance includes richer non-confidential case studies and renewed compatibility, accessibility, link, and dependency checks after changes.

### Related learning resources

Further reading on the frontend concepts used in this project:

- [Responsive CSS Grid Layout — Kevin Powell](https://www.youtube.com/watch?v=sKFW3wek21Q)
- [JavaScript Form Validation — Web Dev Simplified](https://www.youtube.com/watch?v=In0nB0ABaUk)
- [Dark/Light Theme Toggle with localStorage — codeSTACKr](https://www.youtube.com/watch?v=_raOFZAYXD4)

## 7. Development tools

HTML, CSS, JavaScript, Node.js, Playwright, Git, GitHub Actions, and GitHub Pages support implementation and verification. The [README](../README.md#development-approach-and-ai-assistance) contains the project’s AI-assistance disclosure.
