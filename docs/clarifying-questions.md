# Clarifying Questions: [Project, feature, or epic name]

**Product owner:** [name] · **Interview date:** [date]

> **How to use this doc.**
> 1. **Write your summary and assumptions first** (the next section). Then **draft with Copilot**: open Chat in Plan or Ask mode with this file open, and use the prompt below. For continuing projects, it reads your code too.
> 2. **Edit as a team.** Keep the questions that change what you build. Cut the rest, and add your own.
> 3. **Bring it to the interview.** It becomes your interview script (see "Preparing for the interview" in the Sprint 1 Planning Meeting doc).
> 4. **Fold the answers back in.** Record each answer here, with the date, and update the stories in Trello (or `requirements.md`, for a feature that has one).
>
> Every question states an **assumption**: what you'll build if nobody answers. That way, a "yes" is quick, and a "no" tells you exactly what to change.

**Prompt for Copilot:**

```
Read docs/clarifying-questions.md (our project summary and assumptions) and
the code in this repository, if there is any. List up to 10 questions our
product owner must answer before we plan our first sprint. For each question,
state the assumption you would make if no one answers. Group the questions by
the decision they unblock. Don't write or change any code.
```

For a later feature, swap the first line for the feature's stories or `docs/requirements.md`, and "plan our first sprint" for "build this feature."

---

## Project summary

**What the app does (or will do), and who uses it:**

**What "working" looks like to the people who use it:**

**Assumptions** (what we believe but haven't confirmed):

- 
- 

---

## A. [The decision this group unblocks]

**A1. [Question]**

- *Assumed:* [what we'll build if no one answers]
- *Answer* ([name], [date]):
- *Changed:* [stories or requirement IDs, or "none"]

**A2. [Question]**

- *Assumed:*
- *Answer:*
- *Changed:*

## B. [The decision this group unblocks]

**B1. [Question]**

- *Assumed:*
- *Answer:*
- *Changed:*

---

## Example (from the journal app)

### A. Who can delete entries

**A1. Can a teacher delete a student's entry, or only the student who wrote it?**

- *Assumed:* only the student who wrote it.
- *Answer* (product owner, 1/22): Only the student. Teachers can flag an entry for the student to fix, but not delete it.
- *Changed:* ENT-1 (unchanged, confirmed); added ENT-4 (a teacher SHOULD be able to flag an entry).

**A2. Should a deleted entry be gone for good, or can it be restored?**

- *Assumed:* gone for good, with a confirmation step first.
- *Answer* (product owner, 1/22): Confirmation is enough; no restore needed.
- *Changed:* none.

*This format comes from SPOT v6 (`docs/spec/14-clarifying-questions.md`), where the AI wrote the questions and the maintainer answered every one.*
