"""Copy the look of the test pages in fixtures/ into docs/page/arenas.js, which the
project page replays sessions on. Run it again after changing a fixture:

    python3 scripts/build-page.py

Only markup and styles are copied. The scripts stay behind: a replay sets each
page's state itself, from the steps in docs/page/page.js.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAMES = ["buried-action", "body-copy-detail", "retry-gauntlet", "keyboard-reach", "domain-vocabulary"]


def arena(name):
    html = (ROOT / "fixtures" / f"{name}.html").read_text()
    css = re.search(r"<style>(.*?)</style>", html, re.S).group(1)
    body = re.search(r"<body>(.*?)</body>", html, re.S).group(1)
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"^\s*body\s*\{", ".body {", css, flags=re.M)
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"<script.*?</script>", "", body, flags=re.S)
    body = re.sub(r'\s+onclick="[^"]*"', "", body)
    return f'<style>{css.strip()}</style><div class="body">{body.strip()}</div>'


out = "// Made by scripts/build-page.py from fixtures/. Do not edit by hand.\n"
out += "window.ARENAS = " + json.dumps({n: arena(n) for n in NAMES}, indent=1, ensure_ascii=False) + ";\n"
(ROOT / "docs" / "page" / "arenas.js").write_text(out)
