---
name: firebase-security-audit
description: "Scans and hardens Firebase Security Rules (Firestore and Storage) for data leaks, insecure access, and logic flaws. Use when checking rules, preparing for deployment, or auditing security."
---

# Firebase Security Audit

## Overview

This skill provides a structured methodology for auditing and improving Firebase Security Rules. It focuses on the principle of least privilege, preventing unauthorized data access, and ensuring all read/write operations are securely authenticated and authorized.

## Required Workflow

**Follow these steps to audit your security rules. Do not skip steps.**

### Step 1: Extract Rules

Fetch the current security rules for the project using the `firebase` tool.

```bash
firebase_get_security_rules(type="firestore")
firebase_get_security_rules(type="storage")
```

### Step 2: Identify "Allow All" Vulnerabilities

Scan the rules for the following high-risk patterns:
- `allow read, write: if true;` (Publicly open)
- `allow write: if request.auth != null;` (Open to any authenticated user)
- `allow read: if request.time < timestamp.date(2025, 1, 1);` (Expired temporary rules)

### Step 3: Validate Resource Access

For each collection or bucket path:
1. **Read:** Is it truly public? (e.g., product catalog)
2. **Write:** Is it restricted to the resource owner?
3. **Delete:** Is it highly restricted or disabled?

### Step 4: Harden and Refactor

Provide a hardened version of the rules with these improvements:
- **Owner Checks:** `allow write: if request.auth.uid == userId;`
- **Field Validation:** Ensure incoming data matches the expected schema.
- **Helper Functions:** Use functions for complex logic to improve readability.

```javascript
function isSignedIn() { return request.auth != null; }
function isOwner(userId) { return request.auth.uid == userId; }
```

### Step 5: Test and Verify

Suggest 2-3 specific test cases to verify the new rules.
- **Success:** Authenticated user can read their own profile.
- **Failure:** Authenticated user cannot delete another user's profile.
- **Failure:** Unauthenticated user cannot read private data.

## Security Standards

### The "Never" List
- **Never** use `allow write: if true;`
- **Never** use recursive wildcards (`{allPaths=**}`) without strict top-level checks.
- **Never** ignore `request.resource.data` validation for critical fields like `isAdmin`.

### Best Practices
- **Granularity:** Prefer `allow create, update` over `allow write`.
- **Validation:** Always validate the structure and content of new data (`request.resource.data`).
- **Audit Logs:** Consider how rules affect your ability to track changes.

## Examples

### Example: Hardening a User Profile

**Insecure Rules:**
```javascript
match /users/{userId} {
  allow read, write: if request.auth != null;
}
```

**Hardened Rules:**
```javascript
match /users/{userId} {
  allow read: if isSignedIn();
  allow write: if isOwner(userId) && !request.resource.data.diff(resource.data).affectedKeys().hasAny(['isAdmin', 'role']);
}
```
