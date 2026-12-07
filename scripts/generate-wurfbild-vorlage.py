#!/usr/bin/env python3
"""Erzeugt die kostenlose, druckbare Wurfbild-Vorlage.

Ausgabe: public/downloads/wurfbild-vorlage-handball.pdf

Eine A4-Seite: Kopf mit Feldern für Spieler/in, Spiel, Datum, Mannschaft;
oben das Tor mit neun Zonen, darunter die Spielfeldhälfte mit acht Wurfzonen
(fünf zwischen 6 und 9 Metern, drei im Rückraum hinter 9 Metern), daneben eine
Strichliste je Zone. Die Geometrie ist maßstäblich (Tor 3 m, 6-m-Raum aus zwei
Viertelkreisen um die Pfosten plus Gerade, 9-m-Linie gestrichelt).

Aufruf: python3 scripts/generate-wurfbild-vorlage.py  (braucht reportlab)
"""
import math
from pathlib import Path

from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

OUT = Path(__file__).resolve().parent.parent / 'public' / 'downloads' / 'wurfbild-vorlage-handball.pdf'

INK = HexColor('#1f2937')
MUTED = HexColor('#6b7280')
LINE = HexColor('#9ca3af')
ACCENT = HexColor('#ea580c')
TINT = HexColor('#f3f4f6')

W, H = A4
MARGIN = 16 * mm


def dist_to_goal(x, y):
    """Abstand zum Torsegment (Pfosten bei x = ±1,5 m auf der Torlinie)."""
    cx = max(-1.5, min(1.5, x))
    return math.hypot(x - cx, y)


def ray_hit(theta, radius):
    """Punkt auf der Linie `radius` (6 oder 9 m) in Richtung theta vom Tormittelpunkt."""
    dx, dy = math.cos(theta), math.sin(theta)
    lo, hi = 0.0, 40.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if dist_to_goal(mid * dx, mid * dy) < radius:
            lo = mid
        else:
            hi = mid
    return lo * dx, lo * dy


def area_line(radius, steps=120):
    """Polyline der 6- bzw. 9-m-Linie, von links (−x) nach rechts."""
    pts = []
    for i in range(steps + 1):
        a = math.pi / 2 + (math.pi / 2) * i / steps  # linker Viertelkreis: 90°..180°
        pts.append((-1.5 + radius * math.cos(a), radius * math.sin(a)))
    pts.reverse()
    pts = [p for p in pts]
    right = []
    for i in range(steps + 1):
        a = (math.pi / 2) * i / steps
        right.append((1.5 + radius * math.cos(a), radius * math.sin(a)))
    right.reverse()
    return pts + right


def main():
    c = canvas.Canvas(str(OUT), pagesize=A4)
    c.setTitle('Wurfbild-Vorlage Handball (kostenlos) – Statix')
    c.setAuthor('Statix')
    c.setSubject('Leere Wurfbild-Vorlage zum Ausdrucken: Spielfeldhälfte mit 8 Wurfzonen und Tor mit 9 Zonen')
    c.setKeywords('wurfbild, wurfbild vorlage, handball, wurfbild pdf, wurfbilder handball')

    # ── Kopf ───────────────────────────────────────────────────────────
    top = H - MARGIN
    c.setFillColor(INK)
    c.setFont('Helvetica-Bold', 22)
    c.drawString(MARGIN, top - 18, 'Wurfbild')
    c.setFont('Helvetica', 10)
    c.setFillColor(MUTED)
    c.drawString(MARGIN, top - 32, 'Handball · Wurfposition auf dem Feld + Trefferzone im Tor')
    c.setFillColor(ACCENT)
    c.setFont('Helvetica-Bold', 12)
    c.drawRightString(W - MARGIN, top - 18, 'Statix')

    fields = [('Spieler/in', 'Mannschaft'), ('Spiel (gegen)', 'Datum')]
    fy = top - 58
    col_w = (W - 2 * MARGIN - 10 * mm) / 2
    c.setFont('Helvetica', 9)
    for row in fields:
        for i, label in enumerate(row):
            x = MARGIN + i * (col_w + 10 * mm)
            c.setFillColor(MUTED)
            c.drawString(x, fy + 3, label)
            c.setStrokeColor(LINE)
            c.setLineWidth(0.6)
            c.line(x + 62, fy + 1, x + col_w, fy + 1)
        fy -= 20

    # Legende
    c.setFillColor(INK)
    c.setFont('Helvetica', 9)
    ly = fy - 2
    c.setFillColor(INK)
    c.circle(MARGIN + 4, ly + 3, 3.2, fill=1, stroke=0)
    c.drawString(MARGIN + 12, ly, 'Tor')
    c.setStrokeColor(INK)
    c.setLineWidth(1)
    lx = MARGIN + 50
    c.line(lx, ly, lx + 6, ly + 6)
    c.line(lx, ly + 6, lx + 6, ly)
    c.drawString(lx + 12, ly, 'Fehlwurf / gehalten')
    c.setFillColor(MUTED)
    c.drawString(MARGIN + 160, ly, 'Im Feld: Wurfposition eintragen · Im Tor: wo der Ball hinging')

    # ── Tor mit 9 Zonen ───────────────────────────────────────────────
    goal_w = 96 * mm
    goal_h = goal_w * 2 / 3
    gx = (W - goal_w) / 2
    gy = ly - 16 - goal_h
    c.setStrokeColor(INK)
    c.setLineWidth(3)
    c.line(gx, gy, gx, gy + goal_h)
    c.line(gx, gy + goal_h, gx + goal_w, gy + goal_h)
    c.line(gx + goal_w, gy + goal_h, gx + goal_w, gy)
    c.setLineWidth(0.6)
    c.setStrokeColor(LINE)
    c.setDash(3, 3)
    for i in (1, 2):
        c.line(gx + goal_w * i / 3, gy, gx + goal_w * i / 3, gy + goal_h)
        c.line(gx, gy + goal_h * i / 3, gx + goal_w, gy + goal_h * i / 3)
    c.setDash()
    c.setStrokeColor(INK)
    c.setLineWidth(1)
    c.line(gx - 8 * mm, gy, gx + goal_w + 8 * mm, gy)
    labels = [['oben links', 'oben Mitte', 'oben rechts'],
              ['Mitte links', 'Mitte', 'Mitte rechts'],
              ['unten links', 'unten Mitte', 'unten rechts']]
    c.setFont('Helvetica', 6.5)
    c.setFillColor(LINE)
    for r in range(3):
        for col in range(3):
            c.drawString(gx + goal_w * col / 3 + 3, gy + goal_h * (3 - r) / 3 - 9, labels[r][col])
    c.setFont('Helvetica-Bold', 8)
    c.setFillColor(MUTED)
    c.drawCentredString(W / 2, gy - 11, 'TOR · 9 ZONEN (Blick der Werferin)')

    # ── Spielfeldhälfte mit 8 Zonen ───────────────────────────────────
    court_w = W - 2 * MARGIN
    depth = 12.5  # Meter ab Torlinie
    scale = court_w / 20.0
    court_h = depth * scale
    ox = W / 2
    oy = gy - 22 - 0  # Torlinie des Feldes (y nach unten = Feldtiefe)

    def P(x, y):
        return ox + x * scale, oy - y * scale

    # Rahmen + Clip
    c.saveState()
    p = c.beginPath()
    x0, y0 = P(-10, depth)
    p.rect(x0, y0, court_w, court_h)
    c.clipPath(p, stroke=0, fill=0)

    # 6-m-Raum leicht getönt
    six = area_line(6)
    path = c.beginPath()
    path.moveTo(*P(*six[0]))
    for pt in six[1:]:
        path.lineTo(*P(*pt))
    path.close()
    c.setFillColor(TINT)
    c.drawPath(path, stroke=0, fill=1)

    # Zonengrenzen
    inner = [math.radians(a) for a in (28, 68, 112, 152)]
    outer = [math.radians(a) for a in (62, 118)]
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.setDash(2, 2)
    for t in inner:
        a = ray_hit(t, 6)
        b = ray_hit(t, 9)
        c.line(*P(*a), *P(*b))
    for t in outer:
        a = ray_hit(t, 9)
        b = (a[0] + 20 * math.cos(t), a[1] + 20 * math.sin(t))
        c.line(*P(*a), *P(*b))
    c.setDash()

    # 6 m durchgezogen, 9 m gestrichelt
    for radius, dash in ((6, None), (9, (5, 4))):
        pts = area_line(radius)
        path = c.beginPath()
        path.moveTo(*P(*pts[0]))
        for pt in pts[1:]:
            path.lineTo(*P(*pt))
        c.setStrokeColor(INK)
        c.setLineWidth(1.4)
        if dash:
            c.setDash(*dash)
        c.drawPath(path, stroke=1, fill=0)
        c.setDash()

    # 7-m-Strich, 4-m-Torwartlinie
    c.setLineWidth(1.4)
    c.line(*P(-0.5, 7), *P(0.5, 7))
    c.setLineWidth(0.8)
    c.line(*P(-0.075, 4), *P(0.075, 4))
    c.restoreState()

    c.setStrokeColor(INK)
    c.setLineWidth(1.4)
    c.rect(x0, y0, court_w, court_h, stroke=1, fill=0)
    # Tor im Feld
    c.setLineWidth(3)
    c.line(*P(-1.5, 0), *P(1.5, 0))

    # Zonennamen + Nummern
    zones = [
        (1, 'Linksaußen', 163, 7.2),
        (2, 'Halblinks', 131, 7.4),
        (3, 'Kreis / Mitte', 90, 7.3),
        (4, 'Halbrechts', 49, 7.4),
        (5, 'Rechtsaußen', 17, 7.2),
        (6, 'Rückraum links', 140, 10.8),
        (7, 'Rückraum Mitte', 90, 10.8),
        (8, 'Rückraum rechts', 40, 10.8),
    ]
    for num, name, ang, r in zones:
        t = math.radians(ang)
        x, y = ray_hit(t, r)
        fixed = {1: (-8.4, 2.4), 5: (8.4, 2.4), 3: (0, 8.0),
                 6: (-7.0, 10.6), 7: (0, 11.0), 8: (7.0, 10.6)}
        if num in fixed:
            x, y = fixed[num]
        px, py = P(x, y)
        c.setFillColor(ACCENT)
        c.circle(px, py + 9, 6.5, fill=1, stroke=0)
        c.setFillColor(white)
        c.setFont('Helvetica-Bold', 8)
        c.drawCentredString(px, py + 6.3, str(num))
        c.setFillColor(MUTED)
        c.setFont('Helvetica', 7)
        c.drawCentredString(px, py - 4, name)

    c.setFont('Helvetica', 7)
    c.setFillColor(MUTED)
    c.drawString(*P(0.8, 6.85), '7 m')
    c.drawString(x0 + 3, y0 + 4, 'SPIELFELDHÄLFTE · 8 WURFZONEN   (6 m durchgezogen, 9 m gestrichelt)')

    # ── Strichliste je Zone ───────────────────────────────────────────
    ty = y0 - 16
    c.setFillColor(INK)
    c.setFont('Helvetica-Bold', 9)
    c.drawString(MARGIN, ty, 'Auswertung je Zone')
    cols = ['Zone', 'Würfe', 'Tore', 'Quote']
    cw = [70, 40, 40, 40]
    row_h = 13.5
    ty -= 6
    names = ['1 LA', '2 HL', '3 Kreis', '4 HR', '5 RA', '6 RL', '7 RM', '8 RR', '7 m', 'Gesamt']
    for block in range(2):
        bx = MARGIN + block * (sum(cw) + 18 * mm)
        rows = names[block * 5:(block + 1) * 5]
        c.setFont('Helvetica-Bold', 7.5)
        c.setFillColor(MUTED)
        xx = bx
        for i, h in enumerate(cols):
            c.drawString(xx + 2, ty - 10, h)
            xx += cw[i]
        c.setStrokeColor(LINE)
        c.setLineWidth(0.5)
        for ri, name in enumerate(rows):
            yy = ty - 12 - (ri + 1) * row_h
            c.line(bx, yy, bx + sum(cw), yy)
            c.setFont('Helvetica', 8)
            c.setFillColor(INK)
            c.drawString(bx + 2, yy + 4, name)
        c.line(bx, ty - 12, bx + sum(cw), ty - 12)

    # ── Fuß ───────────────────────────────────────────────────────────
    c.setFont('Helvetica', 7.5)
    c.setFillColor(MUTED)
    c.drawString(MARGIN, MARGIN - 4, 'Kostenlose Vorlage von Statix · statix-app.de · Quote = Tore ÷ Würfe × 100')
    c.setFillColor(ACCENT)
    c.drawRightString(W - MARGIN, MARGIN - 4, 'Statix zeichnet das Wurfbild live automatisch – statix-app.de')

    c.showPage()
    c.save()
    print(f'geschrieben: {OUT}')


if __name__ == '__main__':
    main()
