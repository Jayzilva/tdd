# TDD Bug Report — Hearts Component Library

**Project:** Hearts Component Library
**Date:** 2026-02-24
**Methodology:** Test-Driven Development (RED → GREEN)
**Test Framework:** Jest + React Testing Library

---

## Overview

This report documents 3 bugs discovered through manual testing of the running application. Following the TDD approach, failing tests were written first to **expose each bug (RED)**, then the source code was fixed and tests were re-run to **verify the fix (GREEN)**.

| Bug | Component | Severity | Status |
|-----|-----------|----------|--------|
| #1  | Button    | High     | Fixed  |
| #2  | Input     | Medium   | Fixed  |
| #3  | Toggle    | High     | Fixed  |

---

## Bug #1: Disabled Button Is Still Clickable

### Description

The "Disabled" button visually appears disabled (greyed out, cursor changes on hover), but clicking it still fires the `onClick` handler. In the running app, clicking the disabled button triggers an alert saying `"Should not fire!"`.

### Root Cause

**File:** `src/components/Button/Button.tsx` (Line 21–23)

The `<button>` element only receives a CSS class `btn-disabled` for visual styling but never receives the native HTML `disabled` attribute. Without the native attribute, the browser does not prevent click events.

**Buggy Code:**
```tsx
<button
  className={`btn btn-${variant} ${disabled ? "btn-disabled" : ""} ${className}`.trim()}
  onClick={onClick}
>
```

### Test Cases Written (RED)

| # | Test | Expected | Actual (Bug) |
|---|------|----------|-------------|
| 1 | `should have the HTML disabled attribute when disabled prop is true` | `expect(button).toBeDisabled()` passes | Element is not disabled — only has CSS class |
| 2 | `should NOT fire onClick when the button is disabled` | `expect(handleClick).not.toHaveBeenCalled()` | `onClick` was called 1 time |

### RED Phase — Test Failure

![Button Bug - RED Phase](../bug-img/disable-button.png)

### Fix Applied

**File:** `src/components/Button/Button.tsx` (Line 24)

Added the native `disabled` attribute to the `<button>` element:

```tsx
<button
  className={`btn btn-${variant} ${disabled ? "btn-disabled" : ""} ${className}`.trim()}
  onClick={onClick}
  disabled={disabled}   // <-- FIX: added native disabled attribute
>
```

### GREEN Phase — Test Passing

![Button Fix - GREEN Phase](../bug-img/disable-button-fix.png)

---

## Bug #2: Email Field Shows Wrong Validation Message

### Description

The Email input field is marked as required (shows `*` next to the label), but when validation fails, the error message says **"Name is required"** instead of **"Email is required"**. The validation is also checking the wrong field's value — it checks whether the **Name** input is empty, not the Email input.

### Root Cause

**File:** `src/App.tsx` (Line 76)

The error prop passed to the Email `<Input>` component uses the wrong string `"Name is required"` and checks `inputValue` which is the state variable bound to the Name input field.

**Buggy Code:**
```tsx
<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  required
  error={inputValue === "" ? "Name is required" : undefined}
/>
```

### Test Cases Written (RED)

| # | Test | Expected | Actual (Bug) |
|---|------|----------|-------------|
| 1 | `should show 'Email is required' error — not 'Name is required' — for the Email field` | Error text: `"Email is required"` | Error text: `"Name is required"` |
| 2 | `should validate the Email field based on its own value, not the Name field value` | No error when email has a value | Error appears based on Name field |

### RED Phase — Test Failure

![Input Bug - RED Phase](../bug-img/input-validation.png)

### Fix Applied

**File:** `src/App.tsx` (Line 76)

Changed the error message string from `"Name is required"` to `"Email is required"`:

```tsx
<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  required
  error={inputValue === "" ? "Email is required" : undefined}  // <-- FIX: correct field name
/>
```

### GREEN Phase — Test Passing

![Input Fix - GREEN Phase](../bug-img/input-validation-fix.png)

---

## Bug #3: Toggle onChange Callback Never Fires

### Description

The Dark Mode toggle in the app does not work in controlled mode. Clicking the toggle does not update the parent state, so the text below (`"Dark mode: ON/OFF"`) never changes. The `onChange` callback passed by the parent component is never invoked.

### Root Cause

**File:** `src/components/Toggle/Toggle.tsx` (Lines 20–23)

The `handleClick` function only updates the internal state (`setInternalChecked`) but never calls the `onChange` callback. In controlled mode (where the parent passes `checked` and `onChange`), the toggle appears frozen because the parent state is never updated.

**Buggy Code:**
```tsx
const handleClick = () => {
  if (disabled) return;
  setInternalChecked(!isChecked);
  // BUG: onChange is never called!
};
```

### Test Cases Written (RED)

| # | Test | Expected | Actual (Bug) |
|---|------|----------|-------------|
| 1 | `should call onChange with true when toggled from unchecked state` | `onChange` called 1 time with `true` | `onChange` called 0 times |
| 2 | `should call onChange with false when toggled from checked state` | `onChange` called 1 time with `false` | `onChange` called 0 times |
| 3 | `should work in controlled mode — parent state drives the toggle` | Toggle updates via parent re-render | Toggle stays frozen |

### RED Phase — Test Failure

![Toggle Bug - RED Phase](../bug-img/toggle-onchange.png)

### Fix Applied

**File:** `src/components/Toggle/Toggle.tsx` (Line 23)

Added the `onChange` callback call after updating internal state:

```tsx
const handleClick = () => {
  if (disabled) return;
  setInternalChecked(!isChecked);
  onChange?.(!isChecked);   // <-- FIX: notify parent of new value
};
```

### GREEN Phase — Test Passing

![Toggle Fix - GREEN Phase](../bug-img/toggle-onchange-fix.png)

---

## Test Results Summary

### Before Fixes (RED Phase)

```
Test Suites: 3 failed, 5 passed, 8 total
Tests:       6 failed, 29 passed, 35 total
```

### After Fixes (GREEN Phase)

```
Test Suites: 8 passed, 8 total
Tests:       35 passed, 35 total
```

### Tests Added Per Component

| Component | Existing Tests | New Bug Tests | Total |
|-----------|---------------|---------------|-------|
| Button    | 4             | 2             | 6     |
| Input     | 4             | 2             | 6     |
| Toggle    | 3             | 3             | 6     |
| **Total** | **11**        | **7**         | **18** |

---

## Files Modified

| File | Change |
|------|--------|
| `src/components/Button/Button.tsx` | Added `disabled={disabled}` to `<button>` element |
| `src/components/Button/Button.test.tsx` | Added 2 test cases for disabled behavior |
| `src/App.tsx` | Changed `"Name is required"` to `"Email is required"` |
| `src/components/Input/Input.test.tsx` | Added 2 test cases for email validation message |
| `src/components/Toggle/Toggle.tsx` | Added `onChange?.(!isChecked)` in `handleClick` |
| `src/components/Toggle/Toggle.test.tsx` | Added 3 test cases for onChange callback |
