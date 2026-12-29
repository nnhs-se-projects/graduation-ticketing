# Requirements: [Feature or epic name]

**Team:** [names] · **Product owner:** [name] · **Status:** Draft / Reviewed with product owner / Agreed · **Last updated:** [date]

> **How to use this doc.** Write one for each feature or epic, not for a bug fix or a small change. Your team writes it. Copilot can read it, find gaps, and ask questions, but it doesn't write it for you. When a change to the code changes a requirement, update this doc in the same pull request.
>
> Example lines in *italics* come from the Employability Competencies Journal App. Replace them with your own.

## 0. Current behavior (continuing projects only)

What does last year's app already do for this feature? Read the code, not just the old README. Where they disagree, the code wins.

- *[Example] Students sign in with Google, then see only their own entries (`routes/router.js`, `GET /entries`).*

## 1. Problem and goal

- **Who has the problem, and what do they do today?** *[Example] Students write reflections in a Google Doc, and teachers can't see them by competency.*
- **What does success look like?** Make it something you could check. *[Example] A teacher can see every entry for one competency in under a minute.*

## 2. Users

| User | What they need to do |
| --- | --- |
| *Student* | *Log and edit reflections* |
| *Teacher* | *Review reflections by student and by competency* |

## 3. User stories

Order stories by priority. P1 is the smallest version worth demoing.

### Story 1: [Title] (Priority: P1)

As a [user], I want [action], so that [benefit].

- **Why this priority:** [reason]
- **Independent test:** [how you could demo this story on its own]
- **Acceptance scenarios:**
  1. Given [state], when [action], then [result].
  2. Given [state], when [action], then [result].

*[Example] Story 2: Delete an entry (P2). As a student, I want to delete an entry I wrote by mistake, so that my journal only shows real reflections. Acceptance: Given I'm signed in and viewing my entries, when I click delete on one entry, then it disappears from the list and from the database.*

## 4. Requirements

Every requirement gets an ID: a 2-4 letter prefix for the area, then a number (*ENT-3*). Never reuse or renumber an ID. If a requirement is dropped, mark it **Dropped** and leave it in the table.

- **MUST:** the feature doesn't work without it.
- **SHOULD:** expected, but the feature still works without it.

| ID | Requirement | Level | Source | Story |
| --- | --- | --- | --- | --- |
| *ENT-1* | *A signed-in student MUST be able to delete one of their own entries.* | *MUST* | *Interview, 1/22* | *2* |
| *ENT-2* | *The entries list SHOULD refresh without a full page reload after a delete.* | *SHOULD* | *Team* | *2* |
| | | | | |

**Source** is where the requirement came from: the interview (with the date), the legacy code (with the file), or the team.

## 5. Edge cases

- What happens with no data? Bad input? Someone who isn't signed in?
- *[Example] A student opens the edit link for an entry that was already deleted: show the not-found page.*

## 6. Not in scope (yet)

| Item | Why not now |
| --- | --- |
| *Export entries to CSV* | *Not needed for the first demo; label the issue "next"* |

## 7. Open questions

Mark anything unclear right where it appears: `[NEEDS CLARIFICATION: question]`. Then copy the question to `clarifying-questions.md`.

## Change log

| Date | Change | Pull request |
| --- | --- | --- |
| | First draft | |
