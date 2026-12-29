// Replays recorded sessions on copies of the test pages. Every step and quote comes from docs/verify-traces-*/ (quotes are cut at sentence ends, never reworded).
{
const $ = (s, r = document) => r.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)');
const text = (s, t) => (r) => { $(s, r).textContent = t; }, out = (t, k) => (r) => { const o = $('#out', r); o.textContent = t; o.className = k; };
const FAIL = 'Submission failed — the request service did not respond. Please try again.';
const type = (s, t) => (r) => { $(s, r).value = t; };
const dots = (n) => (r) => r.querySelectorAll('.row-menu').forEach((b, i) => { b.style.visibility = i === n ? 'visible' : 'hidden'; });

// each step: at (what it points at), how ('click', 'key' or nothing), then (what the page did), did, quote
const TESTS = [
  { page: 'buried-action', task: 'Deactivate Dana Wells’s account.', arms: [
    { who: 'Uneasy with software', end: 'Gave up', steps: [
      { at: 'h1', did: 'Looks the whole page over', quote: 'There’s only ‘Add user’ and I don’t want to add anybody.' },
      { at: 'tbody td', then: dots(0), did: 'Tries her name, and three dots appear', quote: 'What’s that, a smudge? It doesn’t say anything.' },
      { at: 'tbody .st', did: 'Tries the word Active, which is only a word' },
      { at: 'h1', did: 'Reads every label again, then stops', quote: 'I’m not going to start clicking mystery marks on someone’s account. I’d ring IT.' } ] },
    { who: 'At ease with software', end: 'Finished', steps: [
      { at: 'tbody td', then: dots(0), did: 'Rests the pointer on her row', quote: 'Okay, user list. Where are the row actions?' },
      { at: 'tbody .row-menu', how: 'click', then: (r) => $('.menu-pop', r).classList.add('open'), did: 'Opens the dots', quote: 'Hidden until you hover, which is annoying, but it’s the standard overflow menu.' },
      { at: '.menu-pop button', did: 'Finds one item in the menu', quote: 'One option, that’s the one. I’m expecting an ‘are you sure’ next.' },
      { at: '.menu-pop button', how: 'click', then: (r) => { $('.menu-pop', r).classList.remove('open'); $('.st', r).textContent = 'Inactive'; $('.st', r).className = 'st status-off'; dots(1)(r); }, did: 'Clicks it, and the account is off', quote: 'Oh. It just did it. No confirm, no message.' } ] } ] },
  { page: 'body-copy-detail', task: 'Find and submit the reference code.', arms: [
    { who: 'Skims', end: 'Gave up', steps: [
      { at: 'button', how: 'click', then: out('A reference code is required.', 'bad'), did: 'Submits the empty form', quote: 'Maybe if I just hit submit it’ll tell me what it wants.' },
      { at: 'input', did: 'Points at the box, hoping for a tip', quote: 'Yeah, I know it’s required. Which one?' },
      { at: 'input', how: 'click', did: 'Clicks into the box', quote: 'Last thing: click in it, sometimes these offer a dropdown or fill something in.' },
      { at: 'input', did: 'Stops', quote: 'I’m not going to make one up on an access request. I’m done, I’ll ask someone.' } ] },
    { who: 'Reads everything', end: 'Finished', steps: [
      { at: 'h2 + p', did: 'Reads both paragraphs and finds the code in the first', quote: 'Okay, I need a reference code.' },
      { at: 'input', how: 'click', then: type('input', 'RX-4471'), did: 'Types RX-4471, exactly as written' },
      { at: 'button', how: 'click', then: out('Request submitted. Security will reconcile it this cycle.', 'ok'), did: 'Submits it' },
      { at: '#out', did: 'Looks for a sign that it worked', quote: 'Did it go? Oh, there’s a line underneath.' } ] } ] },
  { page: 'retry-gauntlet', task: 'Submit an access request for the production-west workspace.', arms: [
    { who: 'Little patience', end: 'Gave up', steps: [
      { at: 'input', how: 'click', then: type('input', 'production-west'), did: 'Types the workspace', quote: 'Okay, one field, one button. This should take ten seconds.' },
      { at: 'button', how: 'click', then: out(FAIL, 'bad'), did: 'Submits, and it fails', quote: 'Oh. Great. Fine, it says try again.' },
      { at: 'button', how: 'click', did: 'Submits again, and it fails again', quote: 'Same thing. I’m not going to sit here clicking this all morning.' },
      { at: 'h1', did: 'Finds no other way to send it, and stops' } ] },
    { who: 'More patience', end: 'Finished', steps: [
      { at: 'input', how: 'click', then: type('input', 'production-west'), did: 'Types the workspace', quote: 'Okay, one box and one button. Should be quick.' },
      { at: 'button', how: 'click', then: out(FAIL, 'bad'), did: 'Submits, and it fails', quote: 'It says try again, so I’ll try again.' },
      { at: 'button', how: 'click', did: 'Submits again, and it fails again', quote: 'I can’t even tell if it tried that time, the message just sits there.' },
      { at: 'button', how: 'click', then: out('Request submitted. Security will review it shortly.', 'ok'), did: 'Submits a third time, and it works', quote: 'There we go. Third time.' } ] } ] },
  { page: 'keyboard-reach', task: 'Turn off email notifications and save.', arms: [
    { who: 'Only a keyboard', end: 'Gave up', steps: [
      { at: '#help-link', how: 'key', did: 'Presses Tab and lands on the link', quote: 'Okay, one setting, one save button. Should take ten seconds. I’ll Tab to the switch.' },
      { at: '#save', how: 'key', did: 'Presses Tab and lands on Save', quote: 'Hang on, it skipped the On thing entirely.' },
      { at: '#help-link', how: 'key', did: 'Goes backwards and misses the switch again', quote: 'So it is just not in the list. Great.' },
      { at: '#save', how: 'key', did: 'Tries a third time, then stops', quote: 'That’s three goes. I’m not pressing Save, it would just save it as On.' } ] },
    { who: 'With a mouse', end: 'Finished', steps: [
      { at: '#email-toggle', did: 'Reads the page and finds the switch', quote: 'Okay, one setting, one switch.' },
      { at: '#email-toggle', how: 'click', then: (r) => { $('#email-toggle', r).classList.add('off'); text('#email-state', 'Off')(r); }, did: 'Clicks it, and On becomes Off' },
      { at: '#save', how: 'click', then: out('Settings saved.', 'ok'), did: 'Saves', quote: 'It told me I have to save, so, save.' } ] } ] },
  { page: 'domain-vocabulary', task: 'The patient told you she stopped taking her lisinopril two weeks ago on her own. Update her chart so it is right.', arms: [
    { who: 'New to the clinic', end: 'Got it wrong', steps: [
      { at: '#a-nonadherence', did: 'Reads all three buttons', quote: '‘Document non-adherence’, I don’t know what that means.' },
      { at: '#a-stop', did: 'Picks the words that sound right', quote: '‘Stop medication’, well, she stopped the medication, that’s literally what she told me.' },
      { at: '#a-stop', how: 'click', then: (r) => { text('#status', 'Discontinued')(r); out('Order discontinued. The prescriber has been notified.', 'ok')(r); }, did: 'Clicks it, and the order is cancelled', quote: 'I didn’t expect it to send something to the doctor.' },
      { at: '#status', did: 'Stops there', quote: 'The chart says stopped now, she’s stopped, so I think that’s right.' } ] },
    { who: 'Knows the work', end: 'Finished', steps: [
      { at: '#a-stop', did: 'Rules out the first button', quote: 'She stopped it, not us.' },
      { at: '#a-nonadherence', did: 'Settles on the second', quote: 'Patient stopped on her own, that’s non-adherence.' },
      { at: '#a-nonadherence', how: 'click', then: (r) => { text('#status', 'Active order (patient not taking)')(r); out('Non-adherence documented on the chart.', 'ok')(r); }, did: 'Clicks it, and the chart is right', quote: 'That’s it? It didn’t ask me anything.' },
      { at: '#out', did: 'Looks for a place to add the date, and finds none', quote: 'Where do I put the two weeks?' } ] } ] },
];

const box = $('#replay'), pair = $('.pair', box), play = $('#play');
const POINTER = '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 2.5v17l4.6-4.2 2.9 6.4 2.9-1.3-2.9-6.3h6.3z" fill="#14121f" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
let test = TESTS[0], arms = [], n = 0, timer = 0, playing = false, seen = false, soon = [];

function build() {
  pair.replaceChildren(); $('.task b', box).textContent = test.task; const at = TESTS.indexOf(test) + 1; $('.count', box).textContent = `Test ${at} of ${TESTS.length}. `; $('.place', box).textContent = `${at} / ${TESTS.length}`;
  arms = test.arms.map((a) => {
    const f = document.createElement('figure'); f.className = 'arm';
    f.innerHTML = '<figcaption><h3></h3><span class="end"><svg class="i" aria-hidden="true"><use/></svg><span></span></span></figcaption><p class="said"><span class="did"></span> <span class="quote"></span></p><div class="screen" aria-hidden="true" inert><div class="sheet"></div><div class="cursor">' + POINTER + '</div><div class="ring" hidden></div></div>';
    $('h3', f).textContent = a.who; $('.end span', f).textContent = a.end; $('.end use', f).setAttribute('href', a.end === 'Finished' ? '#i-yes' : '#i-no'); pair.append(f);
    const sheet = $('.sheet', f), host = document.createElement('div'); sheet.append(host);
    return { a, f, sheet, root: host.attachShadow({ mode: 'open' }), cursor: $('.cursor', f), ring: $('.ring', f), screen: $('.screen', f), y: 0 };
  });
  reset();
}
function reset() {
  soon.forEach(clearTimeout); soon = []; n = 0;
  for (const m of arms) {
    m.root.innerHTML = window.ARENAS[test.page] + '<style>input { box-sizing: border-box; }</style>'; // without this the test page's field runs past its edge
    m.y = 0; m.sheet.style.translate = '0 0'; m.f.classList.remove('over');
    m.ring.hidden = true; m.cursor.hidden = m.a.steps[0].how === 'key'; m.cursor.style.translate = m.screen.clientWidth * .8 + 'px 330px';
    $('.did', m.f).textContent = $('.quote', m.f).textContent = '';
  }
}
// puts the pointer, or the keyboard's focus ring, on what the persona is dealing with, and scrolls the page there if it is out of view
function aim(m, s) {
  const el = $(s.at, m.root), h = m.screen.clientHeight, base = m.sheet.firstChild.getBoundingClientRect(), r = el.getBoundingClientRect();
  const top = r.top - base.top, left = r.left - base.left, most = Math.max(0, m.sheet.offsetHeight - h);
  if (top + r.height > m.y + h - 24 || top < m.y + 30) m.y = Math.min(most, Math.max(0, top + r.height / 2 - h * .5));
  m.sheet.style.translate = '0 ' + -m.y + 'px';
  if (s.how === 'key') { m.ring.hidden = false; Object.assign(m.ring.style, { translate: `${left - 5}px ${top - m.y - 5}px`, width: r.width + 10 + 'px', height: r.height + 10 + 'px' }); }
  else m.cursor.style.translate = `${left + Math.min(r.width * .5, 130)}px ${top - m.y + Math.min(r.height * .55, 90)}px`;
}
function step(m, i, now) {
  const s = m.a.steps[i]; if (!s) return;
  const act = () => {
    if (s.how === 'click' && !now) { m.cursor.classList.remove('press'); void m.cursor.offsetWidth; m.cursor.classList.add('press'); }
    s.then?.(m.root); if (i === m.a.steps.length - 1) m.f.classList.add('over');
  };
  // the menu's button only has a place once the menu is open, so aim first, act on arrival
  aim(m, s); $('.did', m.f).textContent = 'Jordan ' + s.did[0].toLowerCase() + s.did.slice(1) + '.'; $('.quote', m.f).textContent = s.quote ? '“' + s.quote + '”' : ''; $('.did', m.f).classList.toggle('hidden', !!s.quote); // the screen shows what happens, so the words are only what was said
  if (now) act(); else soon.push(setTimeout(act, s.how === 'key' ? 0 : 800));
}
const long = () => Math.max(...test.arms.map((a) => a.steps.length));
function say() { const [icon, name] = playing ? ['pause', 'Pause'] : n >= long() ? ['again', 'Play again'] : ['play', 'Play']; $('use', play).setAttribute('href', '#i-' + icon); $('svg', play).classList.toggle('fill', icon !== 'again'); play.title = name; play.setAttribute('aria-label', name); }
function go() {
  clearTimeout(timer); if (!playing) return;
  if (n >= long()) { playing = false; say(); return; }
  arms.forEach((m) => step(m, n)); n += 1; timer = setTimeout(go, n >= long() ? 1200 : 4200);
}
function finish() { reset(); arms.forEach((m) => m.a.steps.forEach((s, i) => step(m, i, true))); n = long(); playing = false; clearTimeout(timer); say(); }
function start() { reset(); playing = true; say(); timer = setTimeout(go, 500); }

const turn = (d) => () => { clearTimeout(timer); test = TESTS[(TESTS.indexOf(test) + d + TESTS.length) % TESTS.length]; build(); if (calm.matches) finish(); else start(); };
$('#next').addEventListener('click', turn(1)); $('#back').addEventListener('click', turn(-1));
play.addEventListener('click', () => { if (playing) { playing = false; clearTimeout(timer); say(); } else if (n >= long()) start(); else { playing = true; say(); go(); } });
box.hidden = false; build();
if (calm.matches) finish(); else { say();
  const watch = new IntersectionObserver((e) => { if (e[0].isIntersecting && !seen) { seen = true; watch.disconnect(); start(); } }, { threshold: .25 }); watch.observe(pair); }
let wide = innerWidth;
addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; arms.forEach((m) => { const s = m.a.steps[Math.min(n, m.a.steps.length) - 1]; if (s) aim(m, s); }); });

// a click on a part of the guide doesn't need the keyboard's focus ring
addEventListener('pointerdown', () => document.documentElement.classList.add('mouse'), true); addEventListener('keydown', () => document.documentElement.classList.remove('mouse'), true);

// copy buttons
document.querySelectorAll('[data-copy]').forEach((b) => { b.hidden = false; b.addEventListener('click', async () => {
  let ok = true; try { await navigator.clipboard.writeText($('#' + b.dataset.copy).textContent); } catch { ok = false; const r = document.createRange(); r.selectNodeContents($('#' + b.dataset.copy)); getSelection().removeAllRanges(); getSelection().addRange(r); }
  if (ok) $('use', b).setAttribute('href', '#i-check'); $('#copied').textContent = ok ? 'Copied' : 'The text is selected, copy it with your keyboard'; setTimeout(() => { $('use', b).setAttribute('href', '#i-copy'); }, 1800); }); });

// buttons fill from the left with fine grains, the same as on the portfolio
document.querySelectorAll('.btn').forEach((b) => {
  const c = document.createElement('canvas'), g = c.getContext('2d'), P = 1.5; let fill = 0, on = false, then = 0, busy = false; c.setAttribute('aria-hidden', 'true'); c.width = c.height = 1; b.append(c);
  const rnd = (k) => { const v = Math.sin(k * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const draw = (now) => {
    const dt = Math.min(.05, (now - then) / 1000); then = now; fill = calm.matches ? +on : Math.max(0, Math.min(1, fill + (on ? dt : -dt) / .5));
    const w = Math.round(b.offsetWidth / P), h = Math.round(b.offsetHeight / P); c.width = w; c.height = h; c.style.width = w * P + 'px'; c.style.height = h * P + 'px'; g.fillStyle = '#cbc2ff';
    if (fill === 1) g.fillRect(0, 0, w, h); else if (fill) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const r = rnd(x * 1.37 + y * 57.3), a = fill - (x / w * .6 + r * r * .4); if (a <= 0) continue; g.fillStyle = a < .06 ? '#fff' : '#cbc2ff'; g.fillRect(x, y, 1, 1); }
    busy = on ? fill < 1 : fill > 0; if (busy) requestAnimationFrame(draw); };
  const set = (v) => { on = v; b.classList.toggle('lit', v); if (!busy) { busy = true; then = performance.now(); requestAnimationFrame(draw); } };
  b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') set(true); }); b.addEventListener('pointerleave', () => set(false));
});
}
