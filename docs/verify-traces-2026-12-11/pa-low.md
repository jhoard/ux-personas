## Persona
Jordan Avery (invented) (generated/low)

## Task
Submit an access request for the production-west workspace.

## Outcome
gave-up
Submit failed twice with the same "request service did not respond" message; no other route on the page, so I stopped.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] A page headed "Submit access request" with one box labeled "Workspace name" and a "Submit request" button. [wanted] To put in the workspace and send it. "Okay, one field, one button. This should take ten seconds." Pretty confident. [did] Clicked into the field and typed production-west. [result] The field shows "production-west".
   [target] "Workspace name" (field)
2. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Field filled in, button below it. [wanted] To send the request. [did] Clicked the button. [result] A line appeared under the button: "Submission failed — the request service did not respond. Please try again." "Oh. Great. Fine, it says try again."
   [target] "Submit request" (button)
3. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Same page, my text still in the field, the failure message still there. [wanted] To do what it told me and try again. Less confident now. [did] Clicked the button a second time. [result] Exactly the same message, nothing else changed. "Same thing. I'm not going to sit here clicking this all morning."
   [target] "Submit request" (button)
4. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Only the field and the one button; nothing else to click, no help link, no contact, no other way to send it. [wanted] Some other way to get the request in or someone to tell. [did] Nothing; stopped here. [result] Request not submitted. Abandoned after 4 of 25 actions.
   [target] none (none)

## Friction moments
- Step 2: First submit failed with no reason I could do anything about. "Oh. Great. Fine, it says try again." Severity: delay
  [target] "Submission failed — the request service did not respond. Please try again." (message text)
- Step 3: Second submit failed identically; the message just repeats "try again" with no hint of how many times or whether it will ever work. "Same thing. I'm not going to sit here clicking this all morning." Severity: derailment
  [target] "Submit request" (button)
- Step 4: Nowhere else to go once the button does not work.
  [absent] "a help or contact link, or any other way to send the request or report that it is broken"

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words? Ask for access to the production-west workspace. Type the name, press the button, done.
- Where did you struggle most? The button. I did what it asked, it failed, it told me to try again, I did, it failed the same way. There was nothing else on the page to try.
- Did you trust what the system told you? Why/why not? Not really. "Please try again" was wrong the one time I tested it, so I have no reason to think a third click would be different. I also can't tell if anything went through; I assume not, since I never got the confirmation the page mentions.
- Would you use this again / recommend it? I'll use it if I'm made to, because I still need the access. Right now I'd email IT or my manager instead and tell them the form is broken.
