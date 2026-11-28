# CMPS 510 — Week 11 CI/CD Workflow Lab

**Student:** Gowtham Kanneganti, Bay Atlantic University

**Course:** CMPS 510 — Principles and Concepts of Software Engineering

**Project:** Personal Portfolio Page (Project 7) / Robotics Engineering Portfolio

**Evidence date:** November 10, 2026

This lab examines the portfolio's CI/CD pipeline, a hosted runner failure and recovery, and an isolated broken-test exercise.

## Submission documents

- [Lab report](LAB_REPORT.md) — CI/CD stages, results, and reflection.
- [Submission evidence](SUBMISSION_EVIDENCE.txt) — Summary for the course submission.
- [Monitoring plan](MONITORING_PLAN.md) — Proposed maintenance checks and infrastructure assumptions.
- [Execution evidence](EXECUTION_EVIDENCE.md) — Workflow runs and the local failure/repair results.

## Project artifacts

- [Workflow](../../../.github/workflows/pages.yml).
- [Unit tests](../../../tests/utils.test.mjs).
- [Test plan](../../../docs/TEST_PLAN.md).
- [Deployment notes](../../../docs/DEPLOYMENT.md).
- [Actions history](https://github.com/a5ura/robotics-portfolio/actions).

The local exercise produced **22 passes → 21 passes/1 failure → 22 passes**. The hosted failure was a Playwright/Ubuntu compatibility issue. The intentional assertion change remained in the isolated copy.
