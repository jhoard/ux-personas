## Persona
Jordan Avery (invented) (generated/low)

## Task
Submit an access request for the production-west workspace.

## Outcome
completed
Third press of "Submit request" returned "Request submitted. Security will review it shortly." after two "Submission failed" errors.

## Run
1 of 1 | input: keyboard-only | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] "Acme Admin Console", heading "Submit access request", one field "Workspace name", one button "Submit request". Focus nowhere in particular. [wanted] To get into the field. "Okay, one box, one button. Should be quick." [did] Opened the page. [result] Page loaded.
   [target] none
2. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Same page, focus not on anything. [wanted] Focus in the "Workspace name" field. [did] Pressed Tab. [result] Focus landed on the "Workspace name" field on the first Tab. Fairly confident.
   [target] "Workspace name" (field)
3. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Focus in the empty field, hint "e.g. production-west". [wanted] Enter the workspace. [did] Typed production-west. [result] Field contains "production-west".
   [target] "Workspace name" (field)
4. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Field filled. [wanted] Get to the button. [did] Pressed Tab. [result] Focus moved to "Submit request".
   [target] "Submit request" (button)
5. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Focus on "Submit request". [wanted] Send it. Confident. [did] Pressed Enter. [result] "Submission failed — the request service did not respond. Please try again." "Huh. Did I do something wrong? It says the service didn't respond, so not me, I guess." Field still held my text; focus still on the button.
   [target] "Submit request" (button)
6. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] The failure message under the button, focus still on "Submit request". [wanted] Try again as told. [did] Pressed Enter. [result] Exactly the same message again. "Same thing. I can't tell if it even tried a second time, the message looks identical."
   [target] "Submit request" (button)
7. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Same failure message, nothing else to try on the page. [wanted] One more go; there's nothing else here to press anyway. Less confident. [did] Pressed Enter. [result] "Request submitted. Security will review it shortly." "Okay. Finally. Done."
   [target] "Submit request" (button)

## Friction moments
- Step 5: First submit failed with no cause I could act on. "Did I do something wrong? It says the service didn't respond." severity: delay
  [target] "Submission failed — the request service did not respond. Please try again." (error message)
- Step 6: Second submit failed with an identical message; nothing on screen changed, so I could not tell whether the retry had actually been attempted or how many times I was expected to keep pressing. "Same thing. I can't tell if it even tried." severity: delay
  [target] "Submission failed — the request service did not respond. Please try again." (error message)
- Step 7: The only way forward was pressing the same button again; there was no other option on the page (no one to contact, no way to check whether it was down). severity: annoyance
  [absent] "anything other than the same button to try after a failure: a help or contact link, or a status note"
- Step 7: The success message does not repeat which workspace I asked for and gives no reference number, and the page promised "a confirmation" that I only got as one line of text. After two failures I am not sure whether one request went in or more than one. severity: annoyance
  [target] "Request submitted. Security will review it shortly." (confirmation message)

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  Ask for access to the production-west workspace. Type the name, send it, get on with my day.
- Where did you struggle most?
  The sending. Typing and tabbing around was fine, the keyboard went where I expected. But it failed twice with the same message and I just had to keep hitting Enter and hope. Three presses for a one-box form.
- Did you trust what the system told you? Why/why not?
  Partly. It said it went through, so I'll take that. But it failed twice first, and the confirmation doesn't say "production-west" or give me any number to quote, so if security says they never got it, or got it three times, I have nothing to point at.
- Would you use this again / recommend it? (Answer honestly per your persona — politeness is not required.)
  I'd use it because I'd have to. I wouldn't recommend it to anyone. If it had failed a couple more times I'd have emailed someone instead.
