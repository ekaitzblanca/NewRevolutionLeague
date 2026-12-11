---
name: angular-services
description: Use when implementing application or domain services, API access, HttpClient integrations, dependency injection, shared state, error handling, or replaceable service contracts.
---

# Angular services

## Responsibilities
Place services in `src/app/services/`, grouped by real responsibility. A service should coordinate one cohesive application, domain, state, or infrastructure concern.

## Rules
- Use Angular DI and `providedIn: 'root'` for application-wide stateless services where appropriate; use scoped providers when lifetime should follow a route or component.
- Keep `HttpClient` calls and transport concerns in API-facing services, not components or pages.
- Return typed Observables for asynchronous HTTP work. Preserve meaningful errors; do not swallow them or return success-shaped fallback values.
- Keep domain decisions independent of components and UI libraries. Keep services focused rather than creating a single global service.
- Use Signals for simple shared synchronous state and RxJS for asynchronous/event streams. Avoid maintaining two sources of truth.
- Introduce an interface and `InjectionToken` only when a real boundary requires implementation substitution or a test seam; see [angular-interfaces](../angular-interfaces/SKILL.md).
- Use interceptors for genuinely cross-cutting HTTP behavior, not endpoint-specific business logic.
- Do not store credentials or secrets in frontend services; see [angular-security](../angular-security/SKILL.md).

## Error and lifecycle handling
- Preserve typed responses and let callers handle user-facing context when appropriate.
- Handle errors at a boundary that can take meaningful action; rethrow or propagate when the service cannot recover.
- Prefer RxJS operators for stream composition. Use lifecycle-aware cleanup for subscriptions owned by Angular consumers.
- Avoid manual subscriptions inside services unless the service deliberately owns a long-lived stream and its teardown.

## Avoid
- Monolithic services, direct UI notifications from low-level API services, `any`, hidden mutable globals, and unnecessary repository/facade layers.

## Checklist
- Is the service cohesive, typed, and provided at the correct lifetime?
- Are errors preserved and HTTP isolated from presentation?
- Are dependencies injectable and tests able to exercise behavior?

Related: [architecture](../angular-architecture/SKILL.md), [state](../angular-state/SKILL.md), [testing](../angular-testing/SKILL.md).
