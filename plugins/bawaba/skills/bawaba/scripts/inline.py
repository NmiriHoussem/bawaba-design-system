#!/usr/bin/env python3
"""Bawaba: inline the four local assets of a page into one self-contained HTML file.

Usage: python3 inline.py page.html output.html

Replaces <link rel="stylesheet" href=".../fonts.css|tokens.css|bawaba.css"> with <style> blocks
(fonts.css gets its IBM Plex Sans Arabic WOFF2 files embedded as data URLs, about 290 KB) and
<script src=".../bawaba.js|bawaba-mount.js"> with inline scripts. React stays on jsDelivr.
Assets are looked up next to this script, in ../assets/.
"""
import base64
import re
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"
STYLES = ("fonts.css", "tokens.css", "bawaba.css")
SCRIPTS = ("bawaba.js", "bawaba-mount.js")


def main(src: str, dst: str) -> None:
    html = Path(src).read_text(encoding="utf-8")

    def css(match: re.Match) -> str:
        name = Path(match.group(1)).name
        if name not in STYLES:
            return match.group(0)
        text = (ASSETS / name).read_text(encoding="utf-8").replace("</style", "<\\/style")
        if name == "fonts.css":
            def embed(m: re.Match) -> str:
                data = (ASSETS / m.group(1)).read_bytes()
                return 'url("data:font/woff2;base64,' + base64.b64encode(data).decode("ascii") + '")'
            text = re.sub(r'url\("(fonts/[^"]+\.woff2)"\)', embed, text)
        return f"<style>/* {name} */\n{text}\n</style>"

    def js(match: re.Match) -> str:
        name = Path(match.group(2)).name
        if name not in SCRIPTS:
            return match.group(0)
        text = (ASSETS / name).read_text(encoding="utf-8").replace("</script", "<\\/script")
        return f"<script>/* {name} */\n{text}\n</script>"

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
    html = re.sub(r'<script( defer)? src="([^"]+)"></script>', js, html)
    Path(dst).write_text(html, encoding="utf-8")
    print(f"wrote {dst}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
