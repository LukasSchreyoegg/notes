---
fach: Analysis
semester: 1
kapitel: "05 - Stetigkeit"
aliases: [Satz vom Maximum und Minimum, Weierstraß theorem, extreme value theorem]
tags: [analysis]
---
# Satz vom Maximum (extreme value theorem)

Eine stetige Funktion auf einem abgeschlossenen, beschränkten Intervall erreicht tatsächlich ihren größten und kleinsten Wert. „Fast erreicht“ reicht nicht: Die Randpunkte gehören dazu.

## Aussage
Ist $f:[a,b]\to\mathbb R$ stetig, dann existieren $x_{\min},x_{\max}\in[a,b]$ mit

$$
f(x_{\min})\le f(x)\le f(x_{\max})\qquad\text{für alle }x\in[a,b].
$$

Also sind Minimum und Maximum echte Funktionswerte, nicht nur Infimum und Supremum.

## Warum die Voraussetzungen wichtig sind
**Abgeschlossen:** Auf $(0,1)$ nimmt $f(x)=x$ kein Maximum an; das Supremum $1$ fehlt.

**Beschränkt:** Auf $\mathbb R$ hat $f(x)=x$ kein Maximum.

**Stetig:** Auf $[0,1]$ hat $f(0)=0$ und $f(x)=x$ für $x>0$ kein Maximum, weil der Wert $1$ ausgelassen wird.

## Intuition
Ein stetiger Graph auf einem endlichen, abgeschlossenen Intervall kann weder am Rand entweichen noch durch einen Sprung einen Extremwert verpassen. Das Intervall ist kompakt; stetige Bilder kompakter Mengen sind kompakt.

## Verbindung
Für Nullstellensuche und Existenz von Zwischenwerten nutzt man zusätzlich den [[Zwischenwertsatz]]. Extrema im Inneren findet man mit Ableitungen: [[Lokale Extrema]].

## Typischer Fehler
„Beschränkt“ allein genügt nicht. Die Funktion $f(x)=x$ auf $(0,1)$ ist beschränkt, nimmt aber ihr Supremum nicht an.
