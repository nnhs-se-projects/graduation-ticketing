# Graduation Ticketing

Graduation Ticketing manages tickets for graduation when the ceremony has to move indoors and seating is limited. This is a fresh build on our current stack. The requirements are well defined by last year's app, `nnhs-se-projects/graduation-ticketing-legacy`.

**Users:** Graduating seniors and their families, and the staff who run graduation.

Built by a Naperville North High School Software Engineering team, spring 2027.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, MongoDB, NextAuth.js v5 (Google sign-in), and Zod. It's the same stack and the same structure as the Employability Competencies Journal App from our Next.js unit.

## Getting started

1. Clone the repo and install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values your teacher shares. Change the database name at the end of `MONGODB_URI` to `graduation-ticketing`. **Never commit `.env.local`.**
3. Start the dev server and open http://localhost:3000:

   ```bash
   npm run dev
   ```

4. Sign in with Google. You'll land on the dashboard. Try the example **Notes** page to check that the database connection works.

## Checks

Run these before you open a pull request. The same checks run automatically on every pull request (`.github/workflows/checks.yml`).

| Command | What it checks |
| --- | --- |
| `npm run lint` | Code style and common mistakes (ESLint) |
| `npm run typecheck` | TypeScript types |
| `npm run build` | The production build |
| `npm run check` | All three, in order |

## Where things go

| Path | What goes there |
| --- | --- |
| `app/` | Pages and layouts. The folder structure is the URL structure. |
| `app/dashboard/` | Pages that require sign-in (protected in `proxy.ts` and `auth.config.ts`) |
| `app/lib/data.ts` | Every database read |
| `app/lib/actions.ts` | Every database write, as a Server Action |
| `app/lib/definitions.ts` | Shared types |
| `app/ui/` | Components |
| `docs/` | Requirements, clarifying questions, and decision records (ADRs) |
| `.github/` | Copilot instructions, issue and pull request templates, and the checks workflow |

**The example feature.** Notes (`app/dashboard/notes/`, `app/ui/notes/`, and the Note parts of `app/lib/`) shows the whole pattern: a read in `data.ts`, a Server Action in `actions.ts` that checks who's signed in and validates with Zod, `revalidatePath` after the write, and an accessible form with `useActionState`. Build your first real feature the same way, then delete Notes.

## How we work

- **Backlog:** the product backlog and sprint backlogs live in Trello.
- **One issue, one branch, one pull request.** Use the issue and pull request templates. Every pull request is reviewed by a teammate before it merges; Copilot's review doesn't count as an approval.
- **You first, then Copilot.** Write your own plan, questions, or tasks first, then ask Copilot what you missed. Check AI's work with something that isn't AI: run it, run the checks, and read every line. If you can't explain a line, don't commit it.
- **Decisions** go in `docs/adr/`. **Questions** for the product owner go in `docs/clarifying-questions.md`, with their answers.
- **Copilot reads `.github/copilot-instructions.md`.** Keep it up to date as the project grows.
