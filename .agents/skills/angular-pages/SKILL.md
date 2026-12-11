---
name: angular-pages
description: Use when implementing or changing route-level screens, page composition, page-specific UI, or coordination of page data and user flows.
---

# Angular pages

## Location and scope
Keep route-level screens in `src/app/pages/`, organized by real feature or route. A page composes layouts and components, coordinates view state, and translates user actions into service calls.

## Rules
- Keep page responsibilities at the presentation/application boundary; do not put domain rules or HTTP transport details in the page.
- Use services for use-case coordination and data access. Never call `HttpClient` directly from a page.
- Compose reusable UI from `src/app/components/`; keep genuinely page-specific pieces close to the page.
- Represent loading, success, empty, and error states explicitly. Do not silently treat failures as empty results.
- Keep route parameters and navigation concerns aligned with [angular-routing](../angular-routing/SKILL.md).
- Use Signals for synchronous view state and RxJS for asynchronous streams; do not duplicate the same state in both.
- Use accessible, responsive markup and external HTML/CSS files.
- Keep visible text translatable using the established project solution; see [angular-i18n](../angular-i18n/SKILL.md).

## Recommended flow
1. Read the route and existing page/service patterns.
2. Identify the page's required data, user actions, and all visible states.
3. Reuse an existing service or component before creating a new one.
4. Keep transformations and domain decisions outside the template.
5. Test the page's important states and interactions.

## Avoid
- Page components that become application-wide state holders, issue HTTP requests, or directly manipulate the DOM.
- Duplicated data loading, broad catch-and-ignore handling, and speculative page abstractions.

## Checklist
- Does the page compose rather than own unrelated concerns?
- Are failure, empty, and loading states distinguishable?
- Are navigation, accessibility, responsive behavior, and translation covered?

Related: [components](../angular-components/SKILL.md), [services](../angular-services/SKILL.md), [state](../angular-state/SKILL.md).
