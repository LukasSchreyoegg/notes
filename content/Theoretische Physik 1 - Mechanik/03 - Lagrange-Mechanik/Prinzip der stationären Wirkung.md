---
fach: Theoretische Physik
semester: 2
kapitel: "03 - Lagrange-Mechanik"
aliases: [principle of stationary action, Hamiltonsches Prinzip]
tags: [theoretische-physik, mechanik, lagrange]
---
# Prinzip der stationären Wirkung (principle of stationary action)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/analytical-mechanics/least-action/)

Von allen denkbaren Bahnen zwischen denselben Endpunkten erfüllt die wirkliche Bahn eine Variationsbedingung: Die Wirkung ist stationär gegenüber kleinen Bahnänderungen.

## Wirkung und Aussage
Für eine Bahn $q(t)$ zwischen festen Zeiten $t_1,t_2$ ist
$$
S[q]=\int_{t_1}^{t_2}L(q,\dot q,t)\,dt.
$$
Stationarität bedeutet $\delta S=0$ für kleine Variationen $q(t)+\epsilon\eta(t)$ mit $\eta(t_1)=\eta(t_2)=0$. Ein stationärer Wert muss kein Minimum sein; auch ein Maximum oder Sattelpunkt erfüllt die Bedingung.

## Wie daraus die Bewegungsgleichung folgt
$$
\begin{aligned}
\delta S&=\int\left(\frac{\partial L}{\partial q}\eta+\frac{\partial L}{\partial\dot q}\dot\eta\right)dt\\
&=\int\left(\frac{\partial L}{\partial q}-\frac{d}{dt}\frac{\partial L}{\partial\dot q}\right)\eta\,dt
&&\text{partielle Integration; Randterm null.}
\end{aligned}
$$
Da $\eta(t)$ im Inneren beliebig ist, muss der Klammerausdruck verschwinden. Das ergibt die [[Lagrange-Formalismus|Euler-Lagrange-Gleichung]].

**Beispiel:** Für $L=\tfrac12m\dot x^2-U(x)$ folgt $m\ddot x=-U'(x)$, also Newtons Bewegungsgleichung.

Das Prinzip macht Symmetrien und Erhaltungsgrößen systematisch sichtbar; der Zusammenhang wird im [[Noether-Theorem]] präzisiert. Es ist auch der Ausgangspunkt der [[Euler-Lagrange-Gleichung]] in der Variationsrechnung.

**Typischer Fehler:** „Stationär“ automatisch mit „minimal“ gleichsetzen.
