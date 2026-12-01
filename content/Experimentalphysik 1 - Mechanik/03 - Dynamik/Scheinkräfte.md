---
fach: Experimentalphysik
semester: 1
kapitel: "03 - Dynamik"
aliases: [Trägheitskräfte, Pseudokraft, fictitious forces]
tags: [experimentalphysik, mechanik, dynamik]
---
# Scheinkräfte (fictitious forces)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rotating-frames/foucault/)

In einem beschleunigten Bezugssystem scheint Newtons Bewegungsgesetz eine zusätzliche Kraft zu brauchen. Diese Scheinkraft entsteht durch die Wahl des Bezugssystems, nicht durch eine Wechselwirkung.

## Beschleunigtes Bezugssystem
Bewegt sich der Ursprung des Systems $S'$ relativ zu einem Inertialsystem $S$ mit Beschleunigung $\vec a_0$, dann

$$
m\vec a'=\vec F_{\mathrm{real}}-m\vec a_0.
$$

Die translatorische Scheinkraft ist $\vec F_{\mathrm{schein}}=-m\vec a_0$.

## Rotierendes System
Für ein System mit Winkelgeschwindigkeit $\vec\Omega$ treten zusätzlich auf:

- **Zentrifugalkraft:** $-m\,\vec\Omega\times(\vec\Omega\times\vec r)$, radial nach außen.
- **Corioliskraft:** $-2m\,\vec\Omega\times\vec v'$, wenn sich der Körper relativ zum System bewegt.
- **Eulerkraft:** $-m\,\dot{\vec\Omega}\times\vec r$, wenn sich die Rotation ändert.

## Beispiel: anfahrender Zug
Ein Zug beschleunigt nach vorn mit $a_0$. Im Zugrahmen erscheint auf einen ruhenden Fahrgast eine Kraft $ma_0$ nach hinten. Im Inertialsystem wird derselbe Effekt durch den Sitz erklärt, der den Fahrgast nach vorn beschleunigt.

## Verbindung
Die Galilei-Transformation verbindet gleichförmig gegeneinander bewegte Inertialsysteme: [[Galilei-Transformation]]. Scheinkräfte braucht man erst, wenn das Bezugssystem selbst beschleunigt.

## Typische Fehler
- Scheinkräfte als Wechselwirkungskraft eines anderen Körpers einzeichnen.
- Zentrifugalkraft im Inertialsystem ergänzen.
- Corioliskraft ignorieren, obwohl sich der Körper im rotierenden System bewegt.
