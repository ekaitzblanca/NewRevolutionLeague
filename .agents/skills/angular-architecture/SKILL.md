---
name: angular-architecture
description: Use when planning or changing application structure, layer boundaries, dependency direction, shared responsibilities, or architectural conventions in this Angular project.
---

# Angular architecture

## Objective
Keep the application modular and evolvable using pragmatic Clean Architecture and SOLID, without adding layers or patterns without a concrete need.

## Required structure
Use the following areas under `src/app/` as responsibilities arise:

- `components/`: reusable visual components.
- `environments/`: non-secret environment configuration.
- `guards/`: route access and navigation decisions.
- `interfaces/`: public models, DTOs, contracts, and tokens.
- `layouts/`: shared page shells and navigation structure.
- `pages/`: route-level screens and their page-specific pieces.
- `services/`: application/domain logic, shared state, and infrastructure adapters.
- `src/i18n/`: translation resources.

Do not introduce top-level `core`, `shared`, `features`, `domain`, or `infrastructure` folders without authorization. Use meaningful subfolders only when they clarify a real area.

## Responsibilities and dependency direction
- Components and pages own presentation, user interaction, and view composition.
- Services coordinate use cases, state, and external I/O; keep pure domain rules independent of view components.
- Interfaces describe stable contracts and data shapes. Infrastructure implementations may depend on Angular APIs and external systems.
- Dependencies point from presentation to application contracts, and from implementations toward contracts; domain rules must not import pages or UI libraries.
- Use Angular DI for composition. Create an `InjectionToken` when a boundary genuinely needs a replaceable implementation, primitive configuration, or test seam.
- Avoid cycles, service locators, broad barrel imports that hide cycles, and importing implementation details across unrelated areas.

## Design rules
- Apply SRP, high cohesion, and low coupling at the smallest useful boundary.
- Prefer composition and explicit dependencies over inheritance or global mutable state.
- Keep the simplest design that addresses a demonstrated requirement; do not add repositories, facades, factories, or mapper layers by default.
- Reuse existing project conventions. The current CLI scaffold uses concise 2025 filenames; preserve existing files while new feature files follow the explicit suffix convention in `AGENTS.md`.
- Add folders when implementing a real capability, not as empty architectural scaffolding.

## Checklist
- Is each unit responsible for one cohesive concern?
- Do dependencies point toward contracts rather than UI or infrastructure details?
- Is a new abstraction justified by a real boundary or reuse need?
- Are cycles, secret configuration, and unrelated structural changes avoided?

Related: [services](../angular-services/SKILL.md), [interfaces](../angular-interfaces/SKILL.md), [pages](../angular-pages/SKILL.md).
