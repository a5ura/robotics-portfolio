# Architecture and design

## Static application

```text
GitHub Pages → index.html → styles.css + assets/
                          → script.js → utils.js
                                           ↑
                                  Node unit tests
Browser → localStorage (theme only)
Browser → professional links / mail application
Demo form → validation → local feedback
```

HTML defines content and semantic structure. CSS controls responsive layouts, themes, and reduced motion. `utils.js` contains pure validation/theme functions; `script.js` connects them to browser events and feedback. This separation keeps validation independently testable and gives each module a focused responsibility.

`tools/serve.mjs` serves local development traffic on loopback. `tools/build.mjs` copies an explicit file list into `dist/`, excluding development tools and documentation. Relative asset URLs support the `/robotics-portfolio/` Pages path. Google Fonts has local sans-serif fallbacks; no external JavaScript is required.

## Page layout

Header → hero → engineering focus strip → About, photograph, and education → three work cards → four skill categories → Contact → Development Resources → footer.

Mobile layouts stack the same sections and retain visible navigation. The [original wireframe](layout-wireframe.png) and [short report](CMPS510_Portfolio_Short_Report.pdf) document the initial layout.

## Portfolio content

The professional profile covers Gowtham Kanneganti's education, skills, and engineering experience. The MaintainAI description was checked against its repository README on November 10, 2026: equipment tracking, maintenance history, semantic retrieval, fault analysis, and guided troubleshooting. The server-disassembly and vision/inspection cards describe engineering experience. Robot, workcell, and interface graphics are conceptual illustrations.

## Deployment

GitHub Actions runs unit tests, static validation, build, and browser checks before publishing `dist/`. Pull requests run verification without deployment. The local `tools/github.mjs` helper uses Git Credential Manager for repository and Pages operations, keeping credentials in memory. See [deployment instructions](DEPLOYMENT.md).
