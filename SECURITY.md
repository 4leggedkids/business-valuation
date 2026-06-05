# SECURITY.md

> Read this before writing any code that touches secrets, auth, user input, data storage, or external APIs.

## Non-Negotiable Rules

These apply to every line of code in this project. No exceptions.

### Secrets and Credentials

- **Never** put API keys, passwords, tokens, or secrets in code files
- **Always** use environment variables — `.env.local` (Next.js) or `.env` (Node/Python)
- **Always** add `.env*` to `.gitignore` before the first commit — verify before every push
- **Never** log secrets, tokens, or PII — not even in development or error messages
- **If you find a secret in the codebase or git history:** stop immediately, warn the user, rotate the exposed key before writing another line of code

### Authentication and Authorization

- Use the project's chosen auth system (e.g., Supabase Auth) — never roll custom auth
- Validate sessions server-side on every protected route or API endpoint
- Never trust client-supplied user IDs or roles without server-side verification
- Use Row Level Security (RLS) in Supabase so users can only read and write their own data

### Input Validation

- Validate and sanitize all user input on the server side (API routes / server actions)
- Client-side validation is UX only — it is never a security boundary
- Never pass raw user input into database queries — use parameterized queries or the ORM's safe methods
- Never pass raw user input into shell commands

### Data Handling

- Never expose internal error messages or stack traces to the client — return generic errors, log details server-side
- Never store passwords in plaintext — use the auth provider's built-in hashing
- Apply least privilege: each service account or API key gets only the permissions it actually needs
- Do not store more user data than the feature requires

### Dependencies

- Review new packages before adding them — check npm audit / PyPI safety
- Keep dependencies updated; outdated packages are a common attack vector
- Never install packages from untrusted or unofficial sources

---

## Pre-Commit Security Checklist

Run through this before every commit that touches auth, data, or API routes:

- [ ] No secrets or credentials appear in any file
- [ ] `.env*` is listed in `.gitignore`
- [ ] All user input validated server-side
- [ ] No raw SQL with user-supplied values
- [ ] No PII logged anywhere
- [ ] Auth checked on every protected endpoint
- [ ] RLS policies in place for any new database tables
