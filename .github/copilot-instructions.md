# Graduation Ticketing: instructions for Copilot

## About this project

Graduation Ticketing manages tickets for graduation when the ceremony has to move indoors and seating is limited. This is a fresh build on our current stack. The requirements are well defined by last year's app, `nnhs-se-projects/graduation-ticketing-legacy`. Users: Graduating seniors and their families, and the staff who run graduation.

We are high school students learning web development, so explain the code you suggest in a sentence or two. We need to understand every line we commit.

## Read these first

- `docs/requirements.md`: what we're building. Requirements have IDs like `ENT-1`.
- `docs/adr/`: decisions we've made, and why. Don't reverse one without asking.
- `AGENTS.md`: notes on this version of Next.js.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, MongoDB (the `mongodb` driver), NextAuth.js v5 with Google sign-in, Zod for validation.

This version of Next.js differs from most tutorials:

- `params` and `searchParams` are Promises: `await` them.
- Route protection lives in `proxy.ts`, not `middleware.ts`.
- Forms use Server Actions with `useActionState`.
- Check `node_modules/next/dist/docs` before suggesting an API you aren't sure about.

## Where code goes

- Follow the example feature (`app/dashboard/notes/`, `app/ui/notes/`, and the Note parts of `app/lib/`) until the team has built its first real feature the same way.

- All database access goes in `app/lib/data.ts` (reads) and `app/lib/actions.ts` (Server Actions that write). Components never talk to MongoDB directly.
- Validate form input on the server with Zod, in the Server Action.
- After a write, call `revalidatePath` for the pages that show the changed data.
- Shared types go in `app/lib/definitions.ts`; UI components go in `app/ui/`.

## Important for this project

- **Use the legacy app for requirements, not code.** Read `graduation-ticketing-legacy` to learn what the app must do (section 0 of `docs/requirements.md`), then build it the way this repo does things. Don't copy Express, EJS, or Mongoose code from it.

## Rules

- Keep each change small: one issue, one pull request.
- Cite requirement IDs in pull request descriptions and test names.
- If a change alters a requirement, update `docs/requirements.md` in the same pull request.
- Secrets come from environment variables. Never put a key, password, or connection string in a committed file.
- Don't add a new dependency without asking first.

## When reviewing a pull request

Check for: database access outside `app/lib/`, missing server-side validation, a write without `revalidatePath`, secrets in the diff, and a description without requirement IDs.
