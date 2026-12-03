"""Gera ../index.html a partir de src.html + sprites.json (sprites embutidos em base64)."""
import pathlib
here = pathlib.Path(__file__).parent
src = (here / "src.html").read_text()
assert "/*SPRITES*/{}" in src, "marcador de sprites não encontrado em src.html"
(here.parent / "index.html").write_text(src.replace("/*SPRITES*/{}", (here / "sprites.json").read_text()))
print("index.html gerado")
