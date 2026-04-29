---
name: pr-intelligence
description: "Generates high-quality Pull Request titles, descriptions, and labels by analyzing git diffs. Use when preparing code for merge, creating PRs, or summarizing changes for reviewers."
---

# PR Intelligence

## Overview

This skill automates the generation of professional, structured Pull Request metadata. It analyzes the specific lines changed, added, or deleted to provide a concise summary that helps reviewers understand the *why* and *how* of your changes.

## Required Workflow

**Follow these steps to generate PR intelligence. Do not skip steps.**

### Step 1: Analyze the Diff

Run `git diff` against the target branch (usually `main` or `develop`) to capture the full context of the changes.

```bash
git diff main...HEAD
```

**Note:** If the diff is too large, focus on staged changes or specific directories:
```bash
git diff --cached
```

### Step 2: Categorize the Change

Determine the primary intent of the changes:
- **feat:** A new feature
- **fix:** A bug fix
- **refactor:** Code change that neither fixes a bug nor adds a feature
- **docs:** Documentation only changes
- **style:** Changes that do not affect the meaning of the code (white-space, formatting, etc.)
- **test:** Adding missing tests or correcting existing tests
- **chore:** Changes to the build process or auxiliary tools and libraries

### Step 3: Generate Metadata

Using the diff and category, generate the following components:

#### 1. Title (Conventional Commits)
Format: `<type>(<scope>): <short summary>`
Example: `feat(auth): add MFA support via TOTP`

#### 2. Summary (High-Level)
A 1-2 sentence overview of the change and its impact.

#### 3. Detailed Changes (Bullet Points)
List specific technical changes, organized logically.
- Refactored `AuthService` to support multiple providers.
- Added `totp` field to the `User` model.
- Implemented `/auth/mfa/verify` endpoint.

#### 4. Testing & Verification
Briefly state how the changes were verified.
- Unit tests added for `MfaService`.
- Manually verified flow with Google Authenticator.

#### 5. Suggested Labels
Recommend 2-3 GitHub/GitLab labels (e.g., `priority:high`, `needs:review`, `security`).

## Implementation Rules

### Quality Standards
- **Clarity:** Avoid vague terms like "updated files" or "fixed stuff."
- **Context:** Explain *why* a change was made if it's not obvious from the code.
- **Brevity:** Keep bullet points under 15 words where possible.
- **Neutrality:** Use professional, technical language.

### Handling Large Diffs
If a PR contains more than 20 files or 500+ lines of code:
- Identify "High Signal" files (e.g., business logic, database schemas).
- Summarize low-signal files (e.g., auto-generated lockfiles, reformatting) in a single line.
- Suggest breaking the PR into smaller chunks if it spans unrelated features.

## Examples

### Example: Bug Fix in API

**Diff excerpt:**
```diff
- if (user.balance < amount)
+ if (user.balance <= amount)
```

**Generated Intelligence:**
- **Title:** `fix(billing): prevent overdraft by including equal balance in check`
- **Summary:** Corrects a boundary condition in the balance verification logic to prevent users from withdrawing their exact balance, which previously triggered a failure.
- **Changes:**
  - Updated `BalanceService` to use inclusive comparison (`<=`) in `canWithdraw`.
- **Labels:** `bug`, `billing`, `priority:high`
