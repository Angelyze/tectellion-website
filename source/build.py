"""Build ../index.html from page.html, page.js and any.woff2."""
import base64
from pathlib import Path

src = Path(__file__).resolve().parent
html = (src / "page.html").read_text(encoding="utf-8")
font = base64.b64encode((src / "any.woff2").read_bytes()).decode()
script = (src / "page.js").read_text(encoding="utf-8").strip()
html = html.replace("__FONT__", font).replace("__SCRIPT__", script)
(src.parent / "index.html").write_text(html, encoding="utf-8", newline="\n")
