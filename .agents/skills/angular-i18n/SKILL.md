---
name: angular-i18n
description: Use when adding or changing user-visible text, translation resources, locale formatting, translated validation or errors, or internationalization configuration.
---

# Internationalization

## Current project status
No translation library, locale resources, or `src/i18n/` directory are currently configured. Do not add an external package without authorization. For new translated content, first check for an established solution; until one is selected, prefer Angular's built-in i18n capability or ask if the task requires runtime language switching.

## Rules
- Store translation resources under `src/i18n/` when the selected solution uses resource files, and keep language files structurally synchronized.
- Use stable, descriptive keys organized by page or shared concept; avoid reusing a key with different meaning.
- Do not hardcode visible text in templates, validation messages, dialog text, notifications, or accessibility labels when an i18n solution is in use.
- Use interpolation parameters for dynamic values; do not concatenate translated fragments to form sentences.
- Localize dates, numbers, and currency with locale-aware APIs rather than manual formatting.
- Translate loading, empty, error, success, and form-validation states.
- Keep translation keys in English and translation values in the target language(s).
- Test that missing keys and language changes behave according to the selected library's configuration.

## Avoid
- Introducing a translation framework without approval, partially translated screens, duplicated common messages, and raw concatenation of localized strings.

## Checklist
- Is the project’s actual i18n solution identified before implementation?
- Are all user-visible and accessible strings covered?
- Are resources synchronized and locale formatting correct?

Related: [pages](../angular-pages/SKILL.md), [forms](../angular-forms/SKILL.md), [testing](../angular-testing/SKILL.md).
