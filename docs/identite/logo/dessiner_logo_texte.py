"""Dessine le logo « URBAN+ » en Familjen Grotesk, lettres converties en tracés.

Nécessite : pip install fonttools brotli
"""

from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

FOLDER = Path(__file__).parent
FONT_FILE = FOLDER.parents[2] / "site" / "src" / "assets" / "fonts" / "familjen-grotesk-latin-wght-normal.woff2"
WEIGHT = 600
TRACKING = -2
PLUS_SIZE = 42
PLUS_STROKE = 13
PLUS_GAP = 7

font = instantiateVariableFont(TTFont(FONT_FILE), {"wght": WEIGHT})
glyphs = font.getGlyphSet()
glyph_names = font.getBestCmap()


def glyph_bounds(letter):
    """Renvoie les limites (gauche, bas, droite, haut) d'une lettre."""
    pen = BoundsPen(glyphs)
    glyphs[glyph_names[ord(letter)]].draw(pen)
    return pen.bounds


scale = 100 / glyph_bounds("H")[3]
x = -glyph_bounds("U")[0] * scale
word = ""
for letter in "URBAN":
    glyph = glyphs[glyph_names[ord(letter)]]
    pen = SVGPathPen(glyphs, ntos=lambda value: f"{value:.1f}")
    glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, 100)))
    word += pen.getCommands()
    right_edge = x + glyph_bounds(letter)[2] * scale
    x += glyph.width * scale + TRACKING

plus_left = right_edge + PLUS_GAP
arm = (PLUS_SIZE - PLUS_STROKE) / 2
plus = (
    f"M{plus_left + arm:.1f} 0h{PLUS_STROKE}v{arm}h{arm}v{PLUS_STROKE}h-{arm}v{arm}"
    f"h-{PLUS_STROKE}v-{arm}h-{arm}v-{PLUS_STROKE}h{arm}Z"
)
for suffix, color in (("noir", "#000"), ("blanc", "#fff")):
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -2 {plus_left + PLUS_SIZE:.1f} 104" role="img">'
        f'<title>Urban+</title><path fill="{color}" d="{word}{plus}"/></svg>\n'
    )
    (FOLDER / f"urban-plus-texte-{suffix}.svg").write_text(svg, encoding="utf-8", newline="\n")
