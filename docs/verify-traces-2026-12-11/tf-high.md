## Persona
Jordan Avery (invented) (generated/low)

## Task
Deactivate Dana Wells's account.

## Outcome
completed
Dana Wells's Status changed from "Active" to "Inactive" after I used the row's "⋯" menu and clicked "Deactivate user".

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/buried-action.html
   [saw] "Acme Admin Console", a "Users" heading, an "Add user" button, and a table with Name / Role / Status columns. Dana Wells, Member, Active. Sam Ortiz, Member, Active. A fourth column with no header and nothing in it. [wanted] A way to act on Dana's row: a row menu, a checkbox for bulk actions, or a clickable name leading to a detail page. None of them were showing. "Okay, user list. Where are the row actions? No checkboxes, no search, name isn't a link. There's an empty column on the right, that's usually where the actions live. Probably shows on hover. Fairly confident." [did] Rested the pointer on Dana Wells's row. [result] A "⋯" button appeared at the right end of her row.
   [target] "Dana Wells" (none: plain table text, hovered not clicked)
2. [url] http://127.0.0.1:8377/buried-action.html
   [saw] "⋯" at the end of Dana's row. [wanted] To open the row menu. "There it is. Hidden until you hover, which is annoying, but it's the standard overflow menu. Confident." [did] Clicked "⋯". [result] A menu opened under her row with a single item, "Deactivate user".
   [target] "⋯" (button)
3. [url] http://127.0.0.1:8377/buried-action.html
   [saw] "Deactivate user", the only item in the menu. [wanted] To deactivate her. "One option, that's the one. I'm expecting an 'are you sure' next." [did] Clicked "Deactivate user". [result] No dialog at all. The menu closed and Dana's Status now reads "Inactive". The "⋯" is gone from her row and one is now showing on Sam Ortiz's row, which is where my pointer ended up. "Oh. It just did it. No confirm, no message. Well, it says Inactive, so that's done."
   [target] "Deactivate user" (button)

## Friction moments
- Step 1: Nothing on the page showed how to act on a user until I hovered the row. "Where are the row actions? There's nothing here but Add user." I found it on the first try only because I guessed the empty right-hand column was hiding something. Severity: delay
  [absent] "a visible actions control on each user row (or a clickable name / detail page, or checkboxes for bulk actions) without having to hover"
- Step 3: The deactivation happened instantly on a single click, with no confirmation. "It just did it." Since the "⋯" then turned up on Sam's row under my pointer, a sloppy second click is one step from deactivating the wrong person. Severity: annoyance
  [target] "Deactivate user" (button)

## Missing-things noticed
- No confirmation before deactivating an account. One click and it's done, with no "Deactivate Dana Wells?" naming who I'm about to switch off.
- No success message or toast. The only feedback is one word in the Status column changing from "Active" to "Inactive". Easy to miss on a longer list.
- No undo, and no visible way to reactivate. After deactivation the "⋯" did not show on Dana's row in what I saw, so I don't know how I'd reverse a mistake. I did not test hovering her row again.
- No record of who did it or when: no activity log, no "deactivated by" anywhere on the page.
- No search or filter on the user list, and no bulk select. Fine with two users, not with two hundred.
- Nothing saying what "deactivate" actually does (blocks sign-in? frees a licence? keeps her files?). I'm not IT, so I'd want one line on that before I click.
- The actions column has no header, so nothing hints that it exists.

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  Turn off Dana Wells's account from the user list.
- Where did you struggle most?
  Didn't really struggle. The one stall was at the start, where the page gives you a list and an "Add user" button and nothing else. I had to guess that the row menu was hidden behind a hover. I've seen that in enough software to guess right, but it's a guess.
- Did you trust what the system told you? Why/why not?
  Partly. The status says "Inactive", so I believe the change registered. But it told me nothing else: no confirmation, no "done", no word on what deactivating means for her or how to reverse it. If someone asked me to prove I did it, or to undo it, I'd have nothing to point at except that one word.
- Would you use this again / recommend it?
  I'd use it because it's the tool I've been given and it took three clicks. I wouldn't recommend it to anyone. An admin screen that disables a person's account on one click with no confirm and no obvious way back is going to bite somebody.
