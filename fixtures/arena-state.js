/* Arena state recorder for ux-personas fixtures.
   Records facts about what happened in an arena so `verify` can read the
   outcome from page state instead of asking a judge to infer it from prose.
   Nothing here is ever rendered to the participant.

   State lives in localStorage under "uxp-arena:<run>", where <run> is the
   ?run= query parameter. Read or reset it at _state.html?run=<run>. */
(function () {
  var params = new URLSearchParams(location.search);
  var run = params.get('run') || 'default';
  var key = 'uxp-arena:' + run;
  var arena = location.pathname.split('/').pop().replace(/\.html$/, '');

  function read() {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) { return {}; }
  }
  function write(s) {
    try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) { /* storage unavailable: state simply is not recorded */ }
  }

  var s = read();
  s.run = run;
  s.arenas = s.arenas || [];
  if (s.arenas.indexOf(arena) === -1) s.arenas.push(arena);
  s.loads = (s.loads || 0) + 1;
  s.goal_reached = s.goal_reached || false;
  s.events = s.events || [];
  write(s);

  /* uxpRecord(name, patch): append an event and merge patch into the state. */
  window.uxpRecord = function (name, patch) {
    var st = read();
    st.events = st.events || [];
    st.events.push({ n: st.events.length + 1, arena: arena, event: name });
    if (patch) { for (var k in patch) { st[k] = patch[k]; } }
    write(st);
  };
  window.uxpState = read;

  /* How a control was activated: "pointer" or "keyboard". A click event fired
     by Enter/Space on a focused native control has detail === 0. */
  window.uxpVia = function (ev) {
    if (!ev) return 'unknown';
    if (ev.type === 'keydown' || ev.type === 'keyup') return 'keyboard';
    return ev.detail === 0 ? 'keyboard' : 'pointer';
  };
})();
