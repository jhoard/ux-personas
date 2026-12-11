# Standards Tags

Every finding in a report carries one or two tags from this file. A tag routes
the finding to the right fix and the right owner. It is a pointer for a person
to confirm, never an audit result.

## Rules

1. Tag from the evidence, not from the title. If no tag fits, write
   `untagged` rather than forcing one.
2. At most two heuristic tags per finding. A finding that needs four tags is
   usually two findings.
3. A WCAG tag is a **candidate**. Write it as `WCAG 2.2 candidate: 2.1.1
   Keyboard`. This skill does not measure contrast ratios, target sizes, or
   markup conformance. Only a proper accessibility review confirms or clears a
   success criterion.
4. Never write "passes" or "conforms" for anything in this file.

## Usability heuristics (Nielsen's ten)

Short codes for the report, with what each one covers in this skill's terms.

| Code | Heuristic | Typical trace evidence |
|---|---|---|
| H1 | Visibility of system status | Persona unsure whether an action worked; no confirmation, no progress |
| H2 | Match between system and the real world | Jargon the persona did not understand; domain term misused |
| H3 | User control and freedom | No undo, no cancel, no way back out of a step |
| H4 | Consistency and standards | Convention violated; "in Okta this is on the user page" |
| H5 | Error prevention | Irreversible action with no confirmation; easy to trigger by accident |
| H6 | Recognition rather than recall | Action hidden behind hover, icon, or memory of a prior screen |
| H7 | Flexibility and efficiency of use | No bulk action, no search, no shortcut for a frequent task |
| H8 | Aesthetic and minimalist design | Needed information buried in body copy or lost in clutter |
| H9 | Help users recognize, diagnose, and recover from errors | Error message that did not say what went wrong or what to do |
| H10 | Help and documentation | Persona looked for guidance and found none, or found it too late |

## WCAG 2.2 candidates most often raised by traces

Only the criteria a behavioral trace can plausibly point at. Anything else
needs tooling or an expert.

| Criterion | Raised when |
|---|---|
| 1.1.1 Non-text Content | A `screen-reader` persona met a control with no name |
| 1.3.1 Info and Relationships | Structure visible on screen was not available to a `screen-reader` persona |
| 1.4.3 Contrast (Minimum) | A persona with a stated vision constraint said text was hard to read. Candidate only; measure it |
| 1.4.4 Resize Text | A persona who zooms reported clipped or overlapping content |
| 2.1.1 Keyboard | A `keyboard-only` persona could not reach or operate a control |
| 2.4.3 Focus Order | A `keyboard-only` persona reported focus jumping in an order that made no sense |
| 2.4.6 Headings and Labels | A scanning persona could not tell sections or fields apart from their labels |
| 2.4.7 Focus Visible | A `keyboard-only` persona could not tell where focus was |
| 2.5.8 Target Size (Minimum) | A `touch` persona or one with a motor constraint mis-tapped. Candidate only; measure it |
| 3.3.1 Error Identification | An error occurred and the persona could not tell which field or what was wrong |
| 3.3.2 Labels or Instructions | A field's expected input was not stated where the persona could find it |
| 4.1.2 Name, Role, Value | A custom control exposed no role or state to a `screen-reader` persona |

## Evidence types

Separate from the tags above, every finding states what kind of evidence it
rests on. The types are ordered by how far simulated users can be trusted.

| Type | Meaning | Trust |
|---|---|---|
| `structural` | The path does not exist for this persona: no labeled control, action only behind hover, step unreachable by keyboard, required information absent | Highest. The page either has the thing or it does not |
| `comprehension` | The persona misread or did not understand a label, term, or message | Moderate. Models read better than most people, so these are under-reported, not over-reported |
| `visual-salience` | The persona did not notice something that was present | Low. Where a model "looks" is a poor match for where people look. Treat as a prompt to check, not a result |
| `attitudinal` | An opinion, a satisfaction statement, a stated intention | Lowest. Never ranked. Reported separately |

Why the order: in twelve first-click tests against 3,431 real participants,
model click distributions differed significantly in 53% of tasks, and adding
personas did not help (arXiv 2605.18302). In a paired usability study, AI
personas matched humans on themes but understated cognitive load and
frustration (doi 10.1145/3788149.3788233).
