---
fach: Experimentalphysik
semester: 2
kapitel: "03 - Magnetostatik"
aliases: [magnetisches Dipolmoment, magnetic dipole]
tags: [experimentalphysik, elektrodynamik, magnetostatik]
---
# Magnetischer Dipol (magnetic dipole)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/magnetic-fields/dipole-in-field/)

Eine kleine stromdurchflossene Schleife wirkt von weit weg wie ein magnetischer Dipol. Sein Moment beschreibt Stärke und Orientierung des magnetischen Feldmusters.

## Dipolmoment
Für eine ebene Schleife mit Fläche $A$ und Strom $I$:

$$
\vec m=IA\,\hat{\vec n}.
$$

Die Richtung folgt aus der rechten-Hand-Regel. Bei $N$ Windungen gilt $m=NIA$.

## Im äußeren Feld

$$
\vec\tau=\vec m\times\vec B,\qquad
U=-\vec m\cdot\vec B.
$$

Das Drehmoment richtet die Schleife so aus, dass $\vec m$ parallel zu $\vec B$ zeigt.

## Beispiel
Eine Schleife mit $N=20$, $I=0{,}50\,\mathrm A$ und $A=4{,}0\cdot10^{-4}\,\mathrm{m^2}$ hat $m=4{,}0\cdot10^{-3}\,\mathrm{A\,m^2}$. Bei $B=0{,}20\,\mathrm T$ und senkrechter Ausrichtung ist

$$
\tau=mB=8{,}0\cdot10^{-4}\,\mathrm{N\,m}.
$$

## Verbindung
Das Moment folgt aus der [[Lorentzkraft]] auf die Leiterladung. Magnetfelder von Stromschleifen lassen sich mit [[Biot-Savart-Gesetz]] berechnen.

## Typische Fehler
- Die Dipolrichtung ohne rechte-Hand-Regel wählen.
- Magnetisches Dipolmoment $m$ mit Masse verwechseln; die Einheit ist $\mathrm{A\,m^2}$.
