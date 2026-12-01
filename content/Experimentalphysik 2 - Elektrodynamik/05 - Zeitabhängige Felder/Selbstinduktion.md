---
fach: Experimentalphysik
semester: 2
kapitel: "05 - Zeitabhängige Felder"
aliases: [Selbstinduktivität, self-induction, inductance]
tags: [experimentalphysik, elektrodynamik, felder]
---
# Selbstinduktion (self-induction)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/induction/self-induction/)

Ändert sich der Strom in einer Spule, ändert sich ihr Magnetfeld und damit der magnetische Fluss durch die Spule selbst. Die induzierte Spannung wirkt dieser Stromänderung entgegen.

## Induktivität
Für eine Spule mit Induktivität $L$ gilt bei passender Vorzeichenkonvention

$$
U_{\mathrm{ind}}=-L\frac{dI}{dt}.
$$

Das Minuszeichen ist die [[Faradaysches Induktionsgesetz|Lenzsche Regel]]. Einheit: Henry, $1\,\mathrm H=1\,\mathrm{V\,s/A}$.

## Energie im Magnetfeld

$$
E_L=\frac12LI^2.
$$

Die Spule speichert Energie im Magnetfeld. Deshalb lässt sich ein Spulenstrom nicht sprunghaft ändern, wenn keine unendliche Spannung vorliegt.

## Beispiel
Eine Spule mit $L=0{,}20\,\mathrm H$ führt einen Strom, der in $0{,}10\,\mathrm s$ linear von $0$ auf $3{,}0\,\mathrm A$ steigt:

$$
\frac{dI}{dt}=30\,\mathrm{A/s},\qquad U_{\mathrm{ind}}=-6{,}0\,\mathrm V.
$$

Die Spannung wirkt dem Anstieg entgegen.

## Verbindung
Die Richtung der induzierten Spannung folgt aus dem [[Faradaysches Induktionsgesetz]]. In einem [[LRC-Schwingkreis]] bewirkt die Induktivität zusammen mit dem Kondensator elektrische Schwingungen.

## Typische Fehler
- $U_{\mathrm{ind}}$ bei konstantem Strom ungleich null setzen.
- Das Minuszeichen als bloße Rechenkonvention behandeln; es drückt Energieerhaltung aus.
