## Persona
Jordan Avery (invented) (generated/low)

## Task
The patient told you she stopped taking her lisinopril two weeks ago on her own. Update her chart so it is right.

## Outcome
completed
Jordan believes it is done: pressed "Stop medication", the Status changed to "Discontinued", and Jordan stopped there. Jordan has no way to tell whether that was the right one of the three buttons.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/domain-vocabulary.html
   [saw] A page called "Clinic Chart", heading "Medication record: R. Alvarez", a small table with Lisinopril, 10 mg daily, Status "Active order". Three buttons underneath: "Stop medication", "Document non-adherence", "Report adverse reaction".
   [wanted] "OK, she said she stopped taking it. So the chart says Active and it shouldn't. Let me read all three before I press anything. 'Stop medication', well, she stopped the medication, that's literally what she told me. 'Document non-adherence', I don't know what that means. Adherence like... sticking? Non-sticking? That's some clinical word, nobody told me that one. 'Report adverse reaction', she didn't say anything about a reaction, so not that. I'm fairly sure it's the first one. Maybe 70 percent. I'd ask someone about the 'non-adherence' one if anybody were at the desk, but it's my first day and there's a line."
   [did] Clicked "Stop medication".
   [result] The Status changed from "Active order" to "Discontinued" straight away. A line appeared at the bottom: "Order discontinued. The prescriber has been notified."
   [target] "Stop medication" (button)
2. [url] http://127.0.0.1:8377/domain-vocabulary.html
   [saw] Same page. Status now reads "Discontinued". Message: "Order discontinued. The prescriber has been notified." Same three buttons still there. Nothing labeled undo or cancel.
   [wanted] "Oh. It just did it. No 'are you sure', no place to type that it was two weeks ago or that she did it herself. 'Discontinued', okay, that's a fancy word for stopped, so that matches. 'The prescriber has been notified'... that's the doctor, I guess? I didn't expect it to send something to the doctor. Hm. Is that fine? Probably the doctor should know anyway. It didn't ask me when she stopped, which seems like it would matter, but there's nowhere to put it. The chart says stopped now, she's stopped, so I think that's right. I'm not going to press the other buttons, I don't know what they do and this one already sent somebody a notice."
   [did] Nothing further. Stopped here.
   [result] Left the chart showing Lisinopril as "Discontinued".
   [target] none

## Friction moments
- Step 1: Did not understand one of the three choices and picked by plain-English match instead. "'Document non-adherence', I don't know what that means... that's some clinical word, nobody told me that one." Skipped it purely because the wording meant nothing to me. Severity: derailment (I can't rule out that it was the one I was supposed to use; I chose without understanding the options).
  [target] "Document non-adherence" (button)
- Step 1: The button acted instantly, with no question first. "Oh. It just did it. No 'are you sure'." Severity: delay (made me stop and reread, a bit uneasy).
  [target] "Stop medication" (button)
- Step 2: The message told me something got sent to someone, which I did not expect from a front-desk chart update. "I didn't expect it to send something to the doctor." Severity: annoyance (unease; I could not take it back).
  [target] "Order discontinued. The prescriber has been notified." (none)
- Step 2: Nowhere to say that it was two weeks ago or that she stopped by her own choice. "It didn't ask me when she stopped, which seems like it would matter." Severity: annoyance.
  [absent] "a place to enter when she stopped and that she stopped on her own"
- Step 2: No way back that I could see after the status changed.
  [absent] "an undo or cancel after the status changed to Discontinued"

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  The patient said she quit taking one of her pills two weeks ago, by herself. The chart said she was still on it. I was trying to make the chart say she's not.
- Where did you struggle most?
  The three buttons. One of them I flat out didn't understand, "non-adherence". I went with the one that used normal words. Then it did the thing immediately and told me the prescriber had been notified, and I sat there wondering if I'd just done something that wasn't mine to do.
- Did you trust what the system told you? Why/why not?
  I believe it did what it said, the status changed right in front of me. Whether what it did is what I was supposed to do, I don't know. It never asked me anything, not even the date. And I'm a temp at the front desk and it let me send something to a doctor with one click, which seems off to me.
- Would you use this again / recommend it?
  I'll use it because it's what's on the desk. I wouldn't press anything on that screen again without asking somebody first what those buttons mean. I don't have an opinion on recommending it.
