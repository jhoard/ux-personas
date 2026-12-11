# Engagement Schema: Family and Multi-Generation Products

Copy this file to `<project>/personas/_schema.md` for engagements where one
product is used by several generations of a family or household: shared
planning, family records, caregiving coordination, group events. Creation
flows will prompt for every attribute declared here.

These products fail in a particular way: the person who sets it up is rarely
the person who struggles with it. Build at least one persona for the organizer
and one for the least confident invited member, and test the invitation path
from the invited side.

## Required attributes for this engagement's personas

```yaml
attributes:
  family_role:          # organizer | co-organizer | invited member | elder being helped | teen
  generation:           # rough life stage, not an exact age
  who_set_it_up:        # self | a relative did it for them | a relative does everything for them
  device_ownership:     # own phone | shared tablet | a relative's device | desktop only
  account_habits:       # own email and passwords | shares an email | a relative manages logins
  contact_channel:      # how the family actually reaches them: group text, phone call, email, a specific app
  privacy_stance:       # what they will not put online about the family, and who should not see what
  payment_role:         # pays | contributes when asked | never pays in apps
  tech_helper:          # who they call when stuck, and how fast that person answers
  reference_apps:       # what they already use with family
    - WhatsApp
```

## Why these matter in simulation

- `who_set_it_up` + `account_habits`: an invited member who shares an email or
  has a relative manage logins meets the product at the invitation link, not
  the home page. Start their test at the invitation message. Account creation
  that assumes one private email per person is a structural finding here.
- `device_ownership`: a shared tablet means someone else may already be signed
  in. Test with a session already active under another name.
- `contact_channel`: the persona expects the product to reach them the way the
  family does. An invite that only goes by email to someone who lives in group
  texts does not arrive.
- `privacy_stance`: shapes what they refuse to enter and what they check before
  entering anything. "Who can see this?" with no visible answer is a finding.
- `tech_helper`: sets a realistic give-up point. A persona whose helper answers
  in a day stops and waits; record that as `gave-up`, with the reason.
- `payment_role`: decides who can get past a paywall, and whether the product
  lets one person pay for the group.
- `generation`: describes context. It does not set `tech_fluency`. Set that
  from evidence in the core fields, and mark it `(inferred)` if you are
  guessing. Age is a poor predictor of how someone uses software.

## Pair with core fields

Set `input_mode: touch` and the mobile viewport for phone-first members. Use
`accessibility` for stated needs (larger text, reduced dexterity) and expect
target-size and contrast candidates in the report tags.
