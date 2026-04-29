---
name: git-workflow
description: "Manages Git workflows, including creating isolated development environments (worktrees) and guiding the process of completing and integrating development branches. Use for structured Git operations."
---

# Git Workflow Management

## Overview

This skill provides a structured approach to managing Git workflows within the Gemini CLI environment. It covers the creation of isolated development worktrees for focused work and guides the process of completing and integrating development branches back into the main codebase.

## Core Capabilities

### 1. Isolated Development with Worktrees

This capability facilitates the creation and management of Git worktrees for isolated development. Worktrees allow you to work on multiple branches simultaneously without constantly switching your main working directory.

#### Process for Creating a Worktree

1.  **Determine Directory**:
    -   First, check if an existing directory is specified or suggested (e.g., from a plan).
    -   If not, prompt the user for a new directory name for the worktree.
2.  **Ensure Safety**:
    -   Verify that the chosen worktree directory is ignored by the main Git repository (e.g., listed in `.gitignore`). This prevents accidental inclusion of worktree-specific files in the main repository.
3.  **Create Worktree**:
    -   Execute the Git command to create a new worktree linked to a specified branch (e.g., `git worktree add <path> <branch>`).
4.  **Initial Setup**:
    -   Once the worktree is created, navigate into it.
    -   Run necessary project setup commands (e.g., `npm install`, `flutter pub get`) within the new worktree.
5.  **Verify Baseline**:
    -   Run the project's tests to ensure a clean, working baseline in the new worktree environment.

### 2. Finishing a Development Branch

This capability guides the process of finalizing work on a development branch and preparing it for integration or archival.

#### Process for Completing a Branch

1.  **Verify All Tests Pass**:
    -   Before any completion action, ensure that all tests within the current branch pass successfully. This is a mandatory prerequisite.
2.  **Determine Base Branch**:
    -   Identify the target base branch (e.g., `main`, `develop`) where the current changes are intended to be integrated.
3.  **Present Completion Options**:
    -   Offer the user a choice of actions to take with the completed branch:
        -   **Merge Locally**: Merge the changes into the base branch on the local machine.
        -   **Push and Create Pull Request**: Push the changes to the remote repository and initiate a Pull Request for review.
        -   **Keep Branch As-Is**: Retain the branch for further development or later integration.
        -   **Discard Work**: Delete the branch and discard all changes (use with caution).
4.  **Execute Chosen Action**:
    -   Based on the user's selection, execute the corresponding Git commands.
    -   For merging, perform the merge and resolve any conflicts.
    -   For Pull Requests, push the branch and provide the command/link to create the PR.
5.  **Worktree Cleanup (if applicable)**:
    -   If the work was done in a temporary worktree and the branch is now integrated or discarded, offer to remove the worktree to clean up the local environment.

## Key Principles

-   **Isolation**: Maintain clean, separated development environments.
-   **Verification**: Always ensure code quality and functionality through testing before completion.
-   **Clarity**: Provide clear options and guidance for Git operations.
-   **Reversibility**: Advise caution for destructive actions like discarding work.
-   **Integration**: Facilitate smooth integration of changes into the main codebase.
