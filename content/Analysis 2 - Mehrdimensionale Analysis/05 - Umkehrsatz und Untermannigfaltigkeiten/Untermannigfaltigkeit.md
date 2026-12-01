---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Untermannigfaltigkeit, Mannigfaltigkeit, submanifold]
tags: [analysis]
---
# Untermannigfaltigkeit (submanifold)

Eine Untermannigfaltigkeit sieht in hinreichend kleiner Umgebung wie ein flacher Raum aus, auch wenn sie global gekrümmt sein kann.

## Lokale Beschreibung
Eine $k$-dimensionale Untermannigfaltigkeit in $\mathbb R^n$ lässt sich lokal durch geeignete Koordinaten als Graph über $k$ Variablen schreiben. Der Satz über implizite Funktionen liefert solche lokalen Graphen, wenn die nötige Rangbedingung erfüllt ist: [[Satz über implizite Funktionen]].

## Niveauflächen
Sei $F:\mathbb R^n\to\mathbb R^m$ stetig differenzierbar. Wenn $DF(x)$ Rang $m$ hat an allen Punkten mit $F(x)=0$, dann ist die Lösungsmenge

$$
M=\{x\in\mathbb R^n\mid F(x)=0\}
$$

lokal eine Untermannigfaltigkeit der Dimension $n-m$.

Beispiele: Kreis und Kugel entstehen als Niveaumengen einer Gleichung; eine Kurve im Raum hat lokal eine eindimensionale Tangente.

## Tangential- und Normalraum
Am regulären Punkt besteht der Tangentialraum aus Richtungen, die die Nebenbedingung in erster Ordnung nicht verändern. Der Normalraum steht senkrecht dazu: [[Tangentialraum und Normalraum]].

## Intuition
Eine gekrümmte Fläche ist lokal fast eine Ebene. Je näher man heranzoomt, desto besser passt der Tangentialraum.

## Typischer Fehler
Ein Niveau $F(x)=0$ ohne Rangprüfung als glatte Untermannigfaltigkeit behandeln. An singulären Punkten kann die Menge Ecken oder Verzweigungen haben.
