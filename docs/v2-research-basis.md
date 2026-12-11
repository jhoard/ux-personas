# Research basis for v2

What was reviewed in December 2026, what each source says, and which change it
led to. Reading depth is marked: **read** (paper read in substance),
**abstract** (abstract or listing only), **secondary** (taken from a
third-party summary and not checked against the original).

## Persona adherence

| Source | Depth | What it says | Change |
|---|---|---|---|
| AgentPersonaBench, arXiv 2610.04379 (Oct 2026) | read | 2,460 tasks, 867 traits, 20 model arms. Adherence judged from actions only. Best arms about 82 to 85% full-pass; passing all four surfaces 37.9 to 64.3%. Multi-attribute tasks cost the top arm about 3 points and smaller arms 28 to 31. Adherence is largely independent of task competence. About 78.5% of checks are deterministic. About 2 points of run-to-run variation | Combined-trait check; outcomes from page state; repeat runs; model floor note |
| MatrAIx, arXiv 2608.04205 (Aug 2026) | read (v1) | Opposing-pole validation with an LLM judge; behavior varies widely by model | Two-arm check, judge on a different model (v1) |
| One Persona, Many Cues, ACL 2026 | secondary | The same persona conveyed in different formats produces different behavior | Hash of `persona-agent.md` in every report |
| EACL 2026 persona fidelity study | secondary | Fidelity degrades over long goal-oriented sessions | Step cap kept at 25 |

## Trusting what a trace says

| Source | Depth | What it says | Change |
|---|---|---|---|
| SUTM, CHI '26 workshop on AI personas, CEUR Vol-4249 paper 4 | read | Supervisor checks constraint compliance, evidence plausibility, trace coherence. 45 prototypes, 12 HCI experts: hallucination 0.9% vs 45%, persona inconsistency 0.8% vs 45%. Precision rises, recall does not. Findings mapped to Nielsen and ISO 9241-110. Fixes verified by re-running the same persona and task | Evidence check; standards tags; `retest` |
| vizron, same workshop, paper 5 | read | A goal-directed browser executor overrides the persona's stated limits. Proposes separating who decides from who acts. No quantitative results | Not adopted. The two-arm check already measures whether constraints bind. Revisit if `verify` starts failing in the "decoration" direction |
| BEAGLE, arXiv 2602.13280 | abstract | Models simulating novices drift toward efficient correctness | Caution written into the `domain_knowledge` arena notes |

## Where simulated users are weak

| Source | Depth | What it says | Change |
|---|---|---|---|
| What Would GPT Click, arXiv 2605.18302 | abstract | Twelve first-click tests, 3,431 real participants. Model click distributions differed significantly in 53% of tasks. Personas and chain-of-thought did not help | `visual-salience` evidence type, reported separately |
| Looma.ai paired usability study, doi 10.1145/3788149.3788233 | abstract | 10 students paired with AI twins. 92% theme overlap; agents understated cognitive load and frustration. Vendor tool, small sample. Cites another study at about 21% overlap | Attitudes unranked; `calibrate` |
| LLM agents and GenderMag, doi 10.1145/3801978 | abstract | Similar severity ratings, low overlap in issues found; each side caught what the other missed | Positioning as a complement; `calibrate` reports human-only problems |
| Plausible but Not Valid (psychometric audit), 2026 | secondary | Acquiescence bias in synthetic survey respondents | "Opinions are not evidence" in `persona-agent.md` |
| NN/g, synthetic vs human respondents (2026) | abstract | Synthetic respondents show mode collapse and lose the long tail | Supports the generated-persona cap |

## Generated personas are not independent

| Source | Depth | What it says | Change |
|---|---|---|---|
| The Synthetic Persona Fallacy, HHAI 2026 | secondary | Inter-participant correlation 0.814 among synthetic users vs 0.189 among humans | Generated personas capped at one voice |
| Answering the persona, not the person, arXiv 2611.27449 (Nov 2026) | abstract | 14,000 synthetic respondents built from survey participants track the typical profile more tightly than real people do | Same |
| Agreement Is Not Fidelity, arXiv 2611.38245 (Nov 2026) | abstract | A persona-free prompt predicted mean ratings better than persona prompts after calibration | Not doing population sampling |
| Do Synthetic Personas Predict Real Audience Response?, arXiv 2609.25010 | secondary | A no-persona baseline beat a demographic persona panel on 399 headline tests | Same |

## Calibration

| Source | Depth | What it says | Change |
|---|---|---|---|
| When Can You Trust Your Synthetic Users?, arXiv 2609.13148 | secondary | In survey settings, calibrating with 50 to 300 real respondents removed most naive bias | `calibrate`. Survey results do not transfer to usability testing; the practice of measuring against real data does |
| Probe What-If Worlds Before You Ship, arXiv 2611.14700 (Nov 2026) | abstract | Twelve industry cases; frames simulation output as directional evidence that yields testable hypotheses | Wording of `compare` and `retest` conclusions |

## Accessibility

| Source | Depth | What it says | Change |
|---|---|---|---|
| TaskAudit, CHI '26, arXiv 2510.12972 | abstract | Agents completed 96% of tasks through a screen-reader proxy when no accessibility errors were present | `input_mode`; `keyboard-reach.html`. Screen-reader mode shipped as a labeled proxy with no arena |

## Workflow

| Source | Depth | What it says | Change |
|---|---|---|---|
| UXCascade, UIST 2026, arXiv 2601.15777 | abstract | Aggregates agent feedback by trait, goal and issue; tests proposed edits across personas | `compare` and `retest` |

## Caveat on the secondary sources

The rows marked secondary come from a round-up published by a company that
sells synthetic-user tools. The figures are quoted as that round-up gives them.
Check the original before citing any of them to a client.
