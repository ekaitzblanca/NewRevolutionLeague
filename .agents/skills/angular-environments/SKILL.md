---
name: angular-environments
description: Use when adding or changing build-time environment configuration, API base URLs, Angular CLI file replacements, or configuration consumed by browser code.
---

# Environment configuration

## Location and rules
- Put environment configuration under `src/app/environments/` as required by the project structure, and wire build replacements through `angular.json` only when multiple build configurations genuinely need them.
- Follow the installed Angular CLI configuration model; do not assume older environment-file defaults are already configured.
- Keep configuration typed and centralized. Prefer a single API base URL/config object over repeated hardcoded values.
- Treat all browser-bundled configuration as public. Never put API keys, passwords, private tokens, signing keys, or credentials in environment files.
- Use deployment environment variables or a backend for secrets; frontend build-time substitution does not make a value secret.
- Keep development/production values consistent in shape and validate required configuration at a clear application boundary.
- Do not create speculative environments or file replacements for values that do not vary.

## Current project note
The current Angular workspace has no `src/app/environments/` files or environment replacements in `angular.json`. Add them only when a real environment-dependent value is introduced; do not modify build configuration just to mirror a template.

## Avoid
- Scattered URLs, runtime assumptions about missing config, secret values in Git, and using environment files as a feature-flag or user-preference database.

## Checklist
- Is the value genuinely environment-specific?
- Is its type and default/failure behavior explicit?
- Could any value be exposed in the generated JavaScript bundle?

Related: [architecture](../angular-architecture/SKILL.md), [security](../angular-security/SKILL.md).
