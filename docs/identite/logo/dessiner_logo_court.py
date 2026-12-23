"""Dessine le logo court « URBAN+ » et ses déclinaisons, en noir et en blanc."""

from math import hypot
from pathlib import Path

FOLDER = Path(__file__).parent
HEIGHT = 100


def bowl(start, top, right, bottom, radius):
    """Trace la boucle d'un R ou d'un B, de gauche à droite puis retour."""
    turn = right - radius
    return (
        f"M{start} {top}H{turn}A{radius} {radius} 0 0 1 {right} {top + radius}"
        f"V{bottom - radius}A{radius} {radius} 0 0 1 {turn} {bottom}H{start}"
    )


def letter_a(x, width, flat_top, stroke):
    """Dessine un A sans barre, à sommet pointu ou plat."""
    run = (width - flat_top) / 2
    foot = stroke * hypot(1, run / HEIGHT)
    inner_y = stroke if flat_top else HEIGHT * (1 - (width / 2 - foot) / run)
    inner_x = foot + run * (1 - inner_y / HEIGHT)
    return (
        f"M{x} 100L{x + run:.1f} 0H{x + run + flat_top:.1f}L{x + width} 100H{x + width - foot:.1f}"
        f"L{x + width - inner_x:.1f} {inner_y:.1f}H{x + inner_x:.1f}L{x + foot:.1f} 100Z"
    )


def letter_n(x, width, stroke):
    """Dessine un N dont la diagonale a la même épaisseur que les montants."""
    slope = 1
    for _ in range(20):
        slope = (HEIGHT - stroke * hypot(1, slope)) / width
    drop = slope * (width - stroke)
    return (
        f"M{x} 100V0L{x + width - stroke} {drop:.1f}V0H{x + width}V100"
        f"L{x + stroke} {HEIGHT - drop:.1f}V100Z"
    )


def draw_logo(name, stroke, gaps, corner=None, opening=0, flat_top=0, plus_size=42):
    """Assemble les lettres et le plus, puis enregistre les deux couleurs.

    corner : rayon des angles (None pour des boucles entièrement rondes).
    opening : espace entre le montant et la boucle du R et du B.
    """
    half = stroke / 2
    bowl_start = stroke + opening if opening else half
    lines, shapes = [], []

    turn = corner or 30
    lines.append(f"M{half} 0V{HEIGHT - half - turn}A{turn} {turn} 0 0 0 {half + turn} {HEIGHT - half}H{74 - half - turn}A{turn} {turn} 0 0 0 {74 - half} {HEIGHT - half - turn}V0")

    x = 74 + gaps[0]
    lines.append(f"M{x + half} 0V100" + bowl(x + bowl_start, half, x + 72 - half, 50, corner or (50 - half) / 2))
    foot = stroke * 1.12
    shapes.append(f"M{x + 34} 50H{x + 34 + foot:.1f}L{x + 76} 100H{x + 76 - foot:.1f}Z")

    x += 76 + gaps[1]
    lines.append(
        f"M{x + half} 0V100"
        + bowl(x + bowl_start, half, x + 69 - half, 47, corner or (47 - half) / 2)
        + bowl(x + bowl_start, 47, x + 73 - half, HEIGHT - half, corner or (53 - half) / 2)
    )

    x += 73 + gaps[2]
    shapes.append(letter_a(x, 90, flat_top, stroke))
    x += 90 + gaps[3]
    shapes.append(letter_n(x, 80, stroke))

    x += 80 + max(10, stroke * 0.75)
    middle = plus_size / 2
    lines.append(f"M{x + middle} 0V{plus_size}M{x} {middle}H{x + plus_size}")

    for suffix, color in (("noir", "#000"), ("blanc", "#fff")):
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x + plus_size:g} 100" role="img"><title>Urban+</title>'
            f'<path d="{"".join(lines)}" fill="none" stroke="{color}" stroke-width="{stroke}"/>'
            f'<path d="{"".join(shapes)}" fill="{color}"/></svg>\n'
        )
        (FOLDER / f"urban-plus-{name}-{suffix}.svg").write_text(svg, encoding="utf-8", newline="\n")


draw_logo("lisible", stroke=14, gaps=(38, 38, 30, 32))
draw_logo("lisible-compact", stroke=18, gaps=(20, 17, 9, 11), plus_size=44)
draw_logo("lisible-ouvert", stroke=14, gaps=(34, 34, 26, 28), opening=9)
draw_logo("lisible-carre", stroke=15, gaps=(28, 26, 18, 20), corner=9, flat_top=30)
