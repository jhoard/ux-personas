# Evidence Check

A persona agent can describe a control that was never on the page, or act in a
way its own persona forbids, and the trace will still read like a finding. This
check runs between the persona sessions and the report. Nothing reaches the
Findings section without passing it.

Basis: SUTM (CHI '26 workshop on AI personas, CEUR Vol-4249) put a supervisor
between simulated users and the report, checking constraint compliance,
evidence plausibility, and trace coherence. Against 12 HCI experts on 45
prototypes, hallucinated issues fell from 45% to 0.9%. The check raises
precision. It does not find anything the personas missed.

## What gets checked

Every friction moment and every missing-thing in every trace. Three checks,
in this order.

### 1. Target exists (done by the orchestrator, mechanically)

Each friction moment carries a `[target]` line with the exact visible text of
the element and the `[url]` of the step it happened on.

1. Open that URL in a fresh tab. Never reuse a persona's tab.
2. Read the page's text and its accessible names.
3. Look for the quoted target text.

| Result | Status |
|---|---|
| Text found on that page | `verified` |
| Text not found, and the step was the first on that URL | `unverified: target not found` |
| Text not found, but the step came after interactions on the same URL (a menu opened, a form step advanced) | Replay the trace's earlier steps on that URL, then look again. Found: `verified`. Still not found: `unverified: target not found`. Cannot replay (state depends on a login, a server, or data that changed): `unverifiable: state-dependent` |
| `[target]` is marked `(icon)` with a description instead of text | Confirm an unlabeled interactive element exists on the page. Found: `verified (unlabeled control)`. None: `unverified: target not found` |
| The moment is an `[absent]` claim ("looked for an audit log, found none") | Search the page and its navigation for the thing by its common names. Not present: `verified (absence)`. Present: `unverified: claimed absent, exists at <where>`. This one is still worth keeping, relabeled: the persona did not find something that exists, which is a findability observation, not a missing feature |

Never repair a quote to make it match. A near miss is `unverified`.

### 2. Constraint compliance (done by a checker subagent)

Did the agent act within its own persona? A low-fluency persona that clicked a
bare icon, a keyboard-only persona that clicked anything, a skimmer that quoted
the fourth sentence of a paragraph, a persona that pushed past its stated
patience threshold: each of these means the trace does not represent the
persona, and its findings cannot be attributed to that persona.

Give the checker the persona file, `persona-agent.md`, and the trace. Nothing
else. It runs on a different model family from the persona agent, for the same
reason the `verify` judge does. It returns, per step that matters:
`compliant` or `violation: <rule> at step N, "<quoted trace line>"`.

- A violation before a friction moment taints that moment and everything after
  it in that run: status `out-of-character`.
- A violation after the moment leaves the moment standing.
- A run whose outcome was reached through a violation (the low-patience persona
  completed on a sixth attempt) is reported as `out-of-character` in the run
  summary, and its outcome is not counted.

### 3. Trace coherence (same checker, same call)

Does each step follow from the one before? Flag: a result that describes a page
the previous action could not have produced, a step that refers to something
"seen earlier" that appears in no earlier step, a task declared complete with
no step that completed it. Status: `incoherent at step N`.

## What happens to each status

| Status | In the report |
|---|---|
| `verified`, `verified (absence)`, `verified (unlabeled control)` | Eligible for Findings |
| `unverifiable: state-dependent` | Eligible for Findings, carries the label, counts at half weight |
| `unverified: claimed absent, exists` | Moved to Findings as a findability observation, with where the thing actually is |
| `unverified: target not found` | Not a finding. Listed under Discarded evidence with the quote |
| `out-of-character` | Not a finding. Listed under Discarded evidence with the violated rule |
| `incoherent` | Not a finding. Listed under Discarded evidence |

Discarded evidence is always shown, never deleted. A report that hides what it
threw away cannot be audited, and a rising discard rate is itself a signal that
the persona-agent model or `persona-agent.md` needs attention.

## When a run should be redone

Re-run a persona once, with a fresh agent, when more than half of its friction
moments in a run were discarded, or when its outcome was `out-of-character`.
If the second attempt fails the same way, stop and report it under Technical
notes. Do not keep sampling until a clean run appears: that is choosing the
result.

## Limits of this check

- It confirms that a thing existed and that the persona stayed in character. It
  does not confirm that a real person would have struggled with it.
- Target matching is by visible text. Two controls with the same label on one
  page both satisfy it.
- `[absent]` claims are only as good as the search for the thing. Name the
  terms you searched for in the report.
