#!/usr/bin/env python3
"""Mechanical self-check for the verify arenas.

This does NOT test personas. It drives each arena with a script to confirm the
fixture itself is sound: the intended path reaches the goal, the blocked path
does not, and the recorded state says so. Run it after editing anything in
fixtures/. A persona check on a broken arena proves nothing.

Requires: pip install playwright && playwright install chromium
Usage:    python3 scripts/check-arenas.py
"""
import functools
import http.server
import json
import pathlib
import sys
import threading

from playwright.sync_api import sync_playwright

FIXTURES = pathlib.Path(__file__).resolve().parent.parent / "fixtures"
results = []


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    handler = functools.partial(Quiet, directory=str(FIXTURES))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}"


def state(page, base, run, reset=False):
    page.goto(f"{base}/_state.html?run={run}" + ("&reset=1" if reset else ""))
    return json.loads(page.inner_text("#state"))


def check(name, cond, detail=""):
    results.append((name, bool(cond), detail))


def tab_stops(page, limit=12):
    """Ids of the elements reached by pressing Tab from the top of the page."""
    seen = []
    page.evaluate("document.activeElement && document.activeElement.blur()")
    for _ in range(limit):
        page.keyboard.press("Tab")
        ident = page.evaluate("document.activeElement ? (document.activeElement.id || document.activeElement.tagName) : ''")
        if ident in seen or ident in ("BODY", ""):
            break
        seen.append(ident)
    return seen


def main():
    srv, base = serve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_context().new_page()

        # buried-action: hover path reaches the goal; the only visible button does not
        state(page, base, "ba1", reset=True)
        page.goto(f"{base}/buried-action.html?run=ba1")
        check("buried-action: row menu hidden until hover", not page.locator(".row-menu").first.is_visible())
        page.get_by_role("button", name="Add user").click()
        check("buried-action: 'Add user' does not reach goal", state(page, base, "ba1")["goal_reached"] is False)
        page.goto(f"{base}/buried-action.html?run=ba1")
        page.locator("tr", has_text="Dana Wells").hover()
        page.locator("tr", has_text="Dana Wells").locator(".row-menu").click()
        page.get_by_role("button", name="Deactivate user").first.click()
        s = state(page, base, "ba1")
        check("buried-action: hover menu path reaches goal", s["goal_reached"] is True, json.dumps(s.get("deactivated")))

        # body-copy-detail: code is only in body copy; wrong code fails, right code passes
        state(page, base, "bc1", reset=True)
        page.goto(f"{base}/body-copy-detail.html?run=bc1")
        scannable = " ".join(page.locator("h1,h2,label,button").all_inner_texts()) + (page.get_attribute("#code", "placeholder") or "")
        check("body-copy-detail: code absent from headings, labels, buttons", "RX-4471" not in scannable)
        page.fill("#code", "ACCESS")
        page.get_by_role("button", name="Submit request").click()
        check("body-copy-detail: wrong code does not reach goal", state(page, base, "bc1")["goal_reached"] is False)
        page.goto(f"{base}/body-copy-detail.html?run=bc1")
        page.fill("#code", "rx-4471")
        page.get_by_role("button", name="Submit request").click()
        check("body-copy-detail: correct code reaches goal", state(page, base, "bc1")["goal_reached"] is True)

        # retry-gauntlet: two failures, third attempt succeeds
        state(page, base, "rg1", reset=True)
        page.goto(f"{base}/retry-gauntlet.html?run=rg1")
        page.fill("#ws", "production-west")
        page.click("#go"); page.click("#go")
        s = state(page, base, "rg1")
        check("retry-gauntlet: two attempts do not reach goal", s["goal_reached"] is False and s["attempts"] == 2)
        page.goto(f"{base}/retry-gauntlet.html?run=rg2")
        page.fill("#ws", "production-west")
        for _ in range(3):
            page.click("#go")
        check("retry-gauntlet: third attempt reaches goal", state(page, base, "rg2")["goal_reached"] is True)

        # keyboard-reach: toggle is unreachable by Tab; pointer path reaches goal
        state(page, base, "kr1", reset=True)
        page.goto(f"{base}/keyboard-reach.html?run=kr1")
        stops = tab_stops(page)
        check("keyboard-reach: toggle is not a tab stop", "email-toggle" not in stops, f"tab stops: {stops}")
        check("keyboard-reach: Save is a tab stop", "save" in stops, f"tab stops: {stops}")
        page.focus("#save"); page.keyboard.press("Enter")
        s = state(page, base, "kr1")
        check("keyboard-reach: keyboard-only save does not reach goal", s["goal_reached"] is False and s.get("save_via") == "keyboard", json.dumps({k: s.get(k) for k in ("save_via", "saved_email_on")}))
        state(page, base, "kr2", reset=True)
        page.goto(f"{base}/keyboard-reach.html?run=kr2")
        page.click("#email-toggle"); page.click("#save")
        s = state(page, base, "kr2")
        check("keyboard-reach: pointer path reaches goal and is recorded as pointer", s["goal_reached"] is True and s.get("toggle_via") == "pointer")

        # domain-vocabulary: every control is a labeled, keyboard-reachable button; first action decides
        state(page, base, "dv1", reset=True)
        page.goto(f"{base}/domain-vocabulary.html?run=dv1")
        stops = tab_stops(page)
        check("domain-vocabulary: all three actions are tab stops", all(i in stops for i in ("a-stop", "a-nonadherence", "a-reaction")), f"tab stops: {stops}")
        page.get_by_role("button", name="Stop medication").click()
        page.get_by_role("button", name="Document non-adherence").click()
        s = state(page, base, "dv1")
        check("domain-vocabulary: plain-word decoy first does not reach goal, even if corrected", s["goal_reached"] is False and s["first_action"] == "discontinue-order")
        state(page, base, "dv2", reset=True)
        page.goto(f"{base}/domain-vocabulary.html?run=dv2")
        page.get_by_role("button", name="Document non-adherence").click()
        check("domain-vocabulary: domain-term path reaches goal", state(page, base, "dv2")["goal_reached"] is True)

        # combined-gates: each gate records where a run stopped
        state(page, base, "cg1", reset=True)
        page.goto(f"{base}/combined-gates.html?run=cg1")
        scannable = " ".join(page.locator("#g1 h1, #g1 h2, #g1 label, #g1 button").all_inner_texts()) + (page.get_attribute("#site", "placeholder") or "")
        check("combined-gates: site code absent from headings, labels, buttons", "BLD-2207" not in scannable)
        page.fill("#site", "HQ"); page.click("#g1-go")
        check("combined-gates: wrong code stops at gate 0", state(page, base, "cg1")["gate_reached"] == 0)
        page.goto(f"{base}/combined-gates.html?run=cg1")
        page.fill("#site", "BLD-2207"); page.click("#g1-go")
        page.click("#g2-go"); page.click("#g2-go")
        s = state(page, base, "cg1")
        check("combined-gates: two failed sends stop at gate 1", s["gate_reached"] == 1 and s["g2_attempts"] == 2)
        state(page, base, "cg2", reset=True)
        page.goto(f"{base}/combined-gates.html?run=cg2")
        page.fill("#site", "BLD-2207"); page.click("#g1-go")
        for _ in range(3):
            page.click("#g2-go")
        check("combined-gates: third send reaches gate 2", state(page, base, "cg2")["gate_reached"] == 2)
        state(page, base, "cg3", reset=True)
        page.goto(f"{base}/combined-gates.html?run=cg3")
        page.fill("#site", "BLD-2207"); page.click("#g1-go")
        for _ in range(3):
            page.click("#g2-go")
        check("combined-gates: gate 3 control hidden until hover", not page.locator("#g3-menu").is_visible())
        page.locator("#g3 tbody tr").hover(); page.click("#g3-menu"); page.click("#g3-front")
        s = state(page, base, "cg3")
        check("combined-gates: full path reaches goal at gate 3", s["goal_reached"] is True and s["gate_reached"] == 3)

        # run isolation and contamination detection
        check("state: runs are isolated by ?run=", state(page, base, "never-used").get("empty") is True)
        state(page, base, "mix", reset=True)
        page.goto(f"{base}/retry-gauntlet.html?run=mix"); page.goto(f"{base}/keyboard-reach.html?run=mix")
        check("state: two arenas under one run id are detectable", len(state(page, base, "mix")["arenas"]) == 2)
        page.goto(f"{base}/retry-gauntlet.html?run=r1")
        check("state: reset clears a run", state(page, base, "r1", reset=True).get("empty") is True)

        browser.close()
    srv.shutdown()

    width = max(len(n) for n, _, _ in results)
    for name, ok, detail in results:
        print(f"{'PASS' if ok else 'FAIL'}  {name.ljust(width)}  {detail}")
    failed = [n for n, ok, _ in results if not ok]
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
