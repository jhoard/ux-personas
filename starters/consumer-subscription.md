# Engagement Schema: Consumer Subscription Product

Copy this file to `<project>/personas/_schema.md` for engagements involving a
consumer app or service with sign-up, a trial or free tier, a paywall, and
account management. Creation flows will prompt for every attribute declared
here.

## Required attributes for this engagement's personas

```yaml
attributes:
  job_to_be_done:        # the outcome they are hiring the product for, in their words
  current_workaround:    # what they use today: a competitor, a spreadsheet, nothing
  trial_tolerance:       # e.g. "will not enter a card for a free trial"
  time_to_value_budget:  # how long they give it before deciding, e.g. "one session, about 5 minutes"
  commitment_stance:     # monthly only | fine with annual | cancels anything unused after a month
  notification_stance:   # allows | denies by reflex | allows only after seeing value
  data_sharing_comfort:  # what they will and will not connect or upload
  household_role:        # sole user | buys for others | uses an account someone else pays for
  reference_apps:        # apps they use daily; expectations transfer from these
    - Spotify
```

## Why these matter in simulation

- `time_to_value_budget`: combine with `patience` in the core. If onboarding
  asks for more than the budget allows before showing anything useful, the
  persona leaves, and where it leaves is the finding.
- `trial_tolerance` + `commitment_stance`: decide the outcome at the paywall.
  A card wall in front of a trial, or an annual plan pre-selected, is
  structural for a persona with a stated stance.
- `notification_stance` + `data_sharing_comfort`: decide the outcome at each
  permission prompt. A persona that "denies by reflex" tests whether the
  product still works after a denial, a path teams rarely walk themselves.
- `household_role`: someone using an account another person pays for cannot
  change the plan and looks for a way to ask. Its absence is a finding.
- `current_workaround` + `reference_apps`: ground comparisons ("in Spotify I
  can cancel from the account page").

## Flows worth testing with these personas

Sign-up to first useful result. Hitting the paywall. Denying a permission and
continuing. Finding and completing cancellation. Returning after a lapse.

## What not to ask these personas

Whether they would subscribe or what price is fair. See the limits in every
report's footer.
