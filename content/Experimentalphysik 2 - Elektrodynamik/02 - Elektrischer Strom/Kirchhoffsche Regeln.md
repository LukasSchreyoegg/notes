---
fach: Experimentalphysik
semester: 2
kapitel: "02 - Elektrischer Strom"
aliases: [Kirchhoffsche Knotenregel, Maschenregel, Kirchhoff's circuit laws]
tags: [experimentalphysik, elektrodynamik, strom]
---
# Kirchhoffsche Regeln (Kirchhoff's circuit laws)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/currents/circuits/)

Kirchhoff-Regeln machen Ladungs- und Spannungsbilanzen für verzweigte Stromkreise nutzbar.

## Knotenregel
An einem Knoten ist die Summe der zufließenden Ströme gleich der Summe der abfließenden:

$$
\sum_k I_k=0
$$

wenn Ströme mit Vorzeichen gezählt werden. Sie folgt aus Ladungserhaltung: Im idealen Knoten sammelt sich keine Ladung an.

## Maschenregel
In jeder geschlossenen Masche ist die vorzeichenbehaftete Summe der Spannungen null:

$$
\sum_k U_k=0.
$$

Einmal um die Masche gehen und für jeden Bauteil den Spannungsabfall beziehungsweise -anstieg konsistent eintragen. Die Regel folgt aus der Energieerhaltung im elektrostatischen beziehungsweise quasistationären Schaltungsmodell.

## Beispiel: zwei Widerstände in Reihe
An $R_1=2\,\Omega$ und $R_2=4\,\Omega$ liegt $U=12\,\mathrm V$. In Reihe fließt derselbe Strom:

$$
I=\frac{12}{2+4}=2\,\mathrm A,
\quad U_1=IR_1=4\,\mathrm V,
\quad U_2=IR_2=8\,\mathrm V.
$$

Maschenprobe: $12-4-8=0$.

## Verbindung
Die Knotenregel ist eine diskrete Form der [[Stromdichte und Kontinuitätsgleichung|Ladungskontinuität]]. Bauteilbeziehungen liefert etwa das [[Ohmsches Gesetz]].

## Typische Fehler
- Stromrichtungen vor der Rechnung nicht festlegen; ein negatives Ergebnis zeigt nur, dass die echte Richtung anders ist.
- Spannungsanstiege und -abfälle in einer Masche mit inkonsistenten Vorzeichen summieren.
