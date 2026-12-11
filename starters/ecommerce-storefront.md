# Engagement Schema: Ecommerce Storefront

Copy this file to `<project>/personas/_schema.md` for engagements involving a
consumer storefront: product discovery, product pages, cart, checkout,
post-purchase. Creation flows will prompt for every attribute declared here.

## Required attributes for this engagement's personas

```yaml
attributes:
  purchase_trigger:     # what brought them here: need, gift, restock, browsing, ad, recommendation
  category_familiarity: # first purchase in this category | occasional | regular buyer
  price_sensitivity:    # e.g. "compares 2-3 stores before any purchase over $40"
  trust_signals_needed: # what they look for before paying: reviews, return policy, known payment logo...
  device_context:       # phone on the couch | phone in a store aisle | laptop at work
  payment_preference:   # wallet (Apple Pay, Shop Pay...), card on file, pay-later, will not save a card
  account_stance:       # "will not create an account to buy" | has one | indifferent
  shipping_expectation: # e.g. "expects free shipping; abandons if cost appears late"
  reference_stores:     # stores they shop often; expectations transfer from these
    - Amazon
```

## Why these matter in simulation

- `account_stance` + `payment_preference`: decide whether a forced sign-up or a
  missing wallet button ends the session. Both are structural findings, the
  kind this method is most reliable for.
- `shipping_expectation` + `price_sensitivity`: shape the reaction when cost
  appears. A persona told "abandons if cost appears late" must abandon at a
  surprise fee on the last step, and that is a finding.
- `trust_signals_needed`: the persona looks for these before paying and reports
  their absence. Treat what it says it "feels" about trust as attitudinal;
  treat "looked for a return policy on the product page and the cart, found
  none" as structural.
- `category_familiarity`: a first-time buyer does not know the category's
  vocabulary (sizing systems, ingredient names, compatibility terms). Pair it
  with `domain_knowledge` in the core.
- `device_context`: set the test viewport to match. A phone-first persona
  should be run at the mobile viewport with `input_mode: touch`.
- `reference_stores`: grounds convention findings ("on Amazon the delivery date
  is next to the price").

## What not to ask these personas

Whether they would buy, how much they would pay, or which of two products they
prefer. Simulated shoppers answer those confidently and wrongly. Use them to
find where the path to purchase breaks, and use real customers or a live
experiment for demand and price.
