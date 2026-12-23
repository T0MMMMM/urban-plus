"""Redessine le logo Urban+ actuel en vectoriel, d'après l'image de 750 pixels du site.

Usage : python docs/identite/logo/dessiner_logo.py
"""
from pathlib import Path

FOLDER = Path(__file__).parent
STROKE = 15

# Le cadre est interrompu par le mot, puis par le plus, posé dans l'axe du montant droit.
FRAME = "M219 498V348H703V498M219 676V832H703V780"
PLUS = "M703 676V759M661.5 717.5H744.5"
# Lettres d'épaisseur régulière, tracées au trait.
ROUND_LETTERS = (
    "M155 538V603A31 31 0 0 0 217 603V538"
    "M362 545.5H321A21 21 0 0 0 321 587.5H354.5V641"
    "M426 545.5H466A21 21 0 0 1 466 587.5H434M466 587.5A23 23 0 0 1 466 633.5H426"
)
# Lettres à diagonales, tracées en surface pour que leurs pointes restent à la hauteur du mot.
POINTED_LETTERS = (
    "M320 587L288 641H306L340 587Z"
    "M551 641L599 538L647 641H630L599 573L568 641Z"
    "M695.5 641V538L764 605.3V538H779V641L710.5 573.7V641Z"
)


def save(name, view_box, paths, color, surface=""):
    """Écrit un SVG à partir de tracés de même épaisseur."""
    lines = "".join(f'<path d="{path}" stroke-width="{width}"/>' for path, width in paths)
    filled = f'<path d="{surface}" fill="{color}"/>' if surface else ""
    (FOLDER / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}" role="img"><title>Urban+</title>'
        f'<g fill="none" stroke="{color}" stroke-miterlimit="10">{lines}</g>{filled}</svg>\n', encoding="utf-8")


# Le symbole garde le cadre et le plus, plus épais pour rester lisible en petit.
SYMBOL = [("M703 600V348H219V832H620", 44), ("M703 660V832M617 746H789", 44)]

# La version courte garde les lettres du logo et place le plus en haut à droite du N.
SHORT_PLUS = "M822 538V586M798 562H846"

for suffix, color in (("noir", "#000"), ("blanc", "#fff")):
    save(f"urban-plus-{suffix}", "121 326 684 528", [(FRAME, STROKE), (PLUS, STROKE), (ROUND_LETTERS, STROKE)], color, POINTED_LETTERS)
    save(f"urban-plus-symbole-{suffix}", "190 304 606 572", SYMBOL, color)
    save(f"urban-plus-court-{suffix}", "147 537 700 105", [(ROUND_LETTERS, STROKE), (SHORT_PLUS, STROKE)], color, POINTED_LETTERS)
