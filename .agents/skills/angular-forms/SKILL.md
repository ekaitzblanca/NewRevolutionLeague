---
name: angular-forms
description: Use when creating or changing forms, typed Reactive Forms, validators, submission state, validation messages, or form controls integrated with the UI library.
---

# Angular forms

## Rules
- Use Reactive Forms from `@angular/forms`; prefer typed `FormControl`, `FormGroup`, and `FormArray` definitions.
- Keep form state and validation rules in the page or a cohesive form-specific component; move reusable validators to an appropriate shared location only when reused.
- Use synchronous validators for local constraints and async validators for genuinely remote checks. Avoid duplicate requests and provide pending feedback.
- Validate on submit and/or blur according to the UX; expose errors only when relevant (for example, touched, dirty, or submitted).
- Provide accessible labels, descriptions, required indicators, and error associations. Do not rely on color alone.
- Prevent duplicate submissions while a request is pending, and distinguish validation, server failure, and success states.
- Keep server-side validation authoritative; client-side validation is for usability, not security.
- Translate labels and validation messages using the established i18n approach.
- Use PrimeNG form controls only if the dependency is installed and approved; it is currently absent.

## Avoid
- Template-driven forms for new complex forms, untyped controls, duplicated validation logic, disabled submit buttons with no explanation, and silent submit failures.

## Checklist
- Are controls and validators typed?
- Are all error, pending, disabled, and submission states usable and accessible?
- Are duplicate submissions prevented and server errors presented clearly?
- Are validators unit-tested where they contain non-trivial logic?

Related: [components](../angular-components/SKILL.md), [primeng](../angular-primeng/SKILL.md), [i18n](../angular-i18n/SKILL.md), [testing](../angular-testing/SKILL.md).
