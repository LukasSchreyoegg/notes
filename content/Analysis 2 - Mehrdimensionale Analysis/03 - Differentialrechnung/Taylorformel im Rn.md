---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Taylorformel mehrerer Variablen, Taylor expansion in several variables]
tags: [analysis]
---
# Taylorformel im $\mathbb R^n$ (Taylor formula in several variables)

Die Taylorformel nähert eine Funktion nahe $x_0$ durch eine lineare oder quadratische Funktion an. Die Hesse-Matrix erfasst dabei die Krümmung in allen Richtungen.

## Erste Ordnung
Ist $f$ differenzierbar, dann

$$
f(x_0+h)=f(x_0)+Df(x_0)h+o(\|h\|).
$$

Der lineare Term ist die beste lineare Näherung, unabhängig davon, aus welcher Richtung $h$ kommt: [[Totale Ableitung]].

## Zweite Ordnung
Ist $f$ zweimal stetig differenzierbar, dann

$$
f(x_0+h)=f(x_0)+\nabla f(x_0)\cdot h
+\frac12 h^T H_f(x_0)h+o(\|h\|^2),
$$

wobei $H_f$ die Hesse-Matrix der zweiten partiellen Ableitungen ist. Der Satz von Schwarz macht sie symmetrisch: [[Satz von Schwarz]].

## Beispiel
Für $f(x,y)=x^2+y^2$ um $(1,0)$ mit $h=(u,v)$:

$$
f(1+u,v)=1+2u+u^2+v^2.
$$

Die lineare Näherung ist $1+2u$; der quadratische Term $u^2+v^2$ beschreibt den verbleibenden Krümmungseffekt.

## Anwendung
Taylorentwicklung schätzt Funktionswerte, Fehler und lokale Extrema. Bei einem stationären Punkt bestimmt die Hesse-Matrix die lokale Form: [[Lokale Extrema im Rn]].

## Typischer Fehler
Die Richtungsinformation im quadratischen Term weglassen: $h^THh$ hängt von der Richtung des Verschiebungsvektors ab.
