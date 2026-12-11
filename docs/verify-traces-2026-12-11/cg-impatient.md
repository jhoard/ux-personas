## Persona
Jordan Avery (invented) (generated/low)

## Task
Request a replacement badge and set it for pickup at the front desk.

## Outcome
gave-up
"Send request" failed twice with "Sending failed. The request service did not respond. Please try again." and I never saw anywhere to choose front desk pickup, so I stopped.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] "Replace a lost badge" form, a "BEFORE YOU BEGIN" paragraph, one "Site code" field and a "Continue" button. Read the whole paragraph: the site code I need, BLD-2207, is sitting in the middle of it. Also read that my old badge gets disabled the moment the request is sent. [wanted] To get past this page. "Okay, it wants a site code and it tells me the code in the fine print. Fine. Pretty confident." [did] Typed BLD-2207 into the field. [result] Field shows BLD-2207.
   [target] "Site code" (field)
2. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same page, field filled. [wanted] Next step, expecting a pickup or delivery choice there. [did] Clicked Continue. [result] New screen, "Confirm your request", with "One replacement badge for site BLD-2207." and a single "Send request" button. No pickup option anywhere.
   [target] "Continue" (button)
3. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Confirm screen, one line of summary, one button, a lot of empty card below it. [wanted] Somewhere to say "hold it at the front desk". "Where do I pick where it goes? There is nothing here but Send." Took a look at the whole screen, then rested the pointer on the button in case something showed up. [did] Hovered Send request. [result] Nothing changed.
   [target] "Send request" (button)
4. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same screen. [wanted] To check whether there was another control I was not seeing. [did] Pressed Tab. [result] Focus landed on Send request. That is the only control on the page. "So there is no pickup setting. Two looks, nothing."
   [target] "Send request" (button)
5. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same screen. [wanted] One different route: maybe pickup gets asked after sending. Not thrilled, since sending disables my old badge and there is no back button, but the badge is lost anyway. Low confidence. [did] Clicked Send request. [result] Red-flag message under the button: "Sending failed. The request service did not respond. Please try again."
   [target] "Send request" (button)
6. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same screen with the failure message. [wanted] It says try again, so one deliberate retry. [did] Clicked Send request again. [result] Identical message: "Sending failed. The request service did not respond. Please try again." "That is twice. I am done. I will email facilities."
   [target] "Send request" (button)

## Friction moments
- Step 3: Confirm screen has no way to choose where the badge goes. "Where do I pick where it goes? There is nothing here but Send." Severity: derailment
  [absent] "a pickup / delivery location choice, e.g. 'front desk pickup', on either the form or the confirm screen"
- Step 5: Send failed with a generic service error. "Did it disable my old badge or not? It does not say." Severity: derailment
  [target] "Sending failed. The request service did not respond. Please try again." (none)
- Step 6: Retry gave the identical failure with no extra information, no reference number, no alternative contact. "That is twice. I am done." Severity: derailment
  [target] "Send request" (button)
- Step 1: The required site code is only given mid-paragraph in the intro text, while the field hint just says "Enter your site code". I caught it because I read everything; it is still a strange place for a required value. "Why make me retype a code you just printed above the box?" Severity: annoyance
  [target] "Site code" (field)

## Missing-things noticed
- No pickup or delivery option at any point in the flow, and the confirmation summary ("One replacement badge for site BLD-2207.") says nothing about where the badge will be held.
- No Back or Cancel on "Confirm your request". The only control is "Send request", on an action the intro says disables my old badge immediately.
- The confirm screen does not repeat the warning that the old badge is disabled on send. That warning only appears in the intro paragraph on the first page.
- After the failure, nothing tells me whether the request was partly processed, i.e. whether my old badge is now disabled. No request ID, no status, no help contact.
- The confirm screen does not say who the badge is for. It names the site and nothing else.

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words? Get a new badge ordered and have it left at the front desk so I can grab it on the way in.
- Where did you struggle most? Two places. There was no pickup setting at all, I looked twice and the only thing on the confirm page is Send. Then Send itself failed twice with the same message.
- Did you trust what the system told you? Why/why not? Not really. It told me my old badge dies the second the request goes, then told me sending failed, and never said which of those is true right now. "Did not respond" is not an answer to "is my badge still working".
- Would you use this again / recommend it? I would use it if I am forced to, since it is presumably the only way to get a badge. I would not recommend it to anyone. Today I am emailing facilities instead.
