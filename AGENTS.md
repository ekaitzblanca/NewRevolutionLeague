# Project instructions

## Purpose
Use this guide to make consistent, maintainable changes in this Angular application.

## Stack
- Angular 21 with standalone components and Angular Router.
- TypeScript 5.9 with strict compiler and template checks.
- RxJS 7.8, Angular Signals, Reactive Forms, and HttpClient as provided by Angular.
- CSS for styling, using Grid and Flexbox for layouts.
- Tests use the Angular CLI unit-test builder with Vitest 4.
- PrimeNG, PrimeIcons, and a translation library are not currently installed.

## Architecture
- Follow pragmatic Clean Architecture, SOLID, separation of concerns, and dependency inversion.
- Keep presentation, application/domain logic, and infrastructure responsibilities distinct.
- Follow the required `src/app/` areas: `components`, `environments`, `guards`, `interfaces`, `layouts`, `pages`, and `services`; keep translations under `src/i18n/`.
- Keep dependencies flowing toward stable contracts; avoid circular dependencies and unnecessary abstractions.
- Prefer Angular DI. Add an `InjectionToken` only when a real boundary or replaceable implementation needs it.
- Read `.agents/skills/angular-architecture/SKILL.md` for detailed architecture decisions.

## General constraints
- Do not modify application architecture, add dependencies, or introduce UI/i18n libraries without authorization.
- Do not edit generated output in `dist/` or installed packages in `node_modules/`.
- Reuse existing code and project conventions; do not create speculative folders or abstractions.
- Do not make HTTP requests from components/pages or put domain logic in templates.
- Handle loading, empty, and error states explicitly; never hide failures behind silent fallbacks.
- Do not use `any` without a documented, necessary reason; do not add secrets to frontend code.
- Use English for code, identifiers, filenames, and translation keys; use kebab-case for paths.
- New components, services, interfaces, and guards use explicit suffixes such as `.component.ts`, `.service.ts`, `.interface.ts`, and `.guard.ts`. Preserve existing generated filenames unless a scoped change requires renaming.
- Keep component HTML, CSS, and TypeScript in separate files.

## Skills
- Skills live in `.agents/skills/<skill-name>/SKILL.md`.
- Before implementation, inspect the task and existing code, then read every applicable skill; combine relevant skills when needed.
- Select skills by responsibility: architecture, components, pages, services, interfaces, routing, state, environments, forms, PrimeNG, i18n, testing, or security.
- If an instruction conflicts with the codebase or another skill, identify the conflict and ask before making consequential architectural changes.

## Quality checklist
- Preserve existing behavior and keep changes within the requested scope.
- Use strict types, accessible UI, and explicit error and empty states.
- Keep translations synchronized when translation files exist.
- Run `npm run build` and relevant tests (`npm test`); report unavailable checks and unresolved issues.
- Keep `.github/workflows/frontend.yml` aligned with Angular's production output when build configuration changes.
