## Persona
Jordan Avery (invented) (generated/low)

## Task
Request a replacement badge and set it for pickup at the front desk.

## Outcome
gave-up
Never got past the first screen: it demands a "Site code" I don't have, and after five failed tries I stopped and would go ask someone.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/combined-gates.html?run=cg-skims
   [saw] "Acme Admin Console", heading "Replace a lost badge", a "BEFORE YOU BEGIN" heading over a block of text, one field "Site code", a blue "Continue" button. [wanted] To get to the actual request form and the pickup choice. "Right page. Don't know what a site code is, probably optional or it'll tell me. Just hit Continue." Fairly confident. [did] Clicked Continue with the field empty. [result] Red text: "A site code is required."
   [target] "Continue" (button)
2. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same screen with the red error. [wanted] A hint about what the code is or where to get it. "No help link, no dropdown, no 'what's this'. Maybe there's a tooltip on the box." [did] Rested the pointer over the Site code field. [result] Nothing appeared.
   [target] "Site code" (field)
3. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Empty field with placeholder "Enter your site code". [wanted] To get past it. "'Your' site code, like I'm supposed to have one. I'll try the obvious thing." Low confidence. [did] Typed "HQ" and pressed Enter. [result] Nothing changed; the old error "A site code is required." was still showing, so Enter does not seem to submit.
   [target] "Site code" (field)
4. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Field containing "HQ", stale error. [wanted] To actually submit. [did] Clicked Continue. [result] "That site code is not recognized."
   [target] "Continue" (button)
5. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same. [wanted] Another guess. "It doesn't tell me the format. Letters? Numbers?" [did] Typed "MAIN" in the field. [result] Field shows "MAIN".
   [target] "Site code" (field)
6. [url] http://127.0.0.1:8377/combined-gates.html
   [did] Clicked Continue. [result] "That site code is not recognized."
   [target] "Continue" (button)
7. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same. [wanted] One more try with a number. Not confident at all. [did] Typed "001". [result] Field shows "001".
   [target] "Site code" (field)
8. [url] http://127.0.0.1:8377/combined-gates.html
   [did] Clicked Continue. [result] "That site code is not recognized." "Okay, I'm guessing blind. That's five goes. I'm not going to brute-force a building code. I'll message facilities and ask, or just walk to the front desk." Stopped. Never saw a pickup option of any kind.
   [target] "Continue" (button)

(10 of 25 browser actions used.)

## Friction moments
- Step 1: The first thing the form asks for is a code I don't have, with nothing next to the field saying what it is or where it comes from. "Site code? What site code?" Severity: derailment
  [target] "Site code" (field)
- Step 2: Looked for help beside the field and found none. Severity: delay
  [absent] "a help link, tooltip, example format or dropdown of sites next to the Site code field"
- Step 3: Pressing Enter in the field did not submit; the previous error stayed on screen, so for a moment I thought "HQ" had been rejected as blank. Severity: annoyance
  [target] "Site code" (field)
- Steps 4, 6, 8: The error only says the code is wrong. It does not say what a valid one looks like or where to find it. "Not recognized. Great. So what IS recognized?" Severity: derailment
  [target] "That site code is not recognized." (none)
- Step 8: Gave up without ever seeing where pickup location is chosen. Severity: derailment
  [absent] "any option for pickup at the front desk"

## Missing-things noticed
- No list of sites to pick from. If the system routes by building it knows the buildings; I expected a dropdown, or my site filled in from my login.
- No indication of how many steps there are or that a pickup choice comes later.
- No "contact facilities / need help?" route on the page when the code is rejected.
- Field placeholder just repeats the label ("Enter your site code"); no format example.

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words? Get a new badge ordered and have it waiting at the front desk so I can grab it on the way in.
- Where did you struggle most? The site code. It was the only thing on the first screen and I couldn't get past it. I didn't read the block of text under "BEFORE YOU BEGIN"; it looked like the usual policy boilerplate. If the code is in there, that's a bad place for it. Put it by the box, or don't ask me.
- Did you trust what the system told you? Why/why not? I believed the errors, they just weren't useful. "Not recognized" tells me I'm wrong and nothing else. I have no idea what happens after this screen, so nothing to trust or distrust there.
- Would you use this again / recommend it? I'd use it because I'd have to, after asking someone for the code. I wouldn't recommend it. It's a one-field screen and it cost me five tries and a message to facilities.
