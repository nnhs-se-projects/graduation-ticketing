# NNNN [Decision in a few words]

**Status:** Proposed / Accepted [date] / Superseded by [NNNN] · **Requirements:** [IDs this decision affects]

## Context

What problem or situation forces a decision? What constraints matter (school computers, deadlines, what the product owner needs, what the team knows)? Two to five sentences.

## Options considered

- **[Option A]:** [one line on its main strength and weakness]
- **[Option B]:** [one line]

## Decision

We will [decision]. One or two sentences.

## Consequences

- [Something that becomes easier]
- [Something that becomes harder, or work this creates]
- [Something you are giving up]

---

## Example (from the journal app)

# 0001 Sign in with Google only

**Status:** Accepted 1/28 · **Requirements:** AUTH-1, AUTH-2

## Context

Everyone who uses the app has a school Google account. We don't want to store passwords or build password resets.

## Options considered

- **Email and password:** works for anyone, but we'd have to store passwords safely and build a reset flow.
- **Google sign-in (NextAuth v5):** no passwords to store; only works for people with Google accounts.

## Decision

We will use NextAuth v5 with the Google provider and no password sign-in.

## Consequences

- No password storage or reset flow to build.
- We need a Google OAuth client, with the right redirect URIs for development and production.
- While the OAuth app is in "Testing" mode, each user has to be added as a test user.
- Someone without a Google account can't sign in.
