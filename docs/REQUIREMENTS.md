# Requirements

**Project:** Personal Portfolio Page (Project 7), CMPS 510, Bay Atlantic University.

**Baseline:** November 10, 2026. Final verification: November 28, 2026.

## Objective and stakeholders

Present Gowtham Kanneganti's robotics engineering background to recruiters and collaborators while meeting the CMPS 510 assignment requirements. Gowtham maintains the site; visitors browse without accounts. The course instructor is Dr. Tsige Tessema.

## Scope

A responsive static page with a profile photograph, education, three work/experience cards, technical skills, professional links, demonstration contact form, and saved theme preference. The application has no backend, database, authentication, message delivery, message storage, or telemetry. The HTTP server is for local development only.

## Requirements and acceptance criteria

| ID     | Acceptance criterion                                                                                                  | Verification                                                     |
| ------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| FR-01  | Hero and About present the professional profile, education, and photograph.                                           | Browser content checks; manual review                            |
| FR-02  | Three cards distinguish the MaintainAI software project from two engineering-experience summaries.                    | Browser card count; content review                               |
| FR-03  | Navigation reaches About, Work, Skills, and Contact; professional links appear in the footer.                         | Navigation and link checks                                       |
| FR-04  | The form requires trimmed name, email, and message values, rejects malformed email, and enforces length limits.       | Unit boundary/error cases; browser validation                    |
| FR-05  | Valid submission resets the fields and shows thanks with a clear no-delivery notice; no message is sent or stored.    | Browser form check; source review                                |
| FR-06  | The theme toggle updates appearance and its accessible label; localStorage retains the preference.                    | Theme unit tests; browser persistence and blocked-storage checks |
| NFR-01 | Layout has no horizontal overflow at 320, 375, 390, and 768px.                                                        | Responsive browser checks                                        |
| NFR-02 | Use semantic landmarks, form labels, visible focus, a skip link, live feedback, and reduced-motion support.           | HTML validation; keyboard and axe checks; manual testing         |
| NFR-03 | Separate HTML, CSS, and JavaScript; use relative assets and no application runtime dependencies.                      | Static validation; build; Pages verification                     |
| NFR-04 | Tests gate deployment, and the source repository and hosted site are publicly accessible.                             | Actions and public-site checks                                   |
| NFR-05 | Include a README screenshot and a 1–2 page short report with five stories, acceptance criteria, and a layout diagram. | Documentation and report review                                  |

## Academic milestones

- Project selected: November 6, 2026.
- Checkpoint: November 15, 2026.
- Final deadline: November 28, 2026, 11:59 PM Eastern.
- Profile photograph integrated and verified: November 28, 2026.

The [final release](FINAL_RELEASE.md) records completed verification. The README includes the required AI-assistance disclosure.
