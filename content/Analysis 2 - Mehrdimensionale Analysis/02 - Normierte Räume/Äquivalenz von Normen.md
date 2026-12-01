---
fach: Analysis
semester: 2
kapitel: "02 - Normierte Räume"
aliases: [äquivalente Normen, equivalent norms]
tags: [analysis]
---
# Äquivalenz von Normen (equivalent norms)

Zwei Normen sind äquivalent, wenn jede die andere bis auf feste Faktoren abschätzt. Dann sehen sie Konvergenz und Stetigkeit gleich, auch wenn ihre Kugeln anders aussehen.

## Definition
Normen $\|\cdot\|_a$ und $\|\cdot\|_b$ auf demselben Vektorraum sind äquivalent, wenn Konstanten $c,C>0$ existieren mit

$$
c\|x\|_a\le\|x\|_b\le C\|x\|_a\quad\text{für alle }x.
$$

## Folgen
Aus den Abschätzungen folgt direkt:

$$
x_n\to x\text{ in }\|\cdot\|_a
\iff x_n\to x\text{ in }\|\cdot\|_b.
$$

Auch dieselben Mengen sind offen und abgeschlossen, und dieselben Abbildungen sind stetig.

## Satz in endlicher Dimension
Auf einem endlichdimensionalen Vektorraum sind alle Normen äquivalent. Insbesondere stimmen in $\mathbb R^n$ die von $\|\cdot\|_1$, $\|\cdot\|_2$ und $\|\cdot\|_\infty$ erzeugten Konvergenzbegriffe überein.

Im unendlichdimensionalen Raum muss das nicht gelten. Dort können verschiedene Normen tatsächlich unterschiedliche Konvergenzbegriffe erzeugen.

## Beispiel
In $\mathbb R^n$ gilt

$$
\|x\|_\infty\le\|x\|_2\le\sqrt n\,\|x\|_\infty.
$$

Also sind Maximum- und euklidische Norm äquivalent.

## Verbindung
Eine Norm bestimmt zunächst einen Abstand: [[Norm]]. Die Norm einer linearen Abbildung wird passend zur gewählten Norm der Vektoren definiert: [[Operatornorm]].
