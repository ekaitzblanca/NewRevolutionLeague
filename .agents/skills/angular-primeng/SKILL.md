---
name: angular-primeng
description: Use when building or reviewing UI that should use PrimeNG components, PrimeIcons, theming, design tokens, tables, dialogs, notifications, or other visual patterns.
---

# PrimeNG and PrimeIcons

## Current project status
PrimeNG and PrimeIcons are not installed. Do not add packages or create imports/configuration until the user authorizes the dependencies. For a task requiring a new visual-library dependency, ask before installing; document the choice and then use APIs compatible with the installed version.

## When available
- Prefer PrimeNG components for supported UI needs rather than introducing another component library or unnecessary custom controls.
- Use PrimeIcons through the supported icon API for the installed version; keep decorative icons hidden from assistive technology and provide accessible names for icon-only actions.
- Configure theme/provider integration once at the application boundary, following the installed PrimeNG version's official guidance. Do not mix incompatible theme systems.
- Customize with design tokens and scoped CSS; do not duplicate component styles or rely on undocumented internal DOM selectors.
- Use CSS Grid/Flexbox for page layout and keep responsive behavior explicit.
- Preserve keyboard navigation, focus behavior, labels, contrast, and semantics when wrapping library components.
- Use appropriate components for forms, tables, dialogs, confirmation, notifications, and loading states; keep business logic in pages/services.

## Avoid
- Angular Material, Bootstrap, Tailwind, or another UI library without authorization.
- Rebuilding a PrimeNG component without a demonstrated limitation, globally overriding library internals, and mixing several visual systems.

## Checklist
- Is the dependency authorized and its version known?
- Is the component appropriate, accessible, responsive, and configured consistently?
- Are custom styles scoped and based on supported theming APIs?

Related: [components](../angular-components/SKILL.md), [forms](../angular-forms/SKILL.md), [architecture](../angular-architecture/SKILL.md).
