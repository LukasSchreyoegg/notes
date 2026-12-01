---
fach: Experimentalphysik
semester: 2
kapitel: "03 - Magnetostatik"
aliases: [Lorentzkraft, Lorentz force]
tags: [experimentalphysik, elektrodynamik, magnetostatik]
---
# Lorentzkraft (Lorentz force)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/charged-particles/lorentz/)

Ein Magnetfeld lenkt bewegte Ladungen ab. Die magnetische Kraft steht immer senkrecht zur Geschwindigkeit und zum Feld; sie ändert daher die Richtung, aber verrichtet keine Arbeit.

## Kraft auf eine Ladung

$$
\vec F=q(\vec E+\vec v\times\vec B).
$$

Der magnetische Anteil ist $\vec F_B=q\vec v\times\vec B$. Sein Betrag ist $|q|vB\sin\theta$.

## Kreisbahn
Bei $\vec v\perp\vec B$ liefert die Lorentzkraft die Zentripetalkraft:

$$
|q|vB=\frac{mv^2}{r}\quad\Rightarrow\quad r=\frac{mv}{|q|B}.
$$

Die Bewegungsenergie bleibt konstant; die Bahn krümmt sich.

## Kraft auf einen stromdurchflossenen Leiter

$$
\vec F=I\,\vec L\times\vec B,
$$

für geraden Leitervektor $\vec L$ in technischer Stromrichtung.

## Beispiel
Ein Proton ($q=e$, $m_p=1{,}67\cdot10^{-27}\,\mathrm{kg}$) fliegt mit $v=10^6\,\mathrm{m/s}$ senkrecht zu $B=0{,}10\,\mathrm T$:

$$
r=\frac{m_pv}{eB}\approx0{,}104\,\mathrm m.
$$

## Verbindung
Ströme erzeugen Magnetfelder: [[Biot-Savart-Gesetz]] und [[Ampèresches Gesetz]]. Eine Leiterschleife im Feld wirkt als magnetischer Dipol: [[Magnetischer Dipol]].

## Typische Fehler
- Die magnetische Kraft in Bewegungsrichtung zeichnen; das Kreuzprodukt steht senkrecht.
- Bei negativer Ladung die Richtung des Kreuzprodukts nicht umkehren.
