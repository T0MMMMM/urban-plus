"""Dessine les formes de l'en-tête du site (URBAN+, MENU, FERMER), qui servent de masques.

Nécessite : pip install fonttools brotli
"""

from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ASSETS = Path(__file__).parents[3] / "site" / "src" / "assets"
FONT_FILE = ASSETS / "fonts" / "familjen-grotesk-latin-wght-normal.woff2"
# Mêmes réglages que le texte « header » de tokens.css, en millièmes de la taille du texte
WEIGHT = 600
TRACKING = -20
CAP_HEIGHT = 650
# Les lettres rondes dépassent un peu en haut et en bas
OVERSHOOT = 20
PLUS_GAP = 70
PLUS_SIZE = 300
PLUS_STROKE = 93

font = instantiateVariableFont(TTFont(FONT_FILE), {"wght": WEIGHT})
glyphs = font.getGlyphSet()
glyph_names = font.getBestCmap()
scale = 1000 / font["head"].unitsPerEm


def draw_word(word):
    """Renvoie le tracé d'un mot et sa largeur."""
    x = 0
    path = ""
    for letter in word:
        glyph = glyphs[glyph_names[ord(letter)]]
        pen = SVGPathPen(glyphs, ntos=lambda value: f"{value:.0f}")
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, CAP_HEIGHT)))
        path += pen.getCommands()
        x += glyph.width * scale + TRACKING
    return path, x


def draw_plus(left):
    """Renvoie le tracé du plus, aligné sur le haut des capitales."""
    arm = (PLUS_SIZE - PLUS_STROKE) / 2
    return (
        f"M{left + arm:.0f} 0h{PLUS_STROKE}v{arm}h{arm}v{PLUS_STROKE}h-{arm}v{arm}"
        f"h-{PLUS_STROKE}v-{arm}h-{arm}v-{PLUS_STROKE}h{arm}Z"
    )


def save(name, path, width):
    """Enregistre une forme et affiche sa largeur, à reporter dans Header.astro."""
    height = CAP_HEIGHT + 2 * OVERSHOOT
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -{OVERSHOOT} {width:.0f} {height}"><path d="{path}"/></svg>\n'
    (ASSETS / "header" / f"{name}.svg").write_text(svg, encoding="utf-8", newline="\n")
    print(f"{name} : {width / 1000:.3f}em x {height / 1000}em")


for name in ("menu", "fermer"):
    save(name, *draw_word(name.upper()))
logo, logo_width = draw_word("URBAN")
save("logo", logo + draw_plus(logo_width + PLUS_GAP), logo_width + PLUS_GAP + PLUS_SIZE)
