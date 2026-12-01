---
fach: Analysis
semester: 1
kapitel: "04 - Exponentialfunktion"
aliases: [Exponentialfunktion, exponential function]
tags: [analysis]
---
# Exponentialfunktion (exponential function)

Die Exponentialfunktion wandelt Addition im Exponenten in Multiplikation um. Deshalb beschreibt sie Wachstum, Zerfall und viele lineare Differentialgleichungen.

## Definition
Die natürliche Exponentialfunktion kann durch die Potenzreihe definiert werden:

$$
e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!}.
$$

Sie ist für alle $x\in\mathbb R$ definiert und erfüllt

$$
e^{x+y}=e^xe^y,\qquad e^0=1,\qquad (e^x)'=e^x.
$$

## Erklärung
Weil $e^x>0$ und $e^x$ streng wächst, nimmt die Funktion alle positiven Werte genau einmal an. Daher besitzt sie eine Umkehrfunktion: den [[Logarithmus]].

**Skalierter Exponent:** $e^{kx}$ wächst bei $k>0$ und fällt bei $k<0$. Bei $y'=ky$ ist die Lösung $y(t)=Ce^{kt}$.

## Beispiel
Eine Größe mit momentaner Änderungsrate proportional zur Größe erfüllt $N'=kN$. Trennung der Variablen oder Einsetzen liefert

$$
N(t)=N(0)e^{kt}.
$$

$k>0$ bedeutet Wachstum, $k<0$ Zerfall.

## Verbindung zu komplexen Zahlen
Für $z=i\varphi$ ergibt die Potenzreihe Eulers Formel $e^{i\varphi}=\cos\varphi+i\sin\varphi$. Damit werden periodische Schwingungen als komplexe Exponentialfunktionen beschrieben: [[Komplexe Zahlen]].

## Typischer Fehler
$e^{x+y}$ ist $e^xe^y$, nicht $e^x+e^y$. Der Exponent macht Addition zu Multiplikation.
