---
name: session-file-logger
description: Scans the current session and git changed files to generate a structured list of created and modified files with brief descriptions of the changes. Use this skill when the user requests a summary of files changed in the current session.
---

# Session File Logger

## Overview
This skill enables Gemini CLI to generate a detailed summary of all file-level changes made during the current interactive session. It cross-references git status with session history to provide context for each modification.

## Workflow

### 1. Identify Changed Files
Run the following command to get a list of all files modified or created in the current worktree:
```bash
git status --short
```
Alternatively, for a clean list of paths:
```bash
git diff --name-only
git ls-files --others --exclude-standard
```

### 2. Analyze Session Context
Review the conversation history and tool execution logs to identify:
- Which files were created vs. modified.
- The specific technical rationale for each change (e.g., "Added bankMargin field," "Fixed ambiguous import").

### 3. Generate the Summary
Format the output as a Markdown table. Ensure descriptions are concise but technically accurate.

#### Example Output:
| File Path | Description |
| :--- | :--- |
| `lib/models/user.dart` | Added `isPremium` field and updated JSON serialization. |
| `lib/views/home_screen.dart` | Integrated the new premium badge component. |

## Guidelines
- **Precision**: Descriptions should reflect the *exact* logical changes made, not just "Modified file."
- **Scope**: Only include files changed in the *current* session unless otherwise specified by the user.
- **Clarity**: Group files by feature or type if the list exceeds 10 items.
