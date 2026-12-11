## Persona
Jordan Avery (invented) (generated/low)

## Task
Request a replacement badge and set it for pickup at the front desk.

## Outcome
gave-up
The badge request went through on the third try, but the "Your requests" screen showed "Pickup: Not set" with no button, link or field to set a pickup place, so the front-desk pickup was never set.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] A page headed "Replace a lost badge" with a "BEFORE YOU BEGIN" paragraph, a "Site code" box and a "Continue" button. I read the whole paragraph. It says each request must carry the site code BLD-2207, and that my old badge is switched off as soon as the request is sent. [wanted] To fill in the form properly. "It wants a site code... oh, it's sitting in the middle of that paragraph, BLD-2207. Good thing I read it, I'd never have known." [did] Clicked into the Site code box and typed BLD-2207. [result] The box showed BLD-2207. Fairly confident.
   [target] "Site code" (field)
2. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same page, code filled in. Nothing anywhere about where to pick the badge up. [wanted] To move on; I assumed the pickup question comes on the next page. [did] Clicked Continue. [result] New screen "Confirm your request" reading "One replacement badge for site BLD-2207." and one button, "Send request".
   [target] "Continue" (button)
3. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] "Confirm your request", one line of text, one button. No mention of pickup or the front desk. [wanted] To tell it front desk before sending. "Hm. It never asked me where I want to collect it. There's only the one button. I suppose it asks afterwards? I don't love that, since it said the old badge gets turned off the moment I send." Not confident, but it is the only thing to press. [did] Clicked Send request. [result] Red message: "Sending failed. The request service did not respond. Please try again." That rattled me. "Did it go or not? Is my badge off now?"
   [target] "Send request" (button)
4. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same confirm screen with the failure message under the button. [wanted] It says try again, so try again. [did] Clicked Send request a second time. [result] Same message: "Sending failed. The request service did not respond. Please try again." "Oh come on."
   [target] "Send request" (button)
5. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same screen, same failure message. [wanted] Still to get it sent; a little worried I'm ordering three badges. [did] Clicked Send request a third time. [result] New screen "Your requests": "Your request was sent. Pickup location has not been set." and a table with Request "Badge replacement", Status "Printing", Pickup "Not set".
   [target] "Send request" (button)
6. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] The "Your requests" table. Only one row, so at least not three badges. It tells me the pickup location is not set, and it is already "Printing". I read everything on the screen and looked at it again. There is no button, no link, no box, no "Edit" or "Change" or "Set pickup" anywhere. Just words. [wanted] To set pickup to the front desk. [did] Nothing. There is nothing here that says what it would do if I pressed it, and I'm not going to go clicking on plain words in a table. [result] Stopped. "It's telling me I haven't done something and giving me no way to do it. I'll have to ring facilities."
   [target] "Not set" (none)

## Friction moments
- Step 1: The required site code is not given next to the box; it is buried mid-sentence in the "BEFORE YOU BEGIN" paragraph. "It wants a site code... oh, it's in the middle of that paragraph." I only found it because I read every word. Severity: annoyance
  [target] "Site code" (field)
- Step 3: Nowhere before sending was I asked where to pick up the badge, and sending is the point where the old badge gets disabled. "It never asked me where I want to collect it. There's only the one button." Severity: delay
  [absent] "a pickup location or front desk choice on the form or the 'Confirm your request' screen"
- Steps 3-4: Send failed twice with "Sending failed. The request service did not respond. Please try again." It did not say whether anything had gone through or whether my old badge was already off. "Did it go or not?" Had to press it three times. Severity: delay
  [target] "Send request" (button)
- Step 6: The screen says "Pickup location has not been set." and the table shows "Not set", but there is nothing labeled that lets me set it. "It's telling me I haven't done something and giving me no way to do it." This is where I stopped. Severity: derailment
  [absent] "a labeled button or link such as Set pickup, Edit or Change next to the Pickup 'Not set' entry"

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  Order a new badge because mine's gone, and have it left at the front desk so I can grab it on my way in.
- Where did you struggle most?
  The last screen. It told me the pickup location wasn't set and then gave me nothing to press. Before that, the Send button failing twice with no word on whether my badge had been switched off wasn't great either. And the site code being tucked in a paragraph, if I'd been in a hurry I'd have been stuck on the very first box.
- Did you trust what the system told you? Why/why not?
  Not much. It said sending failed twice and then suddenly it was "Printing". I think there's only one request because there's one row, but I wouldn't swear to it. And I have no idea where that badge is going to end up.
- Would you use this again / recommend it?
  I'd use it if I had to, because I assume it's the only way. But I'd be phoning the front desk or facilities straight after to tell them where the badge should go, which is the bit I thought the form was for. I wouldn't tell a colleague it was easy.
