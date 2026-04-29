---
name: code-simplifier-audit
description: "Identifies and refactors complex, redundant, or hard-to-maintain code using structural simplification patterns. Use when refactoring, reducing technical debt, or improving code readability."
---

# Code Simplifier Audit

## Overview

This skill provides a systematic approach to identifying and eliminating "code smells" and architectural complexity. It focuses on the "Simplify First" principle, ensuring that code is as boring and predictable as possible.

## Required Workflow

**Follow these steps to simplify your code. Do not skip steps.**

### Step 1: Identify Complexity Hotspots

Scan the target module for these signals:
- **Long Methods:** Functions over 50 lines.
- **Deep Nesting:** If statements nested more than 3 levels deep.
- **Large Classes:** Classes with too many responsibilities (God Objects).
- **Repetitive Logic:** Identical blocks of code repeated across files.

### Step 2: Categorize the Complexity

Determine the best refactoring pattern:
- **Extract Method:** Moving complex logic into smaller, named functions.
- **Inline Variable:** Removing unnecessary temporary variables.
- **Replace Conditional with Polymorphism:** Using classes/interfaces to handle different logic branches.
- **Decompose Conditional:** Splitting complex `if` statements into smaller parts.

### Step 3: Perform Structural Simplification

Apply the refactoring while maintaining the same behavior.

**Key principles:**
1. **Readable Naming:** Use verbs for functions and nouns for classes.
2. **One Job Per Function:** Each function should do exactly one thing.
3. **Pure Functions:** Prefer functions that return the same output for the same input without side effects.
4. **Early Returns:** Use `if (error) return;` to avoid deep nesting.

### Step 4: Validate and Verify

1. **Static Analysis:** Run a linter or type checker.
2. **Unit Tests:** Run existing tests to ensure no regressions.
3. **Complexity Check:** Re-evaluate the function's complexity after refactoring.

## Simplification Standards

### The "Boring Code" Manifesto
- **Boring** is better than **Clever**.
- **Explicit** is better than **Implicit**.
- **Flat** is better than **Nested**.
- **Simple** is better than **Complex**.

### Best Practices
- **KISS:** Keep It Simple, Stupid.
- **DRY:** Don't Repeat Yourself.
- **YAGNI:** You Ain't Gonna Need It (Don't build for future features).

## Examples

### Example: Refactoring Nested Ifs

**Complex Code:**
```javascript
function processOrder(order) {
  if (order.isActive) {
    if (order.items.length > 0) {
      if (order.total > 100) {
        applyDiscount(order);
      }
      completeOrder(order);
    }
  }
}
```

**Simplified Code:**
```javascript
function processOrder(order) {
  if (!order.isActive || order.items.length === 0) return;
  
  if (order.total > 100) {
    applyDiscount(order);
  }
  
  completeOrder(order);
}
```
