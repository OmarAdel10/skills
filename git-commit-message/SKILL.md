---
name: git-commit-message
description: Generates a detailed, emoji-coded commit message with code review safety checks for staged changes. Use when you have staged changes and need to write a commit message.
---

# Git Commit Message Generator

Generates a detailed, emoji-coded commit message based on staged git changes.

## Workflow

1.  **Retrieve Context**: Run the `get_git_context.cjs` script to get the current branch and staged diff.
    ```bash
    node scripts/get_git_context.cjs
    ```
2.  **Analyze the Diff**:
    - Look for the "why" behind the change, not just the "what".
    - **SAFETY CHECK**: If you see `console.log`, `TODO`, `FIXME`, or potential secrets/passwords, mention this in a "⚠️ WARNINGS" section at the very bottom.
3.  **Formatting Rules**:
    - Use the Conventional Commits format: `<emoji> <type>(<scope>): <summary>`
    - **Subject Line**: Max 50 chars, imperative mood (e.g., "add" not "added").
    - **Body**: Bullet points explaining detailed changes.
    - **Emoji Legend**:
      - 🐣 `feat` : New features
      - 🐞 `fix` : Bug fixes
      - 📄 `docs` : Documentation only
      - 🎨 `style` : Formatting, white-space, missing semi-colons
      - ✏️ `refactor` : Code change that neither fixes a bug nor adds a feature
      - ⚡ `perf` : Performance improvements
      - 🏗️ `chore` : Build process or auxiliary tool changes
4.  **Output**: Generate ONLY the commit message block (and the warning section if applicable).
    - Don't use `"` anywhere in the message; use `'` instead.

## Constraints
- DO NOT CHANGE ANY CODE OR MODIFY ANY SINGLE LINE OF CODE.
- Do not add conversational text.
