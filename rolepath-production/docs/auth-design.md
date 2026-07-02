# Auth Design

## Decision

Use OAuth-first authentication with `Auth.js` and database-backed sessions.

## Launch providers

- Google
- LinkedIn
- Apple

## Why this approach

- Matches the current product behavior from the prototype
- Avoids password lifecycle and account recovery complexity in MVP
- Supports quick onboarding and low friction for knowledge workers
- Keeps the option open to add enterprise SSO later

## Flow

1. User clicks provider sign-in button
2. OAuth provider authenticates user
3. `Auth.js` callback resolves user identity
4. User record is created or linked in `users` and `auth_accounts`
5. Database-backed session is created
6. User is redirected to onboarding or profile

## Session model

- Secure HTTP-only cookie
- Database-backed session invalidation
- Short idle timeout plus rolling refresh
- Server-side route protection for app pages and write APIs

## Public profile rules

- `published = true` is required for public rendering
- Public route exposes only approved fields
- Resume files and private notes are never public
- Unpublish immediately invalidates public rendering

## Security controls

- Store provider credentials in environment variables only
- Encrypt retained provider tokens at rest when persistence is needed
- Add rate limits on auth endpoints
- Add audit events for publish/unpublish and identity-linking operations
- Restrict mutation APIs to the authenticated owner
- Use signed upload URLs for resume files

## Future additions

- Magic-link sign-in if user research shows demand
- Enterprise SSO for B2B workflows
- Step-up auth for sensitive account changes
