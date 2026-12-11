---
name: angular-interfaces
description: Use when defining or changing TypeScript interfaces, DTOs, domain models, enums, API contracts, or dependency-inversion tokens used by the Angular application.
---

# Interfaces and contracts

## Location and naming
Place shared models and contracts in `src/app/interfaces/`, organized by subject when useful. Use kebab-case filenames with explicit suffixes such as `.interface.ts`; name types in PascalCase and properties in camelCase.

## Rules
- Prefer `interface` for object contracts and `type` for unions, aliases, and compositions.
- Model domain concepts separately from API DTOs when their shape or lifecycle differs; map explicitly at the service boundary.
- Represent optional and nullable values accurately. Avoid broad index signatures and `any`.
- Use literal unions or enums according to existing project conventions; do not create enums solely to wrap a few constants.
- Type public service, component, and route boundaries. Preserve useful generic types.
- Use `unknown` for untrusted data and validate/narrow it before use; TypeScript types do not validate runtime API payloads.
- Keep interfaces independent of UI components. Contracts should not expose PrimeNG-specific types.
- Define an `InjectionToken<T>` only for a justified injectable contract; see [angular-services](../angular-services/SKILL.md).
- Keep interfaces small and cohesive; avoid catch-all `Common`, `Utils`, or `Models` files.

## Example
```ts
export interface TeamDto {
  id: string;
  displayName: string;
}
```

Convert to a distinct domain type only if the application has domain needs that differ from the wire representation.

## Avoid
- `any`, duplicate shapes without a boundary reason, unsafe casts, and treating compile-time types as runtime validation.

## Checklist
- Does the type describe a stable boundary or meaningful domain concept?
- Are nullability and runtime trust handled explicitly?
- Are conversions placed at the API boundary rather than scattered through templates?

Related: [architecture](../angular-architecture/SKILL.md), [services](../angular-services/SKILL.md).
