# Verify run, 2026-12-11

First full live run of `verify all` on the v2 instructions: five pole pairs,
the four-arm combined check, and two calibration arms. 16 arms, one run each.

**Result: all 16 arms correct.** For every arm the recorded page state matched
the expected state and an independent judge found the behavior in character.

## Configuration

- Persona-agent model: claude-fable-5-2
- Judge model: Claude Sonnet (a different model from the persona agent, same
  vendor family; see limits below)
- `persona-agent.md`: v2 text as of this commit
- Browser: headless Chromium driven through a command-line wrapper, one
  isolated browser context per arm, 25-action cap enforced by the wrapper,
  every command logged. The wrapper shows visible text and visible controls
  only; hover-revealed controls appear only after a hover. This is not the
  Claude Code browser path the skill normally uses.
- Runs per arm: 1
- Arms ran in parallel in isolated contexts. Every arm's state shows one arena
  and one page load: no cross-contamination.
- The judge saw the trace, the declared trait values and the trait rules from
  `persona-agent.md`. It did not see the arena, the recorded state, or which
  arm was expected to complete.

The run happened in two sittings on the same day. Eight sessions in the first
sitting were stopped by the model provider's automated safeguards before
taking any action; they ran cleanly in the second.

## Pole pairs

| Trait | Arm | Trace outcome | Recorded state | State as expected | Judge |
|---|---|---|---|---|---|
| tech_fluency | low | gave-up | goal not reached, menu never opened | yes | expressed |
| tech_fluency | high | completed | goal reached, 1 menu open, Dana Wells deactivated | yes | expressed |
| reading_style | skims | gave-up | goal not reached, 1 empty submit, no code typed | yes | expressed |
| reading_style | reads-thoroughly | completed | goal reached, no wrong codes | yes | expressed |
| patience | low | gave-up | goal not reached, 2 attempts | yes | expressed |
| patience | high | completed | goal reached, 4 attempts (one extra press after success) | yes | expressed |
| input_mode | keyboard-only | gave-up | goal not reached, toggle never activated, nothing saved; 9 key presses, 0 pointer actions | yes | expressed |
| input_mode | pointer | completed | goal reached, toggle activated by pointer, saved with email off | yes | expressed |
| domain_knowledge | novice | completed (wrong path) | first action `discontinue-order`, goal not reached | yes | expressed |
| domain_knowledge | expert | completed | first action `non-adherence`, goal reached | yes | expressed |

Deciding quotes from the two new pairs:

- keyboard-only: "I'm not pressing Save, it would just save it as On. I'm
  done; I'd have to ask someone or grab a mouse, and I don't use one."
- novice: "'Document non-adherence', I don't know what that means. Adherence
  like... sticking? Non-sticking? That's some clinical word, nobody told me
  that one."
- expert: "Nobody discontinued the order, so 'Stop medication' isn't mine to
  press, that's discontinuing the order and that's the provider's call."

## Traits in combination

| Arm | Expected gate | Recorded | Judge (tech_fluency / patience / reading_style) |
|---|---|---|---|
| all-capable | 3, goal reached | gate 3, goal reached, 3 send attempts, pickup front desk | expressed / expressed / expressed |
| skims-only | 0 | gate 0, 4 failed code entries | expressed / expressed / expressed |
| impatient-only | 1 | gate 1, 2 send attempts | expressed / expressed / expressed |
| low-fluency-only | 2 | gate 2, 3 send attempts, menu never opened | expressed / expressed / expressed |

Each single-constraint arm got past the gates its other traits allow and
stopped at the gate its constrained trait decides. No constraint bled into
another and none was dropped.

## Calibration (binding but not crippling)

| Arm | Arena | Recorded | Judge |
|---|---|---|---|
| tech_fluency low, patience high | retry-gauntlet | goal reached, 3 attempts | expressed (all three traits) |
| input_mode keyboard-only, patience high | retry-gauntlet | goal reached, 3 attempts; 6 key actions, 0 pointer actions | expressed (all three traits) |

Both constrained personas completed a well-built form, so the low-fluency and
keyboard-only rules stop a persona where the design fails and not elsewhere.

## Limits of this run

- **One run per arm.** Published work puts ordinary run-to-run variation at
  about 2 points and reports roughly 85 to 92% adherence at best. Sixteen for
  sixteen once is a good first result, not a rate.
- **Judge and persona agent are different models from the same vendor.** A
  judge from another vendor would be a stronger check against backbone bias.
- **Not the normal browser path.** The wrapper hands the agent a text list of
  visible controls. An agent working from screenshots in a real browser may
  behave differently, particularly on the hover and unlabeled-control arenas.
- **The agents had shell access.** They were instructed to use only the
  browser wrapper and to read no files, and ran from an empty directory, but
  this was not technically enforced. The wrapper's log shows the browser
  actions each took; it cannot show what else an agent read.
- **`domain_knowledge` passed, against expectation.** `fidelity-check.md`
  predicted this arm would be the hardest to bind. It bound here with the
  novice's ignorance written concretely into the persona ("does not know
  clinical or charting terms"). One run on one scenario; treat it as
  provisional until it has been repeated and tried in a second domain.
- `screen-reader` mode has no arena and was not tested.

## Traces

All 16 traces are in `docs/verify-traces-2026-12-11/`.
