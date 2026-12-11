---
name: angular-routing
description: Use when adding or changing Angular routes, lazy loading, route parameters, guards, nested layouts, navigation, redirects, or access control.
---

# Angular routing

## Location
Define the route tree in `src/app/app.routes.ts`; keep route-specific screens in `src/app/pages/` and shared shells in `src/app/layouts/`.

## Rules
- Use Angular Router APIs compatible with the installed Angular 21 version.
- Prefer lazy route loading for independent screens or sections when it improves startup cost; avoid lazy-loading trivial routes without a reason.
- Keep route configuration declarative and typed. Use child routes for actual layout/navigation relationships.
- Use route parameters for resource identity and query parameters for shareable view state; validate values before use.
- Implement guards in `src/app/guards/`. A guard controls client navigation only and is not a security boundary for backend resources.
- Return a `UrlTree` or supported redirect result for denied navigation rather than navigating imperatively from a guard.
- Keep guards focused on route decisions. Authorization and data enforcement must also exist on the server.
- Configure a clear not-found route when the application adds routed pages.
- Preserve `app.config.ts` provider conventions and test route behavior.

## Avoid
- Duplicated path strings, eager loading every large feature, side effects in route declarations, and treating hidden routes as protected APIs.

## Checklist
- Are routes reachable and their lazy imports valid?
- Are parameters validated and redirects deterministic?
- Are guards narrow, tested, and backed by server-side authorization where needed?
- Do direct navigation and deployment fallback behavior work?

Related: [pages](../angular-pages/SKILL.md), [security](../angular-security/SKILL.md), [testing](../angular-testing/SKILL.md).
