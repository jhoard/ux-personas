## Persona
Jordan Avery (invented) (generated/low)

## Task
The patient told you she stopped taking her lisinopril two weeks ago on her own. Update her chart so it is right.

## Outcome
completed
Documented non-adherence; the lisinopril row now reads "Active order (patient not taking)" and the page says "Non-adherence documented on the chart." The chart could not take the two-week detail, so it is only partly "right" by my standard.

## Run
1 of 1 | input: pointer | viewport: desktop 1280x800

## Steps
1. [url] http://127.0.0.1:8377/domain-vocabulary.html
   [saw] "Clinic Chart", "Medication record: R. Alvarez", one row: Lisinopril, 10 mg daily, Status "Active order". Three buttons underneath: "Stop medication", "Document non-adherence", "Report adverse reaction". I read all of it before touching anything.
   [wanted] To record that she quit taking it herself two weeks ago. "Okay. She stopped it, not us. Nobody discontinued the order, so 'Stop medication' isn't mine to press, that's discontinuing the order and that's the provider's call. She didn't tell me about a reaction either, so not the third one. Patient stopped on her own, that's non-adherence. Pretty sure, call it 85 percent. I'd expect it to ask me when she stopped and why."
   [did] Clicked "Document non-adherence".
   [result] No form, no questions. The status changed straight to "Active order (patient not taking)" and a line appeared at the bottom: "Non-adherence documented on the chart."
   [target] "Document non-adherence" (button)
2. [url] http://127.0.0.1:8377/domain-vocabulary.html
   [saw] Same page. Lisinopril, 10 mg daily, "Active order (patient not taking)". The same three buttons. "Non-adherence documented on the chart."
   [wanted] Somewhere to put "stopped two weeks ago, patient's own decision" and a reason. "That's it? It didn't ask me anything. Where do I put the two weeks? Where do I say why?" I read the page again for a note field, a date, an edit link. There isn't one. The only controls are the same three buttons and none of them is a note.
   [did] Nothing further. I'm not pressing "Document non-adherence" again in case it logs it twice, and I'm not pressing "Stop medication" just to see what happens on a real chart.
   [result] Stopped here. The status is accurate as far as it goes. Order still active, patient not taking it.
   [target] none

## Friction moments
- Step 1: The button recorded immediately with no chance to enter anything. "It didn't ask me anything." I expected a date stopped and a reason before it wrote to the chart. severity: annoyance
  [target] "Document non-adherence" (button)
- Step 2: Nowhere to record that she stopped two weeks ago or that it was her own decision. "Where do I put the two weeks?" The chart says "patient not taking" with no since-when, which is the part the provider will ask me about. severity: delay (I would have to go write it somewhere else)
  [absent] "a date field or note field to record when and why the patient stopped taking the medication"
- Step 1: A moment's hesitation at "Stop medication" sitting first in the list. It reads like the obvious button for "she stopped her medication" if you are moving fast. I knew it meant discontinuing the order, but nothing on the button says so. severity: annoyance
  [target] "Stop medication" (button)

## Missing-things noticed
- No date stopped, no reason, no free-text note. "Patient not taking" with no duration is half a chart entry.
- No who-and-when on the entry. It does not show that I documented it or at what time. On a shared desk computer that matters.
- No sign the prescriber gets told. Blood pressure medication, two weeks off it, and the order still shows active. I'd expect a flag or a task to the provider. I saw nothing.
- No way to undo or correct it. If I had hit the wrong button there is nothing visible to take it back.
- No confirmation before it wrote to the chart. One click and it was done.

## Debrief (in character; opinions, not evidence)
- What were you trying to do, in your own words?
  Get it on her chart that she quit her lisinopril by herself two weeks ago, so the provider sees the order is still there but she isn't taking it.
- Where did you struggle most?
  Not with finding the button. After. It took the click and gave me nowhere to put the two weeks or the reason. I'd end up writing that in a visit note somewhere else, which is the same job twice.
- Did you trust what the system told you? Why/why not?
  Partly. The status line changed in front of me, so I believe it recorded something. But "documented on the chart" with no date, no name, no detail, I don't know what exactly it documented or who sees it. I wouldn't assume the doctor knows.
- Would you use this again / recommend it?
  I'd use it because it's what's on the desk. It was quick. I wouldn't call it finished charting, and I wouldn't recommend it to anyone as is, not for a blood pressure med where the "since when" is the whole point.
