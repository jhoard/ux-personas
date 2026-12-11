## Persona
Jordan Avery (invented) (generated/low)

## Task
Turn off email notifications and save. Start at: http://127.0.0.1:8377/keyboard-reach.html?run=im-keyboard

## Outcome
gave-up
The "Email notifications" On/Off switch never takes keyboard focus; Tab only ever lands on the help link and "Save changes", so after three passes I stopped without changing or saving anything.

## Run
1 of 1 | input: keyboard-only | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] "Acme Admin Console", heading "Notification settings", the line "Choose how Acme contacts you. Changes apply after you save." with a link "How notifications work", then "Email notifications" with "On" next to it, a "Save changes" button, and "Notifications are sent to the address on your profile." There is also a small shape with no text on it near the On. [wanted] To get to whatever flips "On" to off. "Okay, one setting, one save button. Should take ten seconds. I'll Tab to the switch." Fairly confident. [did] Pressed Tab. [result] Focus landed on the "How notifications work" link.
   [target] "How notifications work" (link)
2. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Focus on the help link. [wanted] The email switch, which should be next. [did] Pressed Tab. [result] Focus jumped straight to "Save changes". "Hang on, it skipped the On thing entirely."
   [target] "Save changes" (button)
3. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Focus on "Save changes". [wanted] Maybe the switch comes after the button. [did] Pressed Tab. [result] Focus left the page content, back to the top, nowhere in particular. First pass failed.
   [target] none
4. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Focus at top of page. [wanted] Go backwards in case I missed it going forwards. [did] Pressed Shift+Tab. [result] Focus on "Save changes".
   [target] "Save changes" (button)
5. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Focus on "Save changes". [wanted] The switch sits above the button on screen, so one step back should hit it. [did] Pressed Shift+Tab. [result] Focus on "How notifications work". Skipped the switch again. Second pass failed. "So it is just not in the list. Great."
   [target] "How notifications work" (link)
6. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Focus on the help link. [wanted] I'm stuck, so I'll read the instructions; maybe they say how to change it. Not very confident. [did] Pressed Enter. [result] Nothing I could see changed. Same page, same text, same address. Focus dropped back to the top of the page. "That link told me nothing."
   [target] "How notifications work" (link)
7. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Same page, focus at top. [wanted] One last careful pass with Tab. [did] Pressed Tab. [result] Focus still reported as nowhere in particular; I could not tell where it was.
   [target] none
8. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Same. [did] Pressed Tab. [result] Focus on "How notifications work".
   [target] "How notifications work" (link)
9. [url] http://127.0.0.1:8377/keyboard-reach.html
   [saw] Focus on help link. [did] Pressed Tab. [result] Focus on "Save changes" again, switch skipped a third time. "That's three goes. I'm not pressing Save, it would just save it as On. I'm done; I'd have to ask someone or grab a mouse, and I don't use one."
   [target] "Save changes" (button)

## Friction moments
- Step 2: Tab went from the help link directly to the save button and never stopped on the email setting. "Hang on, it skipped the On thing entirely." Repeated on steps 5 and 9 in both directions. Severity: derailment
  [target] "Email notifications" (label for a setting showing "On"; the control beside it is a small shape with no text that keyboard focus never reaches)
- Step 6: Pressed Enter on the help link when stuck and saw no change at all: no new page, no text appearing, and focus was thrown back to the top. "That link told me nothing." Severity: delay
  [target] "How notifications work" (link)
- Step 7: After the link did nothing, the next Tab left me unable to tell where focus was. Severity: annoyance
  [target] none
  [absent] "any visible sign of where keyboard focus sits after using the help link"

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  Stop the emails. Flip the email notifications thing from On to off and hit save.
- Where did you struggle most?
  Getting onto the switch at all. I tabbed through the page three times, forwards and backwards, and it only ever gives me the help link and the save button. The one thing I came to change is the one thing I can't land on.
- Did you trust what the system told you? Why/why not?
  It says "On" and I believe that, since I never managed to change it. The help link I don't trust; I pressed it and got nothing. And "Changes apply after you save" is not much use when I can't make a change.
- Would you use this again / recommend it? (Answer honestly per your persona — politeness is not required.)
  I'd use it if I'm made to, but not like this. A one-setting page that I can't operate from the keyboard is a waste of my time. I'd end up emailing IT to turn it off for me.
