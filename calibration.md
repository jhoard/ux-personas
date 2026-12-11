# Calibration Against Real Sessions

The honest answer to "how far can I trust this?" is a number from your own
work, not a citation. `calibrate` compares a synthetic report with what real
participants did on the same task, and keeps a running record per engagement.

Why it matters: published comparisons disagree widely. One paired study found
92% theme overlap between AI personas and their human counterparts; the same
paper cites another at about 21%. A GenderMag comparison found humans and
agents rated severity alike but found mostly different issues, each catching
what the other missed. The only figure that applies to your client, your
personas, and your model is the one you measure.

## Inputs

1. A synthetic report from `test` (`ux-tests/YYYY-MM-DD-<task>.md`).
2. Notes, transcripts, or recordings-turned-notes from real sessions **on the
   same task and the same version of the design**. If the design changed
   between the two, say so and stop: the comparison is confounded.

Minimum three real sessions. With fewer, write up the comparison but do not
update the ledger and do not quote a rate.

Real participants are identified as P1, P2 and so on. No names, no employers,
nothing that identifies a person goes into the calibration file or the ledger.

## Method

1. **List human-observed problems first, without looking at the synthetic
   report.** One line each, with which participants hit it and a quote or
   observation. Looking at the synthetic findings first makes you see them in
   the human notes.
2. **Match.** For each synthetic finding, decide:
   - `confirmed`: at least one real participant hit the same problem at the
     same place.
   - `partially confirmed`: same place, different problem, or same problem at
     lower severity. Say which.
   - `not reproduced`: no real participant showed it. This is not the same as
     false. Five people do not surface everything. Record it and move on.
3. **List what the synthetic run missed.** Every human-observed problem with no
   synthetic counterpart is `human-only`.
4. **Ask the user to confirm the matching.** Matching is a judgment call and it
   decides the numbers. Show the table and take corrections before anything is
   saved.

## Output

Write `ux-tests/calibration/YYYY-MM-DD-<task-slug>.md`:

```markdown
# Calibration: <task>

**Synthetic report:** <path>
**Real sessions:** N participants (P1..PN), <dates>, <moderated | unmoderated>
**Design version:** <same for both, or "differs: comparison confounded">
**Persona-agent model:** <from the synthetic report>

## Matching

| Synthetic finding | Evidence type | Result | Real participants | Note |
|---|---|---|---|---|
| F1. Deactivate hidden behind hover menu | structural | confirmed | P1, P3, P4 | |
| F2. ... | visual-salience | not reproduced | none | |

## Human-only problems

| Problem | Participants | Why the synthetic run likely missed it |
|---|---|---|

## Counts

| | All | structural | comprehension | visual-salience |
|---|---|---|---|---|
| Synthetic findings | | | | |
| Confirmed | | | | |
| Partially confirmed | | | | |
| Not reproduced | | | | |
| Human-only problems | | | | |

## What to change

<Persona fields that were wrong, rules in persona-agent.md that were too loose
or too tight, kinds of finding to stop trusting on this engagement.>
```

Then append one row to `ux-tests/calibration/ledger.md` (create it with this
header if missing):

```markdown
# Calibration ledger

| Date | Task | Real n | Synthetic findings | Confirmed | Partial | Not reproduced | Human-only | Persona-agent model |
|---|---|---|---|---|---|---|---|---|
```

## The two rates

Computed from the ledger totals, across all rows for the engagement:

- **Confirmed rate** = (confirmed + 0.5 x partial) / synthetic findings.
  "Of what the simulation reported, how much did real people also show."
- **Coverage** = (confirmed + 0.5 x partial) / (confirmed + 0.5 x partial +
  human-only). "Of what real people showed, how much did the simulation
  catch."

Always quote both, always with the counts behind them and the number of real
participants: "confirmed 7 of 11, coverage 7 of 12, from 9 real participants
over 2 studies". Never a bare percentage. With these sample sizes a percentage
implies precision that is not there.

Every subsequent `test` report in the project reads the ledger and prints the
current figures in its header. With no ledger it prints "not calibrated".

## Feeding it back

Calibration is only worth the effort if it changes something:

- A persona field contradicted by real behavior gets corrected in the persona
  file, with the calibration file added to `sources:`. This is the one path by
  which evidence legitimately upgrades a persona.
- A kind of finding that is repeatedly not reproduced on this engagement gets
  named in the report's method notes from then on.
- Human-only problems of one kind (say, trust or pricing reactions) mark the
  edge of what the simulation can see here. Write that edge down in the
  project's `personas/_schema.md` so the next report states it.

## What this does not give you

- Prevalence. Three, five, or nine participants do not tell you how common a
  problem is, and neither does any number of personas.
- Transfer. A rate measured on one client's admin console does not carry to
  another client's checkout.
- A reason to skip real sessions. The ledger exists because real sessions were
  run.
