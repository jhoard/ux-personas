# Findings Report Template

Reports are written to `<project>/ux-tests/YYYY-MM-DD-<task-slug>.md`.
Plain Markdown: committable, diffable across design iterations, portable into
client deliverables. Populate every section; write "None observed" rather than
omitting a section.

Companion files: `evidence-check.md` (what may enter Findings),
`heuristics.md` (tags and evidence types), `calibration.md` (the calibration
line in the header).

## Required structure

```markdown
# UX Test: <task, in one line>

**Date:** YYYY-MM-DD
**Prototype:** <url or path>
**Task given to participants:** <verbatim>
**Personas:** N (breakdown by provenance, e.g. "2 research/high, 1 generated/low")
**Runs per persona:** <n> (sequential | parallel in isolated contexts)
**Viewport / input:** <desktop 1280x800 | mobile 390x844> / <pointer | touch | keyboard-only | screen-reader proxy>
**Persona-agent model:** <model id that played the personas>
**Checker model:** <model id that ran the evidence check>
**Synthesis model:** <model id that wrote this report>
**persona-agent.md:** <first 12 characters of its sha256>
**Last fidelity check:** <YYYY-MM-DD, traits verified, or "not run">
**Calibration:** <"confirmed 7 of 11, coverage 7 of 12, from 9 real participants over 2 studies", or "not calibrated">

## Run summary

| Persona | Provenance/Conf. | Outcomes across runs | Median steps (completed) | Stalled at |
|---|---|---|---|---|
| Raj | research/high | completed 3/3 | 6 | n/a |
| Maria | research/high | gave-up 3/3 | n/a | Finding session revocation |
| Lee | generated/low | completed 2/3, gave-up 1/3 | 9 | Run 2: confirmation step |

<If any persona is generated/low, add one sentence here noting which findings
rest on speculative personas. If any persona's outcome differed between runs,
say so here: an outcome that flips is not yet a result.>

## Findings (ranked by evidence weight)

Only verified, in-character, behavioral evidence of type `structural` or
`comprehension` appears here. See "How weight is computed" below.

### F1. <finding title>
**Affected:** Maria 3/3 runs, Raj 2/3 runs, Lee 1/3 runs (weight 6.0)
**Evidence type:** structural | comprehension
**Verification:** verified | unverifiable: state-dependent | findability (claimed absent, exists at <where>)
**Tags:** H6 Recognition rather than recall; WCAG 2.2 candidate: 2.1.1 Keyboard
**Stability:** stable | unstable (seen in a minority of runs for every affected persona)
**Evidence:**
- Raj (research/high), run 1, step 4: "I expected this on the user detail page like
  Okta. Checked there twice before trying Security."
- Maria (research/high), run 2, step 9: "..."
**Severity:** annoyance | delay | derailment

## Observations to check (visual salience)

Things a persona did not notice although they were present. Simulated users are
a poor guide to where people look, so these are prompts for a human check, not
results. Same format as a finding, unranked, no weight.

## Divergences

Where personas behaved differently and why that is informative. ("Raj
completed in 6 steps via search; Maria never discovered search exists. The
nav is the only path for low-fluency users and it is failing them.")

## Expert-lens findings

Governance/trust observations from high-fluency personas: missing audit
trails, absent confirmations, convention violations. Kept separate from
usability friction because they route to different fixes. Each one carries its
verification status; an `[absent]` claim the evidence check found to exist
moves to Findings as a findability item.

## Stated attitudes (not evidence, not ranked)

In-character opinions from the debriefs: trust, satisfaction, whether they
would use it again. Quote them verbatim with persona attribution. Do not count
them, average them, or let them raise or lower any finding above. Simulated
users agree too readily and understate frustration.

## Discarded evidence

Everything the evidence check threw out, with the reason: target not found,
out-of-character (name the rule), incoherent. Include the quote. If nothing
was discarded, write "None discarded". State the totals: "4 of 31 friction
moments discarded".

## Method provenance

<One line naming the persona-agent model, the checker model, and the number of
runs. If the persona-agent model shares a family with the synthesis model, add:
"The same model family played the personas and wrote this synthesis. Findings
are subject to backbone bias, where a model grades its own performance." Omit
that sentence only when the families genuinely differ. If the checker shares a
family with the persona agent, say that too.>

## Technical notes

Any `incomplete (technical)` runs and why, any persona re-run after a failed
evidence check, any fallback (viewport could not be set, parallel runs fell
back to sequential). These are harness problems, not design findings. Say so
explicitly.

## Limitations of this method

This report was produced by LLM-simulated users, not human participants.
Simulated users cannot experience real emotion, produce genuinely novel
behavior, or represent statistical prevalence — persona counts here imply
nothing about population frequency. Findings marked as resting on
generated/low-confidence personas are speculative. Opinions and satisfaction
statements from simulated users are the least reliable part of this report.
Before making expensive or irreversible design decisions based on any finding
above, validate it with real participants.
```

## How weight is computed

Weight orders the Findings section. It is not a score and has no meaning
outside this report.

1. **Research and imported personas** each contribute their confidence weight
   (high = 3, medium = 2, low = 1) multiplied by the share of their runs in
   which the finding appeared. Maria (research/high) in 3 of 3 runs adds 3.0;
   Raj (research/high) in 2 of 3 runs adds 2.0.
2. **Generated personas contribute at most 1.0 in total**, however many of
   them were affected: take the highest run share among them. Three generated
   personas all hitting the same wall add 1.0, not 3.0. They were written by
   one model from one description and tend to agree with each other far more
   than real people do, so they are one voice, not three.
3. A finding whose verification is `unverifiable: state-dependent` counts at
   half its weight.
4. Round to one decimal. Ties rank by severity, then by number of
   research-grounded personas affected.
5. A finding is `unstable` when no affected persona showed it in a majority of
   its runs. Unstable findings stay in the ranked list at their computed
   weight, with the label. Do not drop them and do not promote them.

## Rules

1. The "Limitations of this method" section is non-removable and its text is
   fixed verbatim. It appears in every report, including client deliverables.
2. Never smooth quotes: evidence lines quote the trace think-aloud verbatim.
3. Never imply statistical significance. "3 of 4 personas" is evidence weight,
   not prevalence. Run counts are stability, not sample size.
4. `gave-up` outcomes are findings; `incomplete (technical)` outcomes are not
   and never appear in the Findings section.
5. Carry `(invented)` display-name markers from persona files into the report's
   run summary table, so invented names are never mistaken for real participants.
6. Model provenance is recorded from what was actually dispatched, never from
   memory or assumption. Persona behavior moves with the model, so a report
   without it cannot be reproduced or compared against a later run.
7. State the backbone-bias line whenever the persona-agent and synthesis models
   share a family. It is a real limit on the finding, not boilerplate.
8. Nothing enters Findings, Observations to check, or Expert-lens findings
   without a verification status from `evidence-check.md`.
9. Attitudinal content never ranks and never changes a finding's weight or
   severity. A persona saying "this was fine" does not soften a derailment the
   trace shows.
10. Discarded evidence is always listed. A report with no Discarded evidence
    section is incomplete.
11. Tags follow `heuristics.md`. WCAG tags are always written as candidates.
12. The calibration line is read from `ux-tests/calibration/ledger.md` at
    report time. Never carry a figure over from an earlier report or another
    project.
