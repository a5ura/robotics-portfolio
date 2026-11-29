[View original PDF](https://github.com/a5ura/robotics-portfolio/blob/main/docs/CMPS510_Course_Concepts_Reflection_Final.pdf) | [Download original PDF](https://raw.githubusercontent.com/a5ura/robotics-portfolio/main/docs/CMPS510_Course_Concepts_Reflection_Final.pdf)

# Application of CMPS 510 Course Concepts in My Final Project

Gowtham Kanneganti | Bay Atlantic University

CMPS 510 – Principles and Concepts of Software Engineering

Dr. Tsige Tessema | November 28, 2026

Supplementary reflection draft for student review

The purpose of this document is to connect the topics covered in the first 13 weeks of the course with the Robotics Engineering Portfolio Website. The project is small, but it provides a practical example of how requirements, design, testing, deployment and maintenance fit together. The idea was not to use every technique just because it was covered in class, but to use the ones that made sense for this application.

## Week 1 – Introduction to Software Engineering

One of the main points from this week was that software engineering is more than writing code. The portfolio has a specification, a design, an implementation, a validation process and a plan for future changes. The intended visitors include recruiters and other engineers. The project also has an academic deadline and a limited scope. Professional ethics are reflected in the distinction between public projects and work experience, and in making it clear that the contact form does not actually send a message.

## Week 2 – Software Processes and Life-Cycle Models

The development approach was closer to incremental and adaptive development than a strict waterfall process. A working version was available at the November checkpoint, and later changes included replacing the photograph and updating the documentation. This allowed the existing application to be tested again after each change. A spiral process or a large formal development process would have been unnecessary for a website of this size.

## Week 3 – Requirements Engineering

The project separates functional requirements, such as displaying three work cards and validating the contact form, from nonfunctional requirements, such as responsive layout and accessibility. The final report contains five user stories with acceptance criteria. For example, a valid form submission must show a thank-you message without sending or storing the message. Requirements and the test plan provide a basis for traceability. Formal stakeholder interviews and a complete traceability matrix are not established by the available evidence.

## Week 4 – Software Modeling and Analysis

The layout wireframe and final report diagram show the main sections of the website and how the information is organized. These models make it easier to compare the intended structure with the actual application. The layout sketch is particularly relevant to the portfolio assignment. A complete set of UML context, use-case, activity, class and sequence diagrams was not necessary for the current scope. The available commit history does not establish whether the initial sketch preceded implementation.

## Week 5 – Software Architecture and Design Principles

The architecture is a static browser-based application. HTML handles the content, CSS handles the presentation, and JavaScript handles interactions. There is no production backend or database. This is a deliberate trade-off: the website is easy to host and maintain, but it cannot deliver contact messages by itself. Separating the responsibilities also helps keep changes local. Responsive viewport checks provide evidence for one of the important quality attributes.

## Week 6 – Detailed Design and Design Patterns

The separation between script.js and utils.js is a practical example of giving components a clear responsibility. The utility functions handle validation and theme logic, while the interaction code connects those functions to the page. This makes the logic easier to test independently. Browser event listeners also reflect the idea of responding to events. The project does not claim a formal Observer or Strategy implementation, all five SOLID principles, or an API contract, since there is no backend API.

## Week 7 – Implementation and Configuration Management

GitHub is used to maintain the source code and its history. The repository includes a README, dependency configuration, a lock file, validation tools and a repeatable build process. The photograph update and final report link are examples of separate commits with meaningful descriptions. Automated checks help protect the release. Some changes were committed directly to main, so a complete branch, pull request and independent peer-review workflow is not claimed.

## Week 8 – Software Testing and Quality Assurance

Verification checks whether the software was built correctly, while validation checks whether it meets the intended needs. The project uses unit tests for validation and theme logic, and browser tests for navigation, form behavior, theme persistence and accessibility. Empty values, invalid email addresses and length limits are examples of negative and boundary testing. The November 10 baseline recorded 22 passing unit tests and 13 browser checks; the November 28 pipeline also succeeded. Manual smartphone, Safari, Firefox, link and screen-reader checks were subsequently reported as passing by the student.

## Week 9 Midterm

This week was midterm.

## Week 10 – Agile Project Management

The maintenance plan prioritizes the photograph and release verification ahead of optional case-study expansion and CSS refactoring. This is an example of prioritizing work according to value, urgency and risk. The checkpoint and final release also provide clear milestones. Since this is an individual project, formal Scrum roles, planning poker, velocity, burndown charts and Kanban work-in-progress limits were not used as documented project practices.

## Week 11 – DevOps and Continuous Delivery

GitHub Actions automatically installs dependencies, runs unit tests and validation, builds the site, runs browser checks and deploys successful main-branch builds to GitHub Pages. An earlier pipeline failure involving the Ubuntu runner and Playwright was resolved by pinning the runner to Ubuntu 24.04. This is a concrete example of using pipeline feedback to improve repeatability. Advanced release strategies and formal DORA metric tracking were not needed for this release.

## Week 12 – Secure and Dependable Software Engineering

The application avoids collecting or storing contact messages, and only the theme preference is kept in localStorage. Input validation helps prevent invalid form submissions, but it is not a substitute for server-side security in an application that actually processes data. The absence of accounts, payments and a database reduces the attack surface. Automated checks and public deployment verification support dependability, but formal STRIDE analysis, availability measurements and resilience testing have not been demonstrated.

## Week 13 – Software Maintenance and Evolution

The Week 13 maintenance assignment identifies corrective, adaptive, perfective and preventive maintenance needs. It also discusses potential technical debt in the stylesheet and single-page structure, analyzes the impact of adding case studies, and proposes a phased roadmap. The photograph replacement and release checks address immediate priorities. CSS refactoring and case-study expansion remain future work. Defect-resolution time, code churn and test pass rate are proposed metrics; historical values are not invented.

## Overall reflection

The main connection across these weeks is that a working website is only one part of the project. Requirements help define what to build, design helps decide how to build it, testing checks the result, and configuration management and deployment make changes repeatable. Maintenance planning helps decide what should be improved now and what can wait. The portfolio is a practical example of these ideas at a scale appropriate for the assignment.

ChatGPT and OpenAI Codex were used as AI assistants for this project.

## Project evidence

[Live portfolio website](https://a5ura.github.io/robotics-portfolio/)

[GitHub repository and README](https://github.com/a5ura/robotics-portfolio)

[Requirements](REQUIREMENTS.md) | [Architecture](ARCHITECTURE.md) | [Test plan](TEST_PLAN.md)

[Final project report](CMPS510_Portfolio_Final_Report.md) | [November 28 CI/CD evidence](https://github.com/a5ura/robotics-portfolio/actions/runs/46189718415)

## Sources

Tessema, T. (2026). Principles and concepts of software engineering: Weeks 1–13 [PowerPoint slides]. Bay Atlantic University.

Bay Atlantic University. (2026). CMPS 510 course syllabus, Fall 2026.

Kanneganti, G. (2026). Maintenance, technical debt, and evolution plan [Week 13 assignment]. Bay Atlantic University.

Kanneganti, G. (2026). Personal portfolio page: Final project report. Bay Atlantic University.

_CMPS 510 | Supplementary reflection draft_
