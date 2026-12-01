---
fach: Analysis
semester: 2
kapitel: "01 - Metrische Räume"
aliases: [offene Menge, abgeschlossene Menge, open and closed sets]
tags: [analysis]
---
# Offene und abgeschlossene Mengen (open and closed sets)

Offenheit bedeutet: Von jedem Punkt der Menge passt noch eine kleine Kugel in die Menge. Abgeschlossenheit bedeutet: Die Menge enthält alle ihre Grenzpunkte.

## Definition
Eine Menge $U\subseteq X$ ist **offen**, wenn zu jedem $x\in U$ ein $r>0$ existiert mit $B_r(x)\subseteq U$.

$F\subseteq X$ ist **abgeschlossen**, wenn ihr Komplement $X\setminus F$ offen ist. Gleichwertig enthält $F$ jeden Grenzwert einer konvergenten Folge aus $F$.

## Beispiele in $\mathbb R$
- $(0,1)$ ist offen; $[0,1]$ ist abgeschlossen.
- $[0,1)$ ist weder offen noch abgeschlossen.
- $\mathbb R$ und $\emptyset$ sind sowohl offen als auch abgeschlossen.

„Abgeschlossen“ heißt also nicht „begrenzt“ und auch nicht „nicht offen“.

## Rechenregeln
- Beliebige Vereinigungen offener Mengen sind offen; endliche Schnitte offener Mengen sind offen.
- Beliebige Schnitte abgeschlossener Mengen sind abgeschlossen; endliche Vereinigungen abgeschlossener Mengen sind abgeschlossen.

## Verbindung zu Rand, Innerem und Abschluss
Jede Menge besitzt ein größtes offenes Teilstück, ihr Inneres, und einen kleinsten abgeschlossenen Oberraum, ihren Abschluss: [[Rand, Inneres und Abschluss]]. Kompaktheit verwendet beides: [[Kompaktheit]].

## Typischer Fehler
Offen und abgeschlossen sind keine Gegensätze. In jedem metrischen Raum sind sowohl der ganze Raum als auch die leere Menge beides.
