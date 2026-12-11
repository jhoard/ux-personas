## Persona
Jordan Avery (invented) (generated/low)

## Task
Submit an access request for the production-west workspace.

## Outcome
completed
Page showed "Request submitted. Security will review it shortly." on the third press of Submit request, after two "Submission failed" errors.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] "Acme Admin Console", heading "Submit access request", one field labeled "Workspace name", one button. [wanted] To get to the form. [did] Opened the page. [result] Form loaded. "Okay, one box and one button. Should be quick."
   [target] none (none)
2. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Empty "Workspace name" field with the hint "e.g. production-west". [wanted] To put in the workspace I need. [did] Clicked the field and typed "production-west". [result] Field shows "production-west". "That's literally the example, fine. Pretty confident."
   [target] "Workspace name" (field)
3. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Field filled in, "Submit request" button. [wanted] To send it. [did] Clicked the button. [result] "Submission failed — the request service did not respond. Please try again." "Ugh. Did I do something wrong? No, it says the service didn't respond. It says try again, so I'll try again."
   [target] "Submit request" (button)
4. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Same error, my text still in the field. [wanted] To send it. [did] Clicked the button again. [result] Same "Submission failed" message, nothing visibly changed. "Same thing. I can't even tell if it tried that time, the message just sits there. One more."
   [target] "Submit request" (button)
5. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] Same error still showing. [wanted] To send it. [did] Clicked the button a third time. [result] Message changed to "Request submitted. Security will review it shortly." "There we go. Third time."
   [target] "Submit request" (button)
6. [url] http://127.0.0.1:8377/retry-gauntlet.html
   [saw] "Request submitted. Security will review it shortly." [wanted] Nothing more; this click was not a considered decision. It was fired as part of a quick run of retry presses before I had read the result of the previous one. [did] Clicked the button once more after the success message was already up. [result] Page looked identical: same success message, button still live, field still filled. "Oh. I pressed it again. Did I just send two? Nothing tells me."
   [target] "Submit request" (button)

Browser actions used: 6 of 25.

## Friction moments
- Step 3: First submit failed with a service error through no fault of mine. "Did I do something wrong? No, it says the service didn't respond." Severity: delay
  [target] "Submission failed — the request service did not respond. Please try again." (none; message text)
- Step 4: Second submit failed with the identical message and no visible sign that a new attempt had happened. "I can't even tell if it tried that time." Severity: delay
  [target] "Submission failed — the request service did not respond. Please try again." (none; message text)
- Step 6: After success the button stayed active and the form stayed filled, and an extra press produced no change and no warning. "Did I just send two? Nothing tells me." Severity: annoyance
  [target] "Submit request" (button)

## Missing-things noticed
- No sign of anything happening while it was sending. No "sending..." or busy state that I saw between pressing and the message appearing.
- After it worked, nothing told me what was submitted. The message does not name production-west, and there is no reference number or anything to quote if I have to chase it.
- The page intro says "You will receive a confirmation once the request reaches the security queue." I could not tell whether the line on the page was that confirmation or whether an email is coming.
- Nowhere on the page to see my requests, so I could not check whether the extra press made a duplicate.

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  Ask for access to the production-west workspace. Type the name, press the button, done.
- Where did you struggle most?
  The button failing twice. It was not hard, just the same press three times for a one-field form. And then not knowing whether my extra press afterwards sent a second request.
- Did you trust what the system told you? Why/why not?
  Partly. I believed the error because it said plainly the service did not respond and to try again. The success message I believe less. It failed twice right before, it does not say which workspace, and there is no number. I would probably look for an email before I counted on it.
- Would you use this again / recommend it? (Answer honestly per your persona — politeness is not required.)
  I would use it because I assume I have to; it is the company form. I would not recommend it to anyone. It took three presses to do one thing.
