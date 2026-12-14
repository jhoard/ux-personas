# ux-personas

A Claude Code skill that turns user research and personas into **virtual users** for testing design prototypes.

- **Create personas** from real research (interviews, transcripts, surveys), existing persona docs, or a described audience — every persona stamped with provenance (`research | imported | generated`) and confidence, so speculative personas never masquerade as evidence.
- **Store them portably** — plain Markdown with YAML frontmatter, in a global library (`~/.claude/personas/`) or per-project folders you can hand to a client.
- **Test prototypes** — each persona becomes an isolated agent that drives your prototype in a browser, in character, honoring its tech fluency, patience, reading style, and input mode. Each persona runs three times by default, every cited piece of evidence is checked against the page, and results synthesize into an evidence-weighted findings report with a non-removable limitations footer.
- **Retest and compare** — re-run the same personas after a fix, or against two variants.
- **Calibrate** — score the simulated findings against real sessions and keep a running record per engagement.

## Install (Claude Code)

```bash
git clone https://github.com/jhoard/ux-personas.git
ln -sfn "$(pwd)/ux-personas" ~/.claude/skills/ux-personas
```

Then in Claude Code: `/ux-personas`, or just ask — "create personas from these interview notes", "test this prototype with my personas".

## Commands

| Command | What it does |
|---|---|
| `create` | Build personas from research, existing docs, or a description |
| `list` / `refine` | Browse and edit the persona library |
| `test <url> with <personas> — task "<flow>"` | Run the personas, check the evidence, write the report. Options: `runs N`, `viewport mobile`, `parallel` |
| `retest <prior report> [<url>]` | Same configuration against a changed design. Reports each prior finding as resolved, partial, persists, or moved, plus regressions |
| `compare <A> vs <B> with <personas> — task "<flow>"` | Same personas on two variants. Reports what each persona did on each; never a winner or a percentage |
| `calibrate <report> against <real session notes>` | Matches simulated findings to what real participants did and updates the project ledger |
| `verify [<trait> \| combined \| all]` | Proves the persona fields actually bind |

## Can you trust a finding?

Four things stand between a persona session and a line in the report.

1. **The evidence check.** Every friction moment names the exact control it is about. After the session, that control is looked up on the page. Not there: the moment is discarded. A second model checks that the persona stayed inside its own constraints; a low-fluency persona that clicked a bare icon does not get to report what it found behind it. Discarded evidence is listed in the report, never hidden.
2. **Repeat runs.** Three sessions per persona, each a fresh agent. Findings are reported as "3 of 3 runs" or "1 of 3 runs". An outcome that flips between runs is flagged, not averaged away.
3. **Evidence types.** `structural` (the path does not exist for this persona) ranks highest. `visual-salience` (did not notice something that was there) is reported separately as something to check. Opinions are quoted in their own section and never ranked.
4. **Weighting that does not reward volume.** Research-grounded personas count by confidence. Generated personas count as one voice in total, however many you make.

Reports also tag each finding with a usability heuristic and, where relevant, a WCAG 2.2 *candidate* for a person to confirm.

## Does the simulation actually work?

`/ux-personas verify` answers that. For a trait like `tech_fluency`, it builds two
personas identical except that trait, set to opposing poles, and runs both against a
fixture whose outcome the trait should decide. The fixture records what actually
happened, so whether the goal was reached is read from page state rather than
inferred from the agent's account. A judge on a *different model* then reads each
trace for whether the behavior was in character. Passing requires both arms correct —
which is what separates "the constraint is real" from "the constraint is so tight the
persona can't do anything."

| Trait | Arena | Status |
|---|---|---|
| `tech_fluency` | `buried-action.html` | Verified with personas: 2026-08 (v1), 2026-12-11 (v2) |
| `reading_style` | `body-copy-detail.html` | Verified with personas: 2026-08 (v1), 2026-12-11 (v2) |
| `patience` | `retry-gauntlet.html` | Verified with personas: 2026-08 (v1), 2026-12-11 (v2) |
| `input_mode: keyboard-only` | `keyboard-reach.html` | Verified with personas 2026-12-11 (v2) |
| `domain_knowledge` | `domain-vocabulary.html` | Verified with personas 2026-12-11 (v2) |
| Traits in combination | `combined-gates.html` | Verified with personas 2026-12-11 (v2) |

The 2026-12-11 run covered all sixteen arms (five pairs, the four-arm combined
check, two calibration arms): every arm's recorded page state matched and a judge
on a different model found the behavior in character. It was one run per arm in a
headless browser, so read it as a good first result and not a rate. Details and
limits are in [`docs/verify-run-2026-12-11.md`](docs/verify-run-2026-12-11.md).
`scripts/check-arenas.py` separately confirms the fixtures themselves behave as
designed.

## Want this run on your product?

The engine is free and open. What it cannot ship with is your users: personas
grounded in your own research, and a calibration record that shows how the
simulated findings compare with your real sessions.

JEH3 Incorporated sets up both and runs the first test with your team.

[Book a 30-minute intro call](https://tidycal.com/james.hoard/30-minute-meeting?utm_source=github&utm_medium=referral&utm_campaign=ux-personas)

Built by James Hoard, Principal, JEH3 Incorporated. Design consultancy for
brands and product teams.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Orchestration (the only Claude Code-specific file) |
| `persona-schema.md` | Persona format + validation rules (portable) |
| `persona-agent.md` | Virtual-user standing instructions (portable) |
| `evidence-check.md` | What a trace must pass before it becomes a finding (portable) |
| `report-template.md` | Findings report structure and weighting (portable) |
| `heuristics.md` | Standards tags and evidence types (portable) |
| `fidelity-check.md` | Validation that persona traits actually bind (portable) |
| `comparison.md` | `retest` and `compare` (portable) |
| `calibration.md` | Scoring against real sessions (portable) |
| `starters/` | Per-engagement schema starters: enterprise governance, ecommerce storefront, consumer subscription, multi-generation household |
| `fixtures/` | Sample research, six arenas used by `verify`, and the arena state recorder |
| `scripts/check-arenas.py` | Mechanical self-check for the arenas (needs Playwright) |
| `docs/` | Design spec, implementation plan, and the research basis for v2 |
| `examples/` | A real findings report from the v1 acceptance run. It predates the v2 report format |

Everything except `SKILL.md` is harness-agnostic by design — porting to another agent harness means rewriting only the orchestration page.

## Cost

A default `test` with 4 personas is 12 persona sessions and 12 checker calls, run one after another. Use `runs 1` for a quick look and the default before anything goes to a client.

## Lineage & limitations

Inspired by [UXAgent](https://github.com/neuhai/UXAgent) (CHI 2025). The two-arm
fidelity method — opposing poles, an independent judge, and behavior scored as
expressed *or correctly suppressed* — is adapted from
[MatrAIx](https://arxiv.org/abs/2608.04205) (arXiv:2608.04205), which reports
91.5% adherence over 400 controlled trials. Reading outcomes from page state and
testing traits in combination follow
[AgentPersonaBench](https://arxiv.org/abs/2610.04379). The evidence check follows
the supervisor design in SUTM (CHI '26 workshop on AI personas,
[CEUR Vol-4249](https://ceur-ws.org/Vol-4249/paper4.pdf)). Full list in
[`docs/v2-research-basis.md`](docs/v2-research-basis.md).

Reports name the persona-agent model because persona behavior moves with the
model. Simulated users cannot replace research with real participants — every
report this skill produces says so, non-removably. They are strongest at finding
where a path is missing or hidden for a given kind of user, weaker at what people
notice, and weakest at what people think, want, or would pay for.
