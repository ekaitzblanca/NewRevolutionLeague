---
name: angular-state
description: Use when selecting or implementing local/shared state, Angular Signals, computed values, effects, RxJS streams, subscriptions, or asynchronous data flow.
---

# Angular state and reactivity

## Choosing a tool
- Use component-local Signals for synchronous state consumed by one view.
- Use `computed` for deterministic derived state; do not store values that can be derived cheaply.
- Use RxJS for HTTP, events, cancellation, timing, and multi-value asynchronous composition.
- Use a service for state intentionally shared across unrelated components.
- Bridge Observables and Signals at clear boundaries with Angular-supported interop APIs when useful; avoid round-tripping state without need.
- Do not introduce a global state library without authorization and demonstrated complexity.

## Rules
- Keep one source of truth for each state value.
- Keep effects for imperative synchronization with external APIs; avoid using effects to calculate state that belongs in `computed`.
- Do not mutate signal-held objects in place; update through signal APIs with immutable value changes.
- Prefer `async` pipe or lifecycle-aware APIs such as `takeUntilDestroyed` for component-owned subscriptions.
- Cancel or supersede stale requests when user intent changes; model loading, data, empty, and error states explicitly.
- Avoid nested subscriptions, unbounded subjects, and manual subscription bookkeeping when a declarative pipeline is possible.
- Handle errors at a boundary with enough context to recover or notify; never silently convert failure to success.

## Avoid
- Duplicating an Observable and Signal representation as separate mutable state, effects that create feedback loops, and app-wide stores for local state.

## Checklist
- Is the selected primitive appropriate to the state lifecycle?
- Is derived state computed rather than duplicated?
- Are subscriptions bounded and async errors visible?

Related: [services](../angular-services/SKILL.md), [pages](../angular-pages/SKILL.md), [testing](../angular-testing/SKILL.md).
