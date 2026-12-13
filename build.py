"""Regenerates index.html and api/*.json from src/. Run: python3 build.py"""
import pathlib, subprocess
root = pathlib.Path(__file__).resolve().parent
src = root / "src"
html = (src / "index.template.html").read_text(encoding="utf-8")
html = html.replace("/*CONTENT*/", (src / "content.js").read_text(encoding="utf-8"))
(root / "index.html").write_text(html, encoding="utf-8")
print("index.html")
subprocess.run(["node", str(src / "gen_api.js"), str(root / "api")], check=True)
