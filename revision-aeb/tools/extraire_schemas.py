#!/usr/bin/env python3
"""Rend les pages illustrées des sujets en PNG 300 dpi et recadre chaque figure.

Prérequis : poppler (pdftoppm) et Pillow.  Usage : python3 tools/extraire_schemas.py
Les cadres sont en points PDF (1/72 pouce, origine en haut à gauche) :
ils restent donc valables si on change la résolution.
"""
import subprocess
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
DPI = 300
PDF = {
    "pacifique": RACINE / "sources/AEB - Sujet zone pacifique - Septembre 2026.pdf",
    "classique": RACINE / "sources/AEB - Sujet zone classique - Septembre 2026.pdf",
    "pacifique-fev": RACINE / "sources/AEB - Sujet zone pacifique - Fevrier 2026.pdf",
    "classique-fev": RACINE / "sources/AEB - Sujet zone classique - Fevrier 2026.pdf",
}
# nom du fichier : (zone, page, (gauche, haut, droite, bas))
FIGURES = {
    "pacifique-q03-pneus": ("pacifique", 2, (85, 334, 530, 584)),
    "pacifique-q09-train-avant": ("pacifique", 3, (108, 468, 504, 811.6)),
    "pacifique-q19-engrenages": ("pacifique", 5, (161, 224, 441, 365)),
    "pacifique-q20-pincement-ouverture": ("pacifique", 5, (95, 492.5, 470, 765)),
    "classique-q08-pivot": ("classique", 3, (134, 131, 468, 415.6)),
    "classique-q10-quatre-temps": ("classique", 3, (78, 588, 530, 774)),
    "classique-q11-relais": ("classique", 4, (62, 118, 196, 242.5)),
    "classique-q19-embrayage": ("classique", 5, (131, 258.8, 475, 481)),
    "pacifique-fev-q01-wankel": ("pacifique-fev", 2, (203, 119.5, 392, 241)),
    "pacifique-fev-q09-esp": ("pacifique-fev", 3, (216, 232, 379, 341)),
    "pacifique-fev-q11-attelage-mobile": ("pacifique-fev", 3, (79.5, 550, 511, 743)),
    "pacifique-fev-q12-servofrein": ("pacifique-fev", 4, (230, 122.5, 366, 252)),
    "pacifique-fev-q13-debitmetre": ("pacifique-fev", 4, (199, 347.5, 396.5, 500.5)),
    "pacifique-fev-q17-organes": ("pacifique-fev", 5, (83, 113, 526, 248)),
    "classique-fev-q04-multimetre": ("classique-fev", 2, (194, 433, 400, 765)),
    "classique-fev-q09-annexe-1": ("classique-fev", 7, (62, 137, 528, 627)),
    "classique-fev-q11-chaine-cinematique": ("classique-fev", 3, (149, 594, 454, 740)),
    "classique-fev-q12-angles": ("classique-fev", 4, (57, 133, 224, 585)),
    "classique-fev-q13-annexe-2": ("classique-fev", 8, (94, 126, 522, 575)),
    "classique-fev-q17-moteur": ("classique-fev", 5, (134, 346, 503, 707)),
    "classique-fev-q18-embrayage": ("classique-fev", 6, (124, 147, 458, 360)),
}

def main() -> None:
    pages, schemas = RACINE / "sources/pages", RACINE / "src/assets/schemas"
    pages.mkdir(parents=True, exist_ok=True)
    schemas.mkdir(parents=True, exist_ok=True)
    for nom, (zone, page, cadre) in FIGURES.items():
        base = pages / f"{zone}-page-{page}"
        subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(page), "-l", str(page),
                        "-png", "-singlefile", str(PDF[zone]), str(base)], check=True)
        image = Image.open(f"{base}.png").convert("RGB")
        figure = image.crop([round(v * DPI / 72) for v in cadre])
        figure.save(schemas / f"{nom}.png", optimize=True)
        print(f"{nom}.png  {figure.width}x{figure.height}")

if __name__ == "__main__":
    main()
