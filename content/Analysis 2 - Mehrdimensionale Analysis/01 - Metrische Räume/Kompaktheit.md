---
fach: Analysis
semester: 2
kapitel: "01 - Metrische Räume"
aliases: [kompakte Menge, compactness, compact set]
tags: [analysis]
---
# Kompaktheit (compactness)

Kompaktheit heißt, dass eine Menge sich analytisch wie ein endlicher Bereich verhält: Grenzprozesse können nicht entweichen und offene Überdeckungen lassen sich auf endlich viele Mengen reduzieren.

## Definition
Eine Menge $K$ in einem metrischen Raum heißt **kompakt**, wenn jede offene Überdeckung von $K$ eine endliche Teilüberdeckung besitzt.

In metrischen Räumen ist das gleichwertig dazu, dass jede Folge in $K$ eine konvergente Teilfolge mit Grenzwert in $K$ besitzt.

## Heine-Borel in $\mathbb R^n$
Eine Teilmenge von $\mathbb R^n$ ist genau dann kompakt, wenn sie abgeschlossen und beschränkt ist.

Diese Äquivalenz gilt nicht in jedem beliebigen metrischen Raum. Dort muss die Kompaktheit über Folgen oder Überdeckungen geprüft werden.

## Was Kompaktheit ermöglicht
- Stetige Funktionen auf kompakten Mengen sind beschränkt und nehmen Minimum und Maximum an.
- Jede Folge in einer kompakten Menge hat eine konvergente Teilfolge.
- Stetige Bilder kompakter Mengen sind kompakt.

Im eindimensionalen Fall ist das der [[Satz vom Maximum]]. Stetigkeit in metrischen Räumen wird hier verallgemeinert: [[Stetigkeit in metrischen Räumen]].

## Beispiel und Gegenbeispiel
$[0,1]\subset\mathbb R$ ist abgeschlossen und beschränkt, also kompakt. $(0,1)$ ist beschränkt, aber nicht abgeschlossen und nicht kompakt: Die Folge $1/n$ liegt darin, konvergiert aber gegen $0\notin(0,1)$.

## Typischer Fehler
„Beschränkt“ allein reicht nicht. Auch muss die Heine-Borel-Charakterisierung auf $\mathbb R^n$ beschränkt bleiben.
