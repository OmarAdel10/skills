---
name: code-review-receive
description: "Guides the process of receiving and responding to code review feedback, ensuring constructive engagement and proper resolution of comments. Use when reviewing feedback on a submitted pull request."
---

# Receiving Code Review Feedback

## Overview

This skill provides a structured approach for processing and responding to code review feedback. The goal is to ensure that all feedback is technically evaluated, understood, and addressed appropriately, leading to higher quality code and a more collaborative development process.

## The Process

When receiving code review comments, follow these steps:

1.  **Read and Understand**:
    -   Carefully read each comment to fully understand the feedback.
    -   Do not make assumptions; if a comment is unclear, ask clarifying questions.

2.  **Verify Against Codebase**:
    -   Locate the specific code mentioned in the comment within the codebase.
    -   Cross-reference the feedback with the current implementation to ensure accuracy and context.

3.  **Evaluate Technical Soundness**:
    -   Technically evaluate the proposed changes or concerns raised in the comment.
    -   Consider the impact on functionality, performance, maintainability, and adherence to project standards.

4.  **Respond Thoughtfully**:
    -   For each comment, provide a concise and technical response.
    -   **If agreeing**: Acknowledge the feedback and state how you plan to address it (e.g., "Good point, I will update this to use a more idiomatic approach.").
    -   **If disagreeing or needing clarification**: Provide reasoned pushback or ask specific questions to understand the reviewer's perspective better. Avoid emotional or defensive responses. (e.g., "I considered that, but opted for this approach due to X reason. Could you elaborate on the potential downsides you foresee?").
    -   **Never performative agreement**: Do not agree to a change you do not understand or intend to implement without technical justification.

5.  **Implement and Test**:
    -   For each agreed-upon change, implement it in the codebase.
    -   Create or update tests to cover the modified functionality.
    -   Verify that the changes resolve the feedback without introducing new issues.

6.  **Iterate**:
    -   If new comments arise or previous comments require further discussion, repeat the process from step 1.
    -   Once all comments are resolved and verified, mark the review as complete or request re-review as per project guidelines.

## Key Principles

-   **Technical Engagement**: Focus on the technical merits of the feedback.
-   **Clarity and Conciseness**: Keep responses clear, direct, and to the point.
-   **No Silent Changes**: Every change should be traceable to a comment or a logical extension thereof.
-   **Continuous Learning**: Use feedback as an opportunity to learn and improve coding practices.
-   **Respectful Dialogue**: Maintain a professional and collaborative tone throughout the review process.
