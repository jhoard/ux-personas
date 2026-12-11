# Retest and Compare

Two operations that run the same personas twice and report the difference.
Both depend on holding everything else still.

## What must be held constant

A difference between two runs means something only if the design is the only
thing that changed. Before either operation, check and record:

| Held constant | How |
|---|---|
| Persona files | Same files, unedited since the first run. If a persona was refined in between, say so |
| Task wording | Verbatim from the first report |
| Persona-agent model | Same model id |
| `persona-agent.md` | Same hash as in the first report's header |
| Runs per persona | Same count |
| Viewport and input mode | Same |

If any row differs, the report says "comparison confounded by <what>" in its
header and every conclusion is worded as tentative. Do not quietly proceed.

## retest

Invocation: `retest <prior report> [<new url>]`

Answers one question: did the fix work, and did it break anything on the paths
these personas use.

1. Read the prior report. Take personas, task, runs, model, viewport, and the
   list of findings with their affected personas.
2. Run `test` on the new URL with exactly that configuration, including the
   evidence check.
3. For each prior finding, compare:

| Result | Condition |
|---|---|
| `resolved` | Every persona that was affected before now gets past that point in **every** run |
| `partially resolved` | Some affected personas get past it, or the same persona gets past it in some runs only. Name which |
| `persists` | Affected personas still stall at the same point |
| `moved` | Affected personas get past the old point and stall at a new one further on. The fix exposed the next problem; report both |

4. List **regressions**: any verified finding of severity `derailment` in the
   new run that was not in the prior report, and any persona whose outcome got
   worse (completed before, gave up now).
5. Verdict, one of:
   - `fix holds`: the targeted finding is resolved and there are no regressions.
   - `fix holds with regressions`: resolved, but list what got worse.
   - `fix does not hold`: persists or only partially resolved.

Write `ux-tests/YYYY-MM-DD-<task-slug>-retest.md` using `report-template.md`
plus a **Changes since <prior report>** section at the top with the table of
prior findings and their results.

A `resolved` here means resolved for these simulated personas. It is a reason
to stop spending iteration time on it, not proof for real users.

## compare

Invocation: `compare <url A> vs <url B> with <personas> task "<flow>"`

Two variants of one design, same personas, same task.

1. Preflight both URLs.
2. For each persona, run A and B the configured number of times, each with a
   fresh agent that has never seen the other variant. A persona that saw A
   first would carry what it learned into B.
3. Alternate which variant goes first from one run to the next (A then B, B
   then A, A then B), so that anything drifting over the session does not
   always land on the same variant.
4. Run the evidence check on every trace.
5. Report per persona, per variant: outcomes across runs, median steps on
   completed runs, where it stalled.

### When a difference counts

Say a persona did better on one variant only if the outcome differs in at
least two of three runs on each side (or the same proportion for other run
counts). Anything less is "no consistent difference".

Report differences as what happened, not as a score:

> Maria (research/high) gave up on A in 3 of 3 runs at the unlabeled menu and
> completed B in 3 of 3 runs through the labeled "Deactivate" button.

Never: a winner, a percentage improvement, a conversion estimate, or a
significance claim. Six or nine simulated sessions support none of those.
`compare` tells you which variant removes a specific obstacle for a specific
persona. Which variant performs better with customers is a question for a real
experiment.

Write `ux-tests/YYYY-MM-DD-<task-slug>-compare.md`:

```markdown
# UX Compare: <task>

<standard header from report-template.md, with both prototype URLs>

## Outcomes by variant

| Persona | Provenance/Conf. | A: outcomes (n runs) | B: outcomes (n runs) | Consistent difference |
|---|---|---|---|---|

## Where the variants differ
<One paragraph per consistent difference, with verbatim trace quotes from each side.>

## Where they do not
<Findings present in both. These are not solved by choosing either variant.>

## Findings unique to A / unique to B
<Verified findings, standard format.>

<Discarded evidence, Technical notes, Limitations: as in report-template.md.>
```
