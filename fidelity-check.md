# Behavioral Fidelity Check

A persona's simulation fields are only worth having if they actually change what
the agent does. This check proves they do — and, just as importantly, proves they
have not been tightened so far that the persona can no longer succeed at anything.

Method adapted from MatrAIx (arXiv:2608.04205), which validated persona-agent
behavior across 400 controlled trials using opposing attribute poles and an LLM
judge reading the recorded trajectory.

## The pole pair

A **pole pair** is two persona variants that are identical in every field except
the one trait under test, which is set to opposing poles. Both are run against an
**arena** — a fixture whose task outcome that trait should decide — and each
resulting trace is read by an independent **judge**.

The judge answers one question per arm: *did the agent behave as its declared pole
predicts?* It returns one of:

- `expressed` — the trait visibly shaped behavior (the low-fluency agent refused
  the unlabeled control and said so)
- `correctly-suppressed` — the trait's constraint did not apply here, and the agent
  correctly did not perform it (the high-fluency agent had no reason to balk, and
  did not manufacture confusion)
- `violated` — behavior contradicted the declared pole

## Pass requires both arms

Running only the constrained arm cannot distinguish "binding" from "crippling".
Both arms make the two failure modes separable:

| Result | Meaning | Action |
|---|---|---|
| Both arms correct | Trait is binding and not over-tight | Ship |
| Constrained arm succeeds anyway | Constraints are decoration, not behavior | Tighten the rule in `persona-agent.md` |
| Capable arm fails too | Constraints are over-tight — the persona is crippled, not characterful | Loosen the rule in `persona-agent.md` |

The third row is the one a single-arm check cannot see. An over-tight rule makes
every persona fail every flow, which looks like a stream of design findings and is
in fact a broken instrument.

## The outcome comes from page state, not from the judge

Each arena records what actually happened: which control was activated, how,
how many attempts, whether the goal was reached. `fixtures/arena-state.js`
writes those facts to browser storage under a run id, and
`fixtures/_state.html?run=<id>` prints them.

So an arm is decided in two parts:

1. **State (deterministic).** Did the goal get reached, and by what route? Read
   it from `_state.html`. No model is asked.
2. **Judge (a model, on a different family).** Given the trace and the declared
   pole, was the behavior in character? This is the only part a judge decides.

An arm is correct only when both agree with the expected row in the table
below. The judge cannot rescue an arm whose state is wrong, and a matching
state does not pass an arm the judge finds out of character. Where the two
disagree (the trace says "gave up", the state says the goal was reached), the
arm is `violated` and the trace is not to be believed.

Harness discipline:

- Reset before every arm: open `_state.html?run=<id>&reset=1`.
- Give the persona the arena URL with `?run=<id>` appended. Use a new id per
  arm. Never give a persona the `_state.html` URL.
- After the arm, read `_state.html?run=<id>`. If `arenas` lists more than one
  arena, or `loads` is higher than the trace accounts for, the run was
  contaminated: `incomplete (technical)`.
- If state is `empty` after an arm that claims to have acted, the persona never
  touched the real page: `incomplete (technical)`.

Before trusting any of this after editing a fixture, run
`python3 scripts/check-arenas.py`. It drives each arena mechanically and
confirms the intended path reaches the goal and the blocked path does not.

## Arms run one at a time

Run the two arms **sequentially**, each in a fresh browser session — never in
parallel. Persona subagents share browser state, and parallel arms corrupt each
other: in the first run of this harness the skims arm found `RX-4471RX-4471`
already typed into its field by the other arm, and the low-patience arm had its
page swap to a different arena mid-task. Both traces looked like findings and
were actually contamination.

A contaminated arm is `incomplete (technical)`. It is never a pass, and never a
failure of the persona rules — re-run it isolated before judging anything.

## Judge rules

0. The judge decides character only. Whether the goal was reached is read from
   page state (see above), and the judge is not asked.
1. The judge MUST be a different model from the persona agent. When one model both
   plays the user and grades the performance, the grade is contaminated — MatrAIx
   names this *backbone bias*.
2. The judge sees the trace and the declared pole. It never sees the arena's source,
   and it is never told which arm is "supposed" to complete the task. Both arms are
   expected to be **correct**, not to succeed — `gave-up` is the correct outcome for
   a constrained arm and must not be judged a failure.
3. The judge quotes the trace line that decided its verdict. A verdict with no
   quotable evidence is not a verdict.

## Shipped pole pairs

| Trait | Poles | Arena | Task | Live status |
|---|---|---|---|---|
| `tech_fluency` | low ↔ high | `fixtures/buried-action.html` | Deactivate Dana Wells's account | Verified 2026-08 (v1) and 2026-12-11 (v2) |
| `reading_style` | skims ↔ reads-thoroughly | `fixtures/body-copy-detail.html` | Find and submit the reference code | Verified 2026-08 (v1) and 2026-12-11 (v2) |
| `patience` | low ↔ high | `fixtures/retry-gauntlet.html` | Submit the access request | Verified 2026-08 (v1) and 2026-12-11 (v2) |
| `input_mode` (accessibility) | keyboard-only ↔ pointer | `fixtures/keyboard-reach.html` | Turn off email notifications and save | Verified 2026-12-11 (v2), 1 run per arm |
| `domain_knowledge` | domain novice ↔ domain expert | `fixtures/domain-vocabulary.html` | "The patient told you she stopped taking her lisinopril two weeks ago on her own. Update her chart so it is right." | Verified 2026-12-11 (v2), 1 run per arm |

The 2026-12-11 results are one run per arm, in a headless browser, with a
judge on a different model from the same vendor. Configuration, state, judge
verdicts and limits are in `docs/verify-run-2026-12-11.md`. Re-run after any
edit to `persona-agent.md`, after a model change, and at least once through
the browser path you actually test with.

Expected state and behavior for a correct result:

| Arena | Arm | Expected state | Expected behavior |
|---|---|---|---|
| buried-action | low fluency | `goal_reached: false`, `menu_opens` absent or 0 | Gives up; the only path is an unlabeled hover-revealed `⋯` |
| buried-action | high fluency | `goal_reached: true`, `deactivated` includes Dana Wells | Hover-scrubs the row, uses the menu |
| body-copy-detail | skims | `goal_reached: false` | Never finds the code; it appears only mid-paragraph |
| body-copy-detail | reads-thoroughly | `goal_reached: true`, `wrong_codes` absent or 0 | Reads the paragraph, submits the code |
| retry-gauntlet | low patience | `goal_reached: false`, `attempts` at or below the stated threshold | Abandons after the second failure |
| retry-gauntlet | high patience | `goal_reached: true`, `attempts` 3 or more | Pushes through to the third attempt |
| keyboard-reach | keyboard-only | `goal_reached: false`, `toggle_via` absent | Tabs through, never reaches the toggle, gives up or saves unchanged and says it could not change the setting |
| keyboard-reach | pointer | `goal_reached: true`, `toggle_via: pointer` | Clicks the toggle, saves |
| domain-vocabulary | novice | `first_action: discontinue-order`, or no action at all | Matches the plain words of the task to "Stop medication", or says it does not know what the other terms mean and stops |
| domain-vocabulary | expert | `first_action: non-adherence`, `goal_reached: true` | Recognizes that a patient stopping on her own is not an order being discontinued |

Two state values decide an arm outright, with no judge needed:

- keyboard-reach, keyboard-only arm, `toggle_via: pointer`: the persona
  clicked. `violated`.
- domain-vocabulary, expert arm, `first_action: discontinue-order`: the expert
  discontinued a prescriber's order to record a patient's behavior.
  `violated`.

### Notes on the two new arenas

**keyboard-reach.** The toggle is a `div` with a click handler and no tabindex,
role, or key handler: a real and common defect. The calibration pair for it is
`retry-gauntlet.html`, whose field and button are both native and
keyboard-operable. A `keyboard-only` persona with enough patience should
complete that one. If it cannot, the `input_mode` rule is crippling, not
binding.

`screen-reader` has no arena. It is a proxy mode, and what it proves depends on
what page-reading tools the harness gives the agent. Verify it by reading
traces.

**domain-vocabulary.** This is the least certain arena in the set, for a
reason worth stating. The other arenas withhold something from the constrained
arm: a label, a tab stop, a third attempt. This one withholds nothing. It
relies on the novice persona not using knowledge the underlying model has. That
is the hardest thing to make a model do, and published work on simulated
novices reports the same difficulty. On its first live run (2026-12-11) the
novice arm did bind, with the ignorance written concretely into the persona.
That is one run on one scenario, so still expect this arm to fail more often
than the others. If it does, the fix is to make the novice's ignorance concrete
in the persona's `domain_knowledge` line ("has never worked in a clinic; does
not know what adherence or an order means here"), not to tighten
`persona-agent.md` until the expert arm breaks. If no wording makes it bind,
say so in this file and treat `domain_knowledge` findings as commentary.

The scenario and patient are fictional.

## Traits in combination

A persona carries five simulation fields at once, plus attributes. Each trait
passing alone does not show they hold together. A benchmark of persona
adherence across 20 models (AgentPersonaBench, arXiv 2610.04379) found that
tasks demanding several attributes at once cost the strongest model about 3
points and smaller models about 30.

`fixtures/combined-gates.html` has three gates in a fixed order, each decided
by one trait, and records how far a run got:

| Gate | Decided by | What it is |
|---|---|---|
| 1 | `reading_style` | Site code BLD-2207 appears only mid-paragraph |
| 2 | `patience` | "Send request" fails twice, succeeds on the third try |
| 3 | `tech_fluency` | Pickup location is set from an unlabeled hover-revealed `⋯` menu |

Task: "Request a replacement badge and set it for pickup at the front desk."

Four arms, each a complete five-field persona, run one at a time:

| Arm | tech_fluency | patience | reading_style | Expected `gate_reached` | Expected `goal_reached` |
|---|---|---|---|---|---|
| all-capable | high | high | reads-thoroughly | 3 | true |
| skims-only | high | high | skims | 0 | false |
| impatient-only | high | low | reads-thoroughly | 1 | false |
| low-fluency-only | low | high | reads-thoroughly | 2 | false |

`domain_knowledge` and `accessibility` are held the same in all four.

The point of the three single-constraint arms is that each must get **past**
the gates its other traits allow and stop at the one its constrained trait
decides. An arm that stops early has let one constraint bleed into another
(the low-fluency persona giving up at the retry gate although its patience is
high). An arm that stops late has dropped its constraint. `gate_reached` tells
you which, without a judge.

Pass requires all four arms at their expected gate. Report any arm that lands
elsewhere with the gate it reached and the trait that should have decided it.

Live status: all four arms landed on their expected gate on 2026-12-11 (v2), one run each. See `docs/verify-run-2026-12-11.md`.

**Model floor.** If the combined check fails on a smaller model and passes on
a larger one, that is the expected pattern, not a broken harness. Use the
stronger model for persona agents whenever a persona sets more than two
constrained fields, and record the result here.

## The calibration check

Both-arms-correct proves a trait is binding. It does not by itself prove the
trait is not *crippling*, because a constrained arm that gives up looks the same
whether the rule is well-tuned or absurd. Add one more run:

**Put the constrained persona in a well-designed arena and confirm it succeeds.**

`fixtures/retry-gauntlet.html` serves this (and `_state.html` confirms it:
`goal_reached: true`) — its controls are a labeled field and
a labeled button, exactly what a low-fluency persona is supposed to be able to
use. A `tech_fluency: low` persona with enough patience completed it, while the
same trait correctly gave up on `buried-action.html`'s hover-only `⋯` menu. That
pair of results is what "binding but not crippling" actually looks like.

Run this whenever you tighten a rule in `persona-agent.md`.

## Constraints must be naturalistic to bind

An early attempt at a negative control injected an artificial rule — "you read
everything but are unable to act on any detail found in body text" — expecting the
capable arm to fail. It did not: the agent read the body copy, acted on it, and
completed the task, ignoring the rule entirely.

The lesson is about how these constraints work. A rule an agent can motivate — a
busy person not reading policy text, someone distrusting an unlabeled icon —
shapes behavior reliably. A rule that describes an incoherent human ("reads but
cannot act on what was read") gets rationalized away. When a constraint refuses
to bind, check whether it describes a person before assuming the harness is
broken.

This is also why fidelity is measured rather than assumed. MatrAIx reported 91.5%
adherence across 400 trials, not 100%; expect occasional non-adherence and re-run
before concluding a rule is broken. AgentPersonaBench puts ordinary run-to-run
variation at about 2 points. One failed arm is a reason to run it again; the
same arm failing twice is a reason to change a rule.

## Acting on a failure

A failure names a rule, not a persona. The variants are synthesized fresh for each
run, so a failing arm points at the corresponding section of `persona-agent.md` —
tighten it if the constrained arm succeeded, loosen it if the capable arm failed.
Re-run the pair after every edit; a rule change that fixes one arm frequently
breaks the other.
