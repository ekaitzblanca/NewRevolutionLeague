---
name: angular-testing
description: Use when creating or updating unit or integration tests for Angular components, services, forms, routing, state, or application behavior, and when validating changes.
---

# Angular testing

## Current test setup
The workspace uses Angular CLI's `@angular/build:unit-test` builder, Vitest 4, and JSDOM. Use the existing runner and patterns; do not add a different test framework without authorization.

## Strategy
- Test observable behavior and meaningful decisions, not framework internals or trivial accessors.
- Component tests cover rendering, user interaction, accessibility-relevant output, and important loading/error/empty states.
- Service tests cover transformations, request behavior, error propagation, and non-trivial use-case logic.
- Test validators and pure domain logic directly with boundary cases.
- Test routing and guards for allowed, denied, redirect, and malformed-parameter behavior when relevant.
- Prefer real typed inputs and small focused mocks. Mock external boundaries, not every internal collaborator.
- Avoid flaky timers, arbitrary sleeps, broad snapshots, and assertions coupled to incidental markup.
- Do not hide failures by weakening assertions or disabling checks.

## Validation
- Run the narrowest applicable tests during iteration, then `npm test` when relevant.
- Run `npm run build` for application changes to verify strict TypeScript and template compilation.
- There is no configured lint script in the current `package.json`; do not claim lint passed unless a linter is configured and run.
- Report tests not run, failing checks, and environmental blockers accurately.

## Checklist
- Would the test fail if the behavior regressed?
- Are success, error, and boundary cases covered in proportion to the change?
- Does the existing Vitest-based suite still pass?

Related: [components](../angular-components/SKILL.md), [services](../angular-services/SKILL.md), [routing](../angular-routing/SKILL.md), [state](../angular-state/SKILL.md).
