---
fach: Experimentalphysik
semester: 2
kapitel: "06 - Wechselstrom"
aliases: [Zeigerrechnung, impedanz, complex AC analysis]
tags: [experimentalphysik, elektrodynamik, wechselstrom]
---
# Komplexe Wechselstromrechnung (complex AC analysis)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/ac-circuits/ac-elements/)

Komplexe Zeiger machen sinusförmige Wechselstromrechnung zu algebraischer Rechnung. Amplituden und Phasen werden gemeinsam als komplexe Zahlen behandelt.

## Zeiger
Schreibe Spannung und Strom als

$$
u(t)=\sqrt2\,\Re\{\underline U e^{i\omega t}\},\qquad
i(t)=\sqrt2\,\Re\{\underline I e^{i\omega t}\},
$$

wobei $\underline U,\underline I$ Effektivwert-Zeiger sind. Der Faktor $\sqrt2$ wandelt Effektivwert in Scheitelwert um.

## Impedanzen

$$
\underline U=Z\underline I,\qquad
Z_R=R,\quad Z_L=i\omega L,\quad Z_C=\frac1{i\omega C}=-\frac{i}{\omega C}.
$$

In Reihe addieren sich Impedanzen; parallel addieren sich Admittanzen $1/Z$.

## Beispiel: Serien-RL
Für $R=30\,\Omega$, $L=0{,}10\,\mathrm H$, $f=50\,\mathrm{Hz}$:

$$
\omega=314\,\mathrm{s^{-1}},\quad X_L=\omega L=31{,}4\,\Omega,
\quad |Z|=\sqrt{R^2+X_L^2}=43{,}4\,\Omega.
$$

Bei $U_{\mathrm{eff}}=230\,\mathrm V$ ist $I_{\mathrm{eff}}=5{,}30\,\mathrm A$. Der Strom hinkt der Spannung um $\arctan(X_L/R)\approx46^\circ$ hinterher.

## Typische Fehler
- Effektivwert und Scheitelwert in einer Rechnung mischen.
- $Z_C$-Vorzeichen vergessen: Kondensatorstrom eilt der Spannung voraus.
- $\omega$ und $f$ verwechseln; $\omega=2\pi f$.
