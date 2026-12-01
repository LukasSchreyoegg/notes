---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [impliziter Funktionensatz, implicit function theorem]
tags: [analysis]
---
# Satz über implizite Funktionen (implicit function theorem)

Eine Gleichung $F(x,y)=0$ definiert lokal $y$ als Funktion von $x$, wenn sich die Gleichung in Richtung der $y$-Variablen eindeutig auflösen lässt.

## Aussage
Sei $F:\mathbb R^n\times\mathbb R^k\to\mathbb R^k$ stetig differenzierbar und $F(x_0,y_0)=0$. Ist die partielle Jacobi-Matrix nach $y$ invertierbar,

$$
\det D_yF(x_0,y_0)\ne0,
$$

dann existiert lokal eine eindeutige stetig differenzierbare Funktion $y=g(x)$ mit $F(x,g(x))=0$.

Durch Ableiten der Identität folgt

$$
Dg(x)=-\bigl(D_yF(x,g(x))\bigr)^{-1}D_xF(x,g(x)).
$$

## Beispiel
Der Kreis $F(x,y)=x^2+y^2-1=0$ lässt sich nahe $(0,1)$ als oberer Graph $y=\sqrt{1-x^2}$ schreiben, denn $\partial F/\partial y=2y=2\ne0$ dort. Nahe $(1,0)$ kann man stattdessen nicht lokal nach $y$ auflösen, weil die Ableitung nach $y$ dort null ist.

## Geometrische Bedeutung
Die Gleichung beschreibt eine Fläche; die Nichtsingularitätsbedingung erlaubt, einen Teil der Koordinaten lokal von den übrigen abhängig zu machen: [[Untermannigfaltigkeit]].

## Typischer Fehler
Die falsche partielle Jacobi-Matrix prüfen: Entscheidend ist die Ableitung nach genau den Variablen, die man auflösen möchte.
