---
fach: Analysis
semester: 1
kapitel: "07 - Integralrechnung"
aliases: [Hauptsatz der Analysis, Fundamental Theorem of Calculus, Newton-Leibniz-Formel]
tags: [analysis]
---
# Hauptsatz der Differential- und Integralrechnung (fundamental theorem of calculus)

Der Hauptsatz verbindet Ableiten und Integrieren: Sie machen einander rückgängig. Deshalb wird eine Flächensumme durch eine Stammfunktion berechenbar.

## Teil 1: Integral als Stammfunktion
Ist $f$ stetig und $F(x)=\int_a^x f(t)\,dt$, dann gilt

$$
F'(x)=f(x).
$$

Wenn sich die obere Grenze um ein kleines Stück verschiebt, kommt ungefähr ein schmales Rechteck mit Höhe $f(x)$ dazu.

## Teil 2: Newton-Leibniz
Ist $F'=f$ auf $[a,b]$, dann

$$
\int_a^b f(x)\,dx=F(b)-F(a)=\bigl[F(x)\bigr]_a^b.
$$

Alle Stammfunktionen unterscheiden sich nur durch eine Konstante; beim Bilden der Differenz fällt sie weg.

## Beispiel

$$
\int_0^2(3x^2+1)\,dx
=\bigl[x^3+x\bigr]_0^2=10.
$$

## Zusammenhang
Das Integral ist zuerst als Grenzwert von Summen definiert: [[Riemann-Integral]]. Praktische Stammfunktionen findet man mit [[Integrationsmethoden]].

## Typische Fehler
- Bei $[F(x)]_a^b$ die Reihenfolge $F(b)-F(a)$ vertauschen.
- $\int_a^b f$ mit einer unbestimmten Stammfunktion ohne Grenzen verwechseln.
- Die Konstante $+C$ bei einem bestimmten Integral mitschleppen; sie kürzt sich heraus.
