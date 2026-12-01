---
fach: Analysis
semester: 2
kapitel: "06 - DGL und Variationsrechnung"
aliases: [Euler-Lagrange-Gleichung, Euler–Lagrange equation]
tags: [analysis]
---
# Euler-Lagrange-Gleichung (Euler–Lagrange equation)

Die Euler-Lagrange-Gleichung findet Funktionen, für die ein Integral funktional stationär ist. Sie ist die „Ableitung gleich null“-Bedingung für eine ganze Kurve.

## Funktional
Gegeben sei

$$
J[y]=\int_a^b L(x,y(x),y'(x))\,dx
$$

mit festen Endpunkten $y(a),y(b)$. Gesucht ist eine Funktion, die $J$ stationär macht.

## Gleichung
Für hinreichend glatte Extremalkurven gilt

$$
\frac{\partial L}{\partial y}
-\frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right)=0.
$$

Äquivalent: $\frac{d}{dx}\frac{\partial L}{\partial y'}=\frac{\partial L}{\partial y}$.

## Warum?
Man variiert $y$ zu $y+\varepsilon\eta$ mit $\eta(a)=\eta(b)=0$, leitet $J$ nach $\varepsilon$ ab und integriert den Term mit $\eta'$ partiell. Da die Variation $\eta$ im Inneren beliebig ist, muss ihr Koeffizient verschwinden.

## Beispiel: kürzeste Verbindung
Für die Länge einer Kurve $y(x)$ ist $L=\sqrt{1+(y')^2}$. Da $L$ nicht direkt von $y$ abhängt, ist $\partial L/\partial y=0$, also $\frac{d}{dx}(y'/\sqrt{1+(y')^2})=0$. Daraus folgt $y'=\text{konstant}$: Extremalkurven sind Geraden.

## Verbindung
Das Prinzip der Variationsrechnung wird durch die [[Variationsrechnung mit Nebenbedingungen]] erweitert. In der Mechanik führt dasselbe Prinzip zur Bewegungsgleichung aus der Lagrange-Funktion.

## Typischer Fehler
Die Euler-Lagrange-Gleichung als direkte Lösung ansehen. Sie ist selbst eine DGL, die anschließend mit Randbedingungen gelöst werden muss.
