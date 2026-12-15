# -*- coding: utf-8 -*-
"""
Scènes « néon » pour les vidéos Canal Rouge (style demandé le 03/12/2026).
=========================================================================
Fond bleu nuit étoilé, titre néon lumineux, bonshommes en bâtons sur une ligne de sol,
étiquettes / piles / icônes qui s'allument une par une, cercle de protection,
compteur néon, et sous-titres blancs qui s'écrivent mot à mot (mot suivant en gris).

Langage : Python 3 (Pillow + NumPy). Aucune dépendance de plus que le moteur de montage.

Utilisation dans un SEGMENT du moteur (clé « neon ») :
    neon=dict(
        title="LE VRAI CALCUL", color="orange",          # titre néon (couleur : voir COULEURS)
        badge=("L'AIR DÉBORDÉ", "bleu"),                  # petit cadre sous le titre (facultatif)
        people=[dict(x=0.12, label="MACRON"),             # bonshommes : x en fraction de largeur
                dict(x=0.88, label="TOI", color="vert", walk=False)],
        tags=[("FIABLES", "vert"), ("CONSCIENCIEUX", "vert")],   # étiquettes qui s'allument une à une
        tags_at="gauche",                                 # « gauche », « haut » ou « centre »
        strike=True,                                      # barre les étiquettes à la fin (facultatif)
        stack=(6, "jaune"),                               # pile de barres qui monte (facultatif)
        icons=("soleil", 3, "orange"),                    # rangée d'icônes : soleil, oeil, euro, croix, coche
        circle=0,                                         # cercle de protection autour du bonhomme n° 0
        number=dict(n=1314, fmt="+{} Md€", color="rouge", label="de dette depuis 2017"),
        alert=("RECONNAISSANCE : 0", "rouge"),           # cadre d'alerte qui clignote (facultatif)
    )
Démo autonome : python3 branding/neon.py sortie.mp4
"""
import math
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1920
FONT_BLACK = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FONT_BOLD = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
FONT_XBOLD = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"

COULEURS = {                     # néons (bleu-blanc-rouge en priorité, plus les accents de la référence)
    "blanc": (235, 240, 255), "bleu": (90, 160, 255), "rouge": (255, 70, 70), "orange": (255, 120, 40),
    "jaune": (255, 200, 60), "vert": (80, 230, 170), "rose": (255, 90, 200), "gris": (150, 160, 185),
}
BG_CENTRE, BG_BORD = (14, 24, 46), (4, 8, 18)
SOL_Y = int(H * 0.60)
TITRE_Y = int(H * 0.275)
SOUS_TITRE_Y = int(H * 0.70)

_fonts, _cache = {}, {}


def font(path, size):
    k = (path, size)
    if k not in _fonts:
        _fonts[k] = ImageFont.truetype(path, size)
    return _fonts[k]


def col(name, a=255):
    c = COULEURS.get(name, name) if isinstance(name, str) else name
    return tuple(c[:3]) + (a,)


def ease(x):
    x = max(0.0, min(1.0, x))
    return 1 - (1 - x) ** 3


# ---------------------------------------------------------------------------
# Fond : dégradé radial bleu nuit + étoiles qui scintillent (précalculés)
# ---------------------------------------------------------------------------
def _fond():
    if "fond" not in _cache:
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H * 0.42) / (H * 0.55)) ** 2).clip(0, 1)[..., None]
        arr = np.array(BG_CENTRE) * (1 - r) + np.array(BG_BORD) * r
        _cache["fond"] = arr.astype(np.float32)
        rng = np.random.default_rng(7)
        _cache["etoiles"] = [(rng.uniform(0, W), rng.uniform(0, H), rng.uniform(1.2, 3.2), rng.uniform(0, 6.28),
                              rng.uniform(0.4, 1.6)) for _ in range(70)]
    return _cache["fond"]


def _etoiles(d, t):
    for x, y, s, ph, sp in _cache["etoiles"]:
        a = int(70 + 70 * math.sin(t * sp + ph))
        y2 = (y - t * 6 * sp) % H                       # dérive très lente vers le haut
        d.ellipse([x - s, y2 - s, x + s, y2 + s], fill=(200, 215, 255, max(a, 0)))


# ---------------------------------------------------------------------------
# Primitives néon (dessinées sur un calque « lumière » qui sera flouté pour le halo)
# ---------------------------------------------------------------------------
def _texte_centre(d, txt, y, f, c, x=W / 2):
    d.text((x, y), txt, font=f, fill=c, anchor="mm")


def _cadre(d, box, c, width=5, radius=14, fill_a=40):
    d.rounded_rectangle(box, radius=radius, outline=c, width=width, fill=c[:3] + (fill_a,))


def _bonhomme(d, x, sol, c, echelle=1.0, phase=0.0, bras=0.0):
    """Bonhomme en bâtons : tête ronde, corps, bras, jambes. phase > 0 : il marche."""
    s = echelle
    tete_r, cou, corps, jambe = 26 * s, 64 * s, 120 * s, 120 * s
    hanche = sol - jambe
    epaule = hanche - corps + 18 * s
    lw = max(4, int(7 * s))
    pas = math.sin(phase) * 24 * s
    d.line([x, hanche, x - 26 * s + pas, sol], fill=c, width=lw)                 # jambes
    d.line([x, hanche, x + 26 * s - pas, sol], fill=c, width=lw)
    d.line([x, hanche, x, hanche - corps], fill=c, width=lw)                     # corps
    d.line([x, epaule, x - 34 * s - pas * 0.5, epaule + 70 * s - bras], fill=c, width=lw)   # bras
    d.line([x, epaule, x + 34 * s + pas * 0.5, epaule + 70 * s + bras], fill=c, width=lw)
    cy = hanche - corps - tete_r - 4 * s
    d.ellipse([x - tete_r, cy - tete_r, x + tete_r, cy + tete_r], fill=c)        # tête pleine
    return cy - tete_r


def _icone(d, kind, cx, cy, r, c, lt):
    if kind == "soleil":
        d.ellipse([cx - r * 0.55, cy - r * 0.55, cx + r * 0.55, cy + r * 0.55], outline=c, width=6)
        for k in range(8):
            a = k * math.pi / 4 + lt * 0.8
            d.line([cx + math.cos(a) * r * 0.72, cy + math.sin(a) * r * 0.72,
                    cx + math.cos(a) * r, cy + math.sin(a) * r], fill=c, width=6)
    elif kind == "oeil":
        d.ellipse([cx - r, cy - r * 0.55, cx + r, cy + r * 0.55], outline=c, width=6)
        ox = math.sin(lt * 1.3) * r * 0.25
        d.ellipse([cx + ox - r * 0.28, cy - r * 0.28, cx + ox + r * 0.28, cy + r * 0.28], fill=c)
    elif kind == "euro":
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=c, width=6)
        d.text((cx, cy), "€", font=font(FONT_BLACK, int(r * 1.2)), fill=c, anchor="mm")
    elif kind == "croix":
        d.line([cx - r, cy - r, cx + r, cy + r], fill=c, width=10)
        d.line([cx - r, cy + r, cx + r, cy - r], fill=c, width=10)
    elif kind == "coche":
        d.line([cx - r, cy, cx - r * 0.2, cy + r * 0.7, cx + r, cy - r * 0.8], fill=c, width=10, joint="curve")


def _apparition(i, n, dur, debut=0.12, fin=0.72):
    """Instant (s) d'apparition de l'élément i sur n, réparti sur la séquence."""
    if n <= 1:
        return dur * debut
    return dur * (debut + (fin - debut) * i / (n - 1))


# ---------------------------------------------------------------------------
# Scène complète
# ---------------------------------------------------------------------------
def scene(spec, lt, dur, t, mots=None, chunks=None):
    """Renvoie une image RGB (PIL) de la scène néon à l'instant lt (s) dans une séquence de durée dur.
    mots / chunks : minutage mot à mot du moteur (dict word, t) pour les sous-titres."""
    fond = _fond()
    lum = Image.new("RGBA", (W, H), (0, 0, 0, 0))          # calque lumineux (halo)
    net = Image.new("RGBA", (W, H), (0, 0, 0, 0))          # calque net (traits fins, textes)
    dl, dn = ImageDraw.Draw(lum), ImageDraw.Draw(net)
    _etoiles(dn, t)

    # --- titre néon (allumage avec clignotement)
    if spec.get("title"):
        c = col(spec.get("color", "orange"))
        on = 1.0 if lt > 0.35 else (0.3 if int(lt * 20) % 2 else 1.0) * ease(lt / 0.35)
        f = font(FONT_BLACK, 74)
        while dn.textlength(spec["title"], font=f) > W - 120 and f.size > 44:
            f = font(FONT_BLACK, f.size - 2)
        cc = c[:3] + (int(255 * on),)
        _texte_centre(dl, spec["title"], TITRE_Y, f, cc)
        _texte_centre(dn, spec["title"], TITRE_Y, f, cc)
    y_badge = TITRE_Y + 78
    if spec.get("badge"):
        txt, cname = spec["badge"]
        a = ease((lt - 0.5) / 0.3)
        if a > 0:
            c = col(cname, int(255 * a))
            f = font(FONT_XBOLD, 30)
            tw = dn.textlength(txt, font=f)
            box = [W / 2 - tw / 2 - 26, y_badge - 26, W / 2 + tw / 2 + 26, y_badge + 26]
            _cadre(dl, box, c, width=4)
            _cadre(dn, box, c, width=3, fill_a=0)
            _texte_centre(dn, txt, y_badge, f, (255, 255, 255, int(235 * a)))

    # --- sol
    dn.line([60, SOL_Y, W - 60, SOL_Y], fill=(120, 140, 190, 110), width=3)

    # --- rangée d'icônes
    if spec.get("icons"):
        kind, n, cname = spec["icons"]
        for k in range(n):
            a = ease((lt - _apparition(k, n, dur, 0.15, 0.45)) / 0.25)
            if a <= 0:
                continue
            cx = W / 2 + (k - (n - 1) / 2) * 170
            _icone(dl, kind, cx, y_badge + 140, 54, col(cname, int(255 * a)), lt)
            _icone(dn, kind, cx, y_badge + 140, 54, col(cname, int(255 * a)), lt)

    # --- étiquettes qui s'allument une par une
    tags = spec.get("tags", [])
    pos = spec.get("tags_at", "gauche")
    for k, (txt, cname) in enumerate(tags):
        tk = _apparition(k, len(tags), dur)
        a = ease((lt - tk) / 0.25)
        if a <= 0:
            continue
        f = font(FONT_XBOLD, 34)
        tw = dn.textlength(txt, font=f)
        if pos == "haut":
            cx, cy = W / 2 + (k - (len(tags) - 1) / 2) * (tw + 90), y_badge + 150
        elif pos == "centre":
            cx, cy = W / 2, SOL_Y - 540 + k * 84
        else:
            cx, cy = 60 + 30 + max(tw, 260) / 2, SOL_Y - 540 + k * 84
        c = col(cname, int(255 * a))
        box = [cx - max(tw, 260) / 2 - 30, cy - 34, cx + max(tw, 260) / 2 + 30, cy + 34]
        _cadre(dl, box, c, width=5)
        _cadre(dn, box, c, width=3, fill_a=35)
        _texte_centre(dn, txt, cy, f, (255, 255, 255, int(240 * a)), x=cx)
        if spec.get("strike") and lt > dur * 0.8:
            s = ease((lt - dur * 0.8) / 0.25)
            dl.line([box[0] - 10, cy, box[0] - 10 + (box[2] - box[0] + 20) * s, cy], fill=col("rouge"), width=7)
            dn.line([box[0] - 10, cy, box[0] - 10 + (box[2] - box[0] + 20) * s, cy], fill=col("rouge"), width=5)

    # --- pile de barres qui monte
    if spec.get("stack"):
        n, cname = spec["stack"]
        for k in range(n):
            a = ease((lt - _apparition(k, n, dur, 0.15, 0.75)) / 0.2)
            if a <= 0:
                continue
            y = SOL_Y - 140 - k * 56 - (1 - a) * 40
            box = [W * 0.47, y - 22, W * 0.47 + 200, y + 22]
            c = col(cname, int(255 * a))
            _cadre(dl, box, c, width=5, radius=6)
            _cadre(dn, box, c, width=3, radius=6, fill_a=45)

    # --- bonshommes
    people = spec.get("people", [])
    for k, p in enumerate(people):
        a = ease((lt - 0.08 * k) / 0.3)
        if a <= 0:
            continue
        cname = p.get("color", "blanc")
        c = col(cname, int(255 * a))
        x = W * p["x"]
        phase = 0.0
        if p.get("walk"):
            x += math.sin(lt * 0.9) * 120
            phase = lt * 7
        ech = p.get("scale", 0.75 if spec.get("number") else 1.0)
        x += math.sin(t * 1.3 + k * 2) * 6                  # balancement léger, jamais figé
        haut = _bonhomme(dn, x, SOL_Y, c, ech, phase, bras=math.sin(lt * 2.4 + k) * 16)
        if cname != "blanc":
            _bonhomme(dl, x, SOL_Y, c, ech, phase)
        if p.get("label"):
            dn.text((x, SOL_Y + 34), " ".join(p["label"]), font=font(FONT_BOLD, 22),
                    fill=(150, 165, 200, int(220 * a)), anchor="mm")
        if spec.get("circle") == k:
            r = 210 * ech
            s = ease((lt - 0.4) / 0.4)
            if s > 0:
                cc = col(spec.get("circle_color", "bleu"), int(255 * s))
                cy = SOL_Y - 150 * ech
                dl.ellipse([x - r, cy - r, x + r, cy + r], outline=cc, width=8)
                dn.ellipse([x - r, cy - r, x + r, cy + r], outline=cc, width=4)
        if p.get("say"):
            sa = ease((lt - dur * 0.3) / 0.3)
            if sa > 0:
                f = font(FONT_BOLD, 28)
                tw = dn.textlength(p["say"], font=f)
                bx = [x - tw / 2 - 22, haut - 90, x + tw / 2 + 22, haut - 36]
                _cadre(dn, bx, (235, 240, 255, int(230 * sa)), width=3, fill_a=0)
                _texte_centre(dn, p["say"], haut - 63, f, (235, 240, 255, int(235 * sa)), x=x)

    # --- compteur néon
    if spec.get("number"):
        nb = spec["number"]
        v = nb["n"] * ease(lt / max(0.9, dur * 0.25))
        div = nb.get("div")
        val = f"{v / div:.{nb.get('decimals', 1)}f}".replace(".", ",") if div else f"{int(round(v)):,}".replace(",", " ")
        txt = nb.get("fmt", "{}").format(val)
        f = font(FONT_BLACK, 150)
        while dn.textlength(txt, font=f) > W - 140 and f.size > 70:
            f = font(FONT_BLACK, f.size - 4)
        c = col(nb.get("color", "rouge"))
        y = SOL_Y - 400 if spec.get("people") else SOL_Y - 330
        _texte_centre(dl, txt, y, f, c)
        _texte_centre(dn, txt, y, f, c)
        if nb.get("label"):
            lf = font(FONT_BOLD, 34)
            while dn.textlength(nb["label"], font=lf) > W - 140 and lf.size > 20:
                lf = font(FONT_BOLD, lf.size - 1)
            _texte_centre(dn, nb["label"], y + 100, lf, (225, 232, 255, 230))

    # --- citation dans un cadre néon (texte sur plusieurs lignes + auteur)
    if spec.get("quote"):
        q = spec["quote"]
        a = ease((lt - 0.3) / 0.35)
        if a > 0:
            f = font(FONT_XBOLD, 44)
            mots, lignes, cur = q["text"].split(), [], ""
            for m in mots:
                if dn.textlength((cur + " " + m).strip(), font=f) > W - 260 and cur:
                    lignes.append(cur); cur = m
                else:
                    cur = (cur + " " + m).strip()
            lignes.append(cur)
            hh = 58 * len(lignes) + 90
            y0 = SOL_Y - 70 - hh if not spec.get("people") else TITRE_Y + 140
            box = [90, y0, W - 90, y0 + hh]
            c = col(q.get("color", "blanc"), int(255 * a))
            _cadre(dl, box, c, width=6, radius=20)
            _cadre(dn, box, c, width=3, radius=20, fill_a=30)
            for k, li in enumerate(lignes):
                _texte_centre(dn, li, y0 + 50 + k * 58, f, (255, 255, 255, int(250 * a)))
            if q.get("who"):
                wf = font(FONT_BOLD, 28)
                while dn.textlength("— " + q["who"], font=wf) > W - 240 and wf.size > 18:
                    wf = font(FONT_BOLD, wf.size - 1)
                _texte_centre(dn, "— " + q["who"], y0 + hh - 32, wf, (170, 185, 220, int(240 * a)))

    # --- cadre d'alerte qui clignote
    if spec.get("alert"):
        txt, cname = spec["alert"]
        a = ease((lt - dur * 0.55) / 0.2)
        if a > 0:
            blink = 1.0 if int(lt * 3) % 2 == 0 else 0.55
            c = col(cname, int(255 * a * blink))
            f = font(FONT_BLACK, 36)
            tw = dn.textlength(txt, font=f)
            box = [W / 2 - tw / 2 - 34, SOL_Y - 90, W / 2 + tw / 2 + 34, SOL_Y - 28]
            _cadre(dl, box, c, width=6)
            _cadre(dn, box, c, width=3, fill_a=60)
            _texte_centre(dn, txt, SOL_Y - 59, f, (255, 255, 255, int(255 * a)))

    # --- sous-titres : mots du groupe courant, mot suivant en gris (comme la référence)
    if chunks:
        _sous_titres(dn, chunks, t)

    # --- composition : fond + halo (calque lumineux flouté, en 1/4 de résolution) + net
    petit = lum.resize((W // 4, H // 4), Image.BILINEAR).filter(ImageFilter.GaussianBlur(7))
    halo = np.asarray(petit.resize((W, H), Image.BILINEAR)).astype(np.float32)
    arr = fond.copy()
    arr += halo[..., :3] * (halo[..., 3:4] / 255.0) * (1.45 + 0.35 * math.sin(t * 2.6))   # halo qui respire
    base = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).convert("RGBA")
    base.alpha_composite(net)
    base = base.convert("RGB")
    z = 1.0 + 0.045 * ease(lt / max(dur, 0.5)) + 0.006 * math.sin(t * 1.7)   # caméra : zoom avant lent + respiration
    if z > 1.001:
        zw, zh = int(W * z), int(H * z)
        dy = int(8 * math.sin(t * 1.1))
        base = base.resize((zw, zh), Image.BILINEAR).crop(((zw - W) // 2, (zh - H) // 2 + dy, (zw - W) // 2 + W, (zh - H) // 2 + dy + H))
    return base


CYCLE = ["orange", "bleu", "rouge", "jaune", "rose", "vert"]


def auto_spec(seg, i):
    """Scène néon par défaut pour une séquence qui n'en définit pas : titre = étiquette,
    compteur / tampon / citation / fiches repris du gag du moteur."""
    titre = seg.get("tag", "")
    spec = dict(title=titre, color="rouge" if "PROFITE" in titre else CYCLE[i % len(CYCLE)])
    g = seg.get("gag") or {}
    k = g.get("kind")
    if k == "counter":
        spec["number"] = dict(n=g["n"], fmt=g.get("fmt", "{}"), label=g.get("label", ""), color="jaune",
                              div=g.get("div"), decimals=g.get("decimals", 1))
        spec["people"] = [dict(x=0.5, label="TOI")]
    elif k == "stamp":
        spec["people"] = [dict(x=0.25, label="EUX"), dict(x=0.75, label="TOI", color="bleu")]
        spec["alert"] = (g.get("text", ""), "rouge")
    elif k == "quote":
        spec["quote"] = dict(text=g["text"], who=g.get("who", ""))
    elif k == "whois":
        spec["tags"] = [(p[0] + " · " + p[1], "bleu") for p in g.get("people", [])]
        spec["tags_at"] = "centre"
    elif k == "cta":
        spec.update(title="ABONNE-TOI · PARTAGE", color="rouge",
                    people=[dict(x=0.5, label="TOI", say="Abonne-toi !")])
    elif k != "image":
        spec["people"] = [dict(x=0.5, label="TOI", walk=True)]
    return spec


def _sous_titres(d, chunks, t):
    courant = None
    for c in chunks:
        if t >= c[0]["t"] - 0.02:
            courant = c
    if courant is None:
        return
    f = font(FONT_BOLD, 60)
    x, y, lh = 70, SOUS_TITRE_Y, 76
    lignes, ligne, larg = [], [], 0
    for w in courant:
        tw = d.textlength(w["word"] + " ", font=f)
        if ligne and larg + tw > W - 140:
            lignes.append(ligne)
            ligne, larg = [], 0
        ligne.append((w, tw))
        larg += tw
    if ligne:
        lignes.append(ligne)
    suivant_vu = False
    for li, ligne in enumerate(lignes):
        xx = x
        for w, tw in ligne:
            if t >= w["t"]:
                d.text((xx, y + li * lh), w["word"], font=f, fill=(245, 247, 255, 255), anchor="lm")
            elif not suivant_vu:
                d.text((xx, y + li * lh), w["word"], font=f, fill=(150, 160, 185, 110), anchor="lm")
                suivant_vu = True
            xx += tw


# ---------------------------------------------------------------------------
# Démo autonome (12 s, sans voix) : python3 branding/neon.py sortie.mp4
# ---------------------------------------------------------------------------
def _demo(out):
    fps = 30
    demo = [
        (4.0, dict(title="LE VRAI CALCUL", color="orange", badge=("AIDE À L'UKRAINE", "bleu"),
                   people=[dict(x=0.5, label="TOI", walk=True)], icons=("euro", 3, "jaune")),
         "On a refait le calcul : près de sept euros par mois."),
        (4.0, dict(title="ILS DÉCIDENT POUR TOI", color="rouge",
                   people=[dict(x=0.15, label="BRUXELLES"), dict(x=0.85, label="TOI", color="bleu")],
                   tags=[("45 MILLIARDS", "rouge"), ("GARANTI PAR NOUS", "rouge")], stack=(6, "jaune"),
                   alert=("TON AVIS : 0", "rouge")),
         "Quarante-cinq milliards, garantis par nous, sans débat."),
        (4.0, dict(title="LEUR IMMUNITÉ", color="bleu", people=[dict(x=0.5, label="ÉLYSÉE")], circle=0,
                   badge=("OFFERTE PAR LE SYSTÈME", "orange")),
         "Leur immunité, c'est le système qui la leur offre."),
    ]
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(fps), "-i", "-", "-c:v", "libx264", "-crf", "22", "-pix_fmt", "yuv420p", out],
                         stdin=subprocess.PIPE)
    t0 = 0.0
    for dur, spec, phrase in demo:
        mots = phrase.split()
        words = [dict(word=m, t=t0 + 0.3 + k * (dur - 0.8) / len(mots)) for k, m in enumerate(mots)]
        chunks = [words[i:i + 6] for i in range(0, len(words), 6)]
        for f in range(int(dur * fps)):
            lt = f / fps
            p.stdin.write(scene(spec, lt, dur, t0 + lt, chunks=chunks).tobytes())
        t0 += dur
    p.stdin.close()
    p.wait()


if __name__ == "__main__":
    _demo(sys.argv[1] if len(sys.argv) > 1 else "demo_neon.mp4")
