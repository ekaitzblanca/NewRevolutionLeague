---
name: angular-security
description: Use when handling authentication, authorization, route guards, tokens, HTTP interceptors, untrusted data, browser storage, XSS, sanitization, or sensitive information in the Angular frontend.
---

# Angular security

## Security boundaries
- Treat the browser as untrusted. Client-side checks improve UX but cannot enforce access control or protect API data.
- Enforce authentication, authorization, input validation, and resource ownership on the backend as well as in the UI.
- Guards may hide or redirect routes but must never be treated as the sole authorization mechanism.

## Rules
- Never commit credentials, private API keys, signing keys, passwords, or secrets in source, environment files, or frontend configuration. Anything bundled for the browser is public.
- Use HTTPS for API communication and follow the existing authentication design. Do not introduce token storage or refresh schemes without authorization.
- Prefer secure, HttpOnly, SameSite cookies when the backend architecture supports them; avoid persisting bearer tokens in local storage unless a reviewed requirement demands it.
- Keep HTTP auth/error interceptors narrow and avoid leaking tokens or personal data in logs.
- Render untrusted content as text. Avoid bypassing Angular sanitization, unsafe DOM APIs, and direct HTML insertion; only sanitize under a justified, reviewed policy.
- Validate and narrow untrusted API, URL, and form data at runtime where it affects safety or application invariants.
- Do not expose sensitive details in user-facing errors. Preserve diagnostic context safely without logging secrets.
- Apply accessible UX to authentication and authorization states without implying that frontend state grants real access.

## Avoid
- Disabling sanitization, homemade cryptography, trusting route guards as backend security, storing secrets in Git, and logging credentials or sensitive payloads.

## Checklist
- Is the protected operation enforced by the server?
- Is untrusted content rendered safely and external data validated?
- Could a secret or sensitive value reach the bundle, storage, URL, or logs?
- Are errors informative without disclosing sensitive internals?

Related: [routing](../angular-routing/SKILL.md), [services](../angular-services/SKILL.md), [environments](../angular-environments/SKILL.md).
