---
name: code-review-request
description: "Guides the process of requesting a code review, ensuring all necessary steps are taken before submitting changes for peer evaluation. Use after completing a task or feature and before merging to main."
---

# Requesting Code Review

## Overview

This skill outlines the mandatory process for requesting a code review for any completed work. Code reviews are a critical step in maintaining code quality, sharing knowledge, and preventing bugs. This skill ensures that all prerequisites are met and the review request is well-prepared and actionable.

## The Process

Code reviews are mandatory under the following conditions:
- After completing a task or significant sub-task.
- After completing a major feature.
- Before merging any changes into the main branch.

The steps for requesting a code review are as follows:

1.  **Verify Completion and Quality**:
    -   Ensure all planned tasks for the feature/fix are fully implemented.
    -   Run all relevant tests (unit, integration, end-to-end) and confirm they pass.
    -   Perform self-review of the code to identify obvious issues, adhere to coding standards, and improve readability.
    -   (Optional but Recommended): Use static analysis tools or linters if configured for the project.

2.  **Identify Reviewer(s)**:
    -   Determine the appropriate individuals or teams responsible for reviewing the changes. This could be based on code ownership, expertise, or team rotation policies.

3.  **Prepare the Pull Request (PR)**:
    -   Ensure the branch is up-to-date with the target base branch (e.g., `main`).
    -   Craft a clear and concise PR title that summarizes the changes.
    -   Write a detailed PR description that includes:
        -   **What**: A summary of the changes made and the problem solved.
        -   **Why**: The rationale behind the changes and any design decisions.
        -   **How**: A brief explanation of the technical approach taken.
        -   **Testing**: How the changes were tested (automated tests, manual steps).
        -   **Screenshots/Gifs**: For UI changes, include visual aids demonstrating the functionality.
        -   **Link to Design/Plan**: Reference any associated design documents or implementation plans (e.g., `docs/plans/YYYY-MM-DD-<topic>-design.md`).

4.  **Request Review**:
    -   Use the appropriate platform (e.g., GitHub, GitLab) to formally request a review from the identified reviewer(s).
    -   Dispatch the `code-reviewer` subagent (if available) with a detailed template of your changes. (Note: Gemini CLI does not currently have a direct "subagent" concept for external tools. This step will be adapted to utilize Gemini CLI's own review capabilities or direct comments).

5.  **Act on Feedback**:
    -   Actively monitor for review comments and feedback.
    -   Address all critical and important feedback by making necessary code changes.
    -   For minor suggestions or stylistic preferences, use judgment to implement or provide a concise, technical explanation for not implementing.
    -   Re-request review if significant changes are made.

## Key Principles

-   **Timeliness**: Request reviews promptly after completing work.
-   **Clarity**: Ensure the review request provides all necessary context for the reviewer.
-   **Constructive Engagement**: Be open to feedback and engage constructively with reviewers.
-   **Completeness**: Do not submit incomplete or untested work for review.
-   **Verification**: Always verify fixes and new implementations before requesting review.
