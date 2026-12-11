---
name: angular-components
description: Use when creating, modifying, or reviewing reusable Angular UI components, their inputs and outputs, templates, styles, lifecycle, accessibility, or change detection.
---

# Angular components

## Responsibilities
Components render UI and handle local interaction. Keep reusable presentation components in `src/app/components/`; keep route-specific pieces with their page where appropriate.

## Conventions
- Use standalone components and explicit imports in component metadata.
- Put TypeScript, HTML, and CSS in separate files. New files use kebab-case and the `.component.ts`, `.component.html`, and `.component.css` suffixes.
- Use descriptive selectors with the configured `app` prefix; follow current Angular input/output APIs supported by Angular 21 and nearby code.
- Keep public inputs minimal and typed. Emit user intent through outputs rather than reaching into parent state.
- Keep state local unless it is intentionally shared; see [angular-state](../angular-state/SKILL.md).
- Use lifecycle hooks only when required. Clean up imperative subscriptions and external resources with Angular lifecycle-aware APIs.
- Follow the existing change-detection convention; do not add `OnPush` or zoneless assumptions without verifying compatibility with the current app configuration.
- Use semantic HTML, labels, keyboard-operable controls, visible focus, and appropriate ARIA only when native semantics are insufficient.

## Presentation rules
- Do not make HTTP requests, inject page-specific services without need, or implement domain workflows in a reusable component.
- Keep templates declarative; derive display state in typed component members or Signals rather than complex template expressions.
- Keep styles scoped, responsive, and based on existing CSS conventions. Prefer Grid/Flexbox over layout hacks.
- Prefer composition over large configurable components or inheritance.
- Use PrimeNG only when it is installed and approved; it is currently absent. See [angular-primeng](../angular-primeng/SKILL.md).

## Avoid
- Monolithic components, direct DOM manipulation, `any`, duplicated presentation logic, and hidden side effects in getters/effects.
- Creating a custom control when an approved existing component already meets the need.

## Checklist
- Are inputs/outputs typed and the component cohesive?
- Are template, styles, accessibility, and responsive states covered?
- Are loading/error states owned by the correct page or service?
- Are relevant component tests updated? See [angular-testing](../angular-testing/SKILL.md).
