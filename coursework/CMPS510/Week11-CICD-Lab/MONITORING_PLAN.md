# Monitoring and feedback plan

These proposed maintenance checks support the static GitHub Pages site. No automated monitoring service is configured.

| Signal            | Check                                                                                                | Response                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| CI/CD health      | Review test/deployment status for each push                                                          | Diagnose failed steps, retain logs, and block release |
| Availability      | Check the [live site](https://a5ura.github.io/robotics-portfolio/) for HTTP 200 and expected content | Review Actions and Pages status                       |
| Runtime errors    | Collect uncaught JavaScript errors during Playwright smoke tests                                     | Fix regressions and rerun checks                      |
| Interactions      | Test navigation, form validation/confirmation, and theme persistence                                 | Investigate failing behavior                          |
| Responsive layout | Check 320, 375, 390, and 768px widths                                                                | Fix overflow and layout regressions                   |
| Accessibility     | Repeat keyboard, reduced-motion, and axe checks in both themes                                       | Review findings with manual testing                   |
| Feedback          | Review issues and test a physical phone and another browser                                          | Prioritize defects and track fixes                    |

Infrastructure: Ubuntu 24.04 Actions runner, Node.js 24, npm access, Playwright Chromium, and static `dist/` output. The application has no backend, database, or message-delivery service.
