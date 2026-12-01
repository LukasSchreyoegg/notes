---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Umkehrsatz, Satz über die inverse Funktion, inverse function theorem]
tags: [analysis]
---
# Satz über die Umkehrfunktion (inverse function theorem)

Eine differenzierbare Abbildung besitzt lokal eine differenzierbare Umkehrfunktion, wenn ihre lineare Näherung in keiner Richtung Information verliert.

## Aussage
Sei $f:U\to\mathbb R^n$ stetig differenzierbar, $U\subseteq\mathbb R^n$ offen und $x_0\in U$. Wenn

$$
\det J_f(x_0)\ne0,
$$

dann gibt es Umgebungen $V$ von $x_0$ und $W$ von $f(x_0)$, sodass $f:V\to W$ bijektiv ist und eine stetig differenzierbare Umkehrfunktion besitzt.

Ihre Ableitung ist

$$
J_{f^{-1}}(f(x_0))=J_f(x_0)^{-1}.
$$

## Intuition
Die Jacobi-Matrix ist die lokale lineare Näherung. Ist sie invertierbar, klappt sie kleine Nachbarschaften nicht zusammen; deshalb lässt sich die Abbildung in der Nähe rückgängig machen.

## Beispiel
$f(x,y)=(e^x\cos y,e^x\sin y)$ hat Jacobi-Determinante $e^{2x}\ne0$. Daher ist sie lokal invertierbar. Global ist sie wegen der Periodizität in $y$ nicht injektiv.

## Verbindung
Die Bedingung nutzt die Jacobi-Matrix: [[Jacobi-Matrix und Kettenregel]]. Wenn nur ein Teil der Variablen als Funktion der übrigen gesucht wird, kommt der [[Satz über implizite Funktionen]] zum Einsatz.

## Typischer Fehler
Aus lokaler Invertierbarkeit auf globale Invertierbarkeit schließen. Der Satz garantiert nur Umgebungen um den betrachteten Punkt.
