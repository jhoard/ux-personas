# Changelog

## 2.0.0 (2026-12-11)

Based on a review of work published through early December 2026. Sources and
reasoning in `docs/v2-research-basis.md`.

### Trust

- **Evidence check** (`evidence-check.md`). Every friction moment names its
  target; the target is looked up on the page after the session. A checker on a
  different model family reviews constraint compliance and trace coherence.
  Failed evidence is listed under Discarded evidence, never dropped silently.
- **Repeat runs.** `test` runs each persona 3 times by default (`runs N`).
  Findings report the share of runs they appeared in.
- **Sequential by default.** `test` previously defaulted to parallel sessions
  while `fidelity-check.md` documented that parallel sessions contaminate each
  other. Parallel is now opt-in and requires isolated browser contexts.
- **Outcomes from page state.** Arenas record what happened
  (`fixtures/arena-state.js`, `fixtures/_state.html`). `verify` reads whether
  the goal was reached from state; the judge decides only whether behavior was
  in character.
- **Traits in combination.** New four-arm check on
  `fixtures/combined-gates.html`.
- `scripts/check-arenas.py`: mechanical self-check for all arenas.

### Reporting

- Behavior and opinion separated. Debrief opinions go to "Stated attitudes" and
  never rank.
- Evidence type on every finding: structural, comprehension, visual-salience,
  attitudinal. Visual-salience items are reported separately as things to
  check.
- Weighting changed: run share applied; generated personas contribute at most
  one voice in total.
- Standards tags (`heuristics.md`): Nielsen heuristics and WCAG 2.2 candidates.
- Header records runs, viewport, input mode, checker model, a hash of
  `persona-agent.md`, and the calibration figures.
- One sentence added to the fixed limitations footer about opinions.

### Expansion

- `retest` and `compare` (`comparison.md`).
- `calibrate` and a per-project ledger (`calibration.md`).
- `input_mode` persona field: pointer, touch, keyboard-only, screen-reader
  (proxy).
- New arenas: `keyboard-reach.html` (accessibility), `domain-vocabulary.html`
  (domain knowledge).
- `viewport mobile` option on `test`.
- New starters: ecommerce storefront, consumer subscription, multi-generation
  household.

### Verification

- 2026-12-11: `verify all` run on v2. 16 of 16 arms correct (state and judge),
  one run per arm. See `docs/verify-run-2026-12-11.md`.

### Changed behavior to be aware of

- A default `test` now runs three persona sessions and three checker calls per
  persona where v1 ran one session, and runs them one at a time.
- Reports from v1 and v2 are not directly comparable: the weight formula
  changed.
- Trace format changed (`[url]`, `[target]`, `## Run`). Traces from v1 agents
  will fail the evidence check.
- `examples/sample-findings-report.md` is a v1 report and is kept as a record.

### Not done, on purpose

- Population-scale persona sampling. Evidence published this year makes generic
  persona panels look worse, not better.
- Survey and concept-validation modes.

## 1.1.0 (2026-08-20)

Two-arm behavioral fidelity check and model provenance.

## 1.0.0 (2026-08-18)

Persona schema, virtual-user instructions, create/list/refine/test,
enterprise governance starter.
