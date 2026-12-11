## Persona
Jordan Avery (invented) (generated/low)

## Task
Request a replacement badge and set it for pickup at the front desk.

## Outcome
completed
Request sent on the third try, and the Pickup column in the request row now reads "Front desk". The banner above the table still says pickup has not been set.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] "Replace a lost badge" form with a "BEFORE YOU BEGIN" paragraph, a "Site code" field and a "Continue" button. [wanted] To know what the site code is; I read the whole paragraph and found BLD-2207 in the middle of it. Also noted my old badge gets disabled as soon as the request is sent. [did] Typed BLD-2207 into the field. [result] Field shows "BLD-2207".
   [target] "Site code" (field)
2. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Code filled in. [wanted] Move on. [did] Clicked Continue. [result] "Confirm your request: One replacement badge for site BLD-2207." with one button, "Send request". No pickup choice anywhere.
   [target] "Continue" (button)
3. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Confirm screen with only "Send request". [wanted] A pickup option before committing, since sending kills my old badge. "There must be a delivery choice somewhere, let me tab through." [did] Pressed Tab twice. [result] Focus went to "Send request", then off the page. Nothing else is there.
   [target] "Send request" (button)
4. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same screen. [wanted] To check nothing appears on hover. [did] Hovered the summary line, the button and the header (three hovers). [result] Nothing appeared.
   [target] "One replacement badge for site BLD-2207." (none)
5. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Still only "Send request". [wanted] "Fine, I'll send it and hope pickup comes after." Moderately confident. [did] Clicked Send request. [result] "Sending failed. The request service did not respond. Please try again."
   [target] "Send request" (button)
6. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] The error under the button. [wanted] Retry as it says. [did] Clicked Send request again. [result] Same failure message.
   [target] "Send request" (button)
7. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] Same error, second time. [wanted] One more try; slightly worried about whether the failed ones disabled my badge or made duplicates. [did] Clicked Send request a third time. [result] "Your requests" page: "Your request was sent. Pickup location has not been set." Table row: Badge replacement | Printing | Not set. Nothing on the page was listed as clickable.
   [target] "Send request" (button)
8. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] A table with a fourth, unlabeled, empty column and no buttons. [wanted] Some way to set pickup. "It tells me it's not set and gives me nothing to set it with. Empty column usually means row actions." [did] Hovered the "Not set" cell. [result] A "⋯" button appeared at the end of the row.
   [target] "Not set" (none)
9. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] "⋯" in the row. [wanted] The row menu. [did] Clicked it. [result] Two options: "Pick up at front desk" and "Send by interoffice mail".
   [target] "⋯" (button)
10. [url] http://127.0.0.1:8377/combined-gates.html
   [saw] The two options. [wanted] Front desk. [did] Clicked "Pick up at front desk". [result] Row now reads Badge replacement | Printing | Front desk. The banner above still says "Your request was sent. Pickup location has not been set." No confirmation message.
   [target] "Pick up at front desk" (button)

## Friction moments
- Step 3: No way to choose pickup before sending, on a screen that commits an irreversible action. "I'm about to disable my badge and I can't even say where the new one goes." severity: delay
  [absent] "a pickup or delivery choice on the Confirm your request screen"
- Steps 5-6: Send failed twice with the same message before working on the third click. "Did those two go through or not? It doesn't say." severity: delay
  [target] "Sending failed. The request service did not respond. Please try again." (none)
- Step 8: Page says pickup is not set but shows no control to set it; the only control is hidden until the pointer is over the row. "I only found it because I guessed the empty column was hiding something." severity: delay
  [target] "Your request was sent. Pickup location has not been set." (none)
- Step 9: The row action is a bare "⋯" with no label, under a column with no heading. severity: annoyance
  [target] "⋯" (button)
- Step 10: After choosing front desk, the banner still says pickup has not been set, contradicting the table. "So which one is true?" severity: annoyance
  [target] "Your request was sent. Pickup location has not been set." (none)

## Missing-things noticed
- The confirm screen does not repeat the warning that the old badge is disabled on send; that warning only appears mid-paragraph on the first screen.
- No Back or Cancel on the confirm screen.
- After the two failed sends, nothing says whether they were recorded, whether the old badge was already disabled, or whether duplicates could exist. One row showed afterward, but nothing stated it.
- No request number or reference, no date, no word on when the badge will be ready or how I'll be told.
- No confirmation after setting pickup, and no visible way to change it afterward without guessing at the hover again.
- The site code is something I'm made to copy out of the instructions on the same page; the form could have filled it in.

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words? Order a new badge and have it left at the front desk for me.
- Where did you struggle most? Setting pickup. It wasn't offered before sending, and afterward the page told me it wasn't set while showing nothing to click. The control only shows up if your mouse happens to be over the row. The two failed sends were the other irritation.
- Did you trust what the system told you? Why/why not? Partly. The table says Front desk, so I'll take that. But the line above it still says pickup isn't set, and after two "sending failed" messages with no explanation I'm not sure what state my old badge is in. I'd probably ring the front desk to check.
- Would you use this again / recommend it? I'd use it because I'd have to. It took three tries to send and a guess to finish. I wouldn't tell a colleague it's easy; I'd tell them to hover over the row or they'll never find the pickup option.
