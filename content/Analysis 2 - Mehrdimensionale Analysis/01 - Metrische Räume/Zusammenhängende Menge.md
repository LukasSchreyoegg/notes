---
fach: Analysis
semester: 2
kapitel: "01 - Metrische Räume"
aliases: [Zusammenhang, zusammenhängende Menge, connected set]
tags: [analysis]
---
# Zusammenhängende Menge (connected set)

Eine Menge ist zusammenhängend, wenn sie sich nicht in zwei getrennte, nichtleere offene Teile zerlegen lässt. Anschaulich besteht sie aus „einem Stück“.

## Definition
Ein Raum $X$ heißt **zusammenhängend**, wenn es keine disjunkten, nichtleeren offenen Mengen $U,V\subseteq X$ mit $X=U\cup V$ gibt.

Für eine Teilmenge betrachtet man die von ihr geerbte Topologie. In $\mathbb R$ sind genau die Intervalle zusammenhängend.

## Zusammenhang und stetige Bilder
Das stetige Bild einer zusammenhängenden Menge ist zusammenhängend. Deshalb gilt der Zwischenwertsatz: Eine stetige Funktion auf einem Intervall kann keine Werte überspringen.

## Beispiel
$[0,1]\cup[2,3]$ ist nicht zusammenhängend: Die beiden Intervalle trennen die Menge. Das Bild einer stetigen Funktion auf $[0,1]$ kann dagegen keine zwei getrennten Wertebereiche haben.

## Zusammenhang ist schwächer als Wegzusammenhang
Wegzusammenhängend heißt: Je zwei Punkte lassen sich durch einen stetigen Weg in der Menge verbinden. Wegzusammenhang impliziert Zusammenhang, die Umkehrung gilt in allgemeinen Räumen nicht.

## Verbindung
Stetigkeit erhält Zusammenhang; Kompaktheit sichert andere globale Eigenschaften wie Maxima: [[Kompaktheit]]. Für eine Funktion zwischen metrischen Räumen siehe [[Stetigkeit in metrischen Räumen]].
