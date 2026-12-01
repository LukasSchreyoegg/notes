---
fach: Experimentalphysik
semester: 2
kapitel: "07 - Elektromagnetische Schwingungen"
aliases: [gekoppelte LRC-Kreise, coupled resonant circuits]
tags: [experimentalphysik, elektrodynamik, schwingungen]
---
# Gekoppelte Schwingkreise (coupled resonant circuits)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/ac-circuits/coupled/)

Zwei Schwingkreise tauschen Energie über ein gemeinsames Magnetfeld aus. Statt einer Eigenfrequenz besitzt das Gesamtsystem mehrere Normalmoden.

## Zwei identische, induktiv gekoppelte Kreise
Für gleiche $L,C$ und gegenseitige Induktivität $M$ (Vorzeichen so gewählt, dass gleichphasige Ströme die Flüsse addieren):

$$
L\ddot q_1+M\ddot q_2+\frac{q_1}{C}=0,\qquad
M\ddot q_1+L\ddot q_2+\frac{q_2}{C}=0.
$$

## Normalmoden
- **Gleichphasig:** $q_1=q_2$, daher $\omega_+=1/\sqrt{C(L+M)}$.
- **Gegenphasig:** $q_1=-q_2$, daher $\omega_-=1/\sqrt{C(L-M)}$.

Vorausgesetzt ist $0<M<L$. Bei anderer Spulenorientierung ändert sich das Vorzeichen von $M$ und die Modenbezeichnungen tauschen.

## Beispiel
Mit $L=0{,}10\,\mathrm H$, $M=0{,}020\,\mathrm H$, $C=100\,\mu\mathrm F$:

$$
f_+=\frac1{2\pi\sqrt{C(L+M)}}=45{,}9\,\mathrm{Hz},\qquad
f_-=\frac1{2\pi\sqrt{C(L-M)}}=56{,}3\,\mathrm{Hz}.
$$

Eine Anfangsauslenkung nur eines Kreises überlagert beide Moden; die Schwebung zeigt den periodischen Energieaustausch.

## Verbindung
Jeder einzelne Kreis ist ein [[LRC-Schwingkreis]]. Das Prinzip der Modenüberlagerung entspricht mechanisch den [[Gekoppelte Oszillatoren|gekoppelten Oszillatoren]].

## Typische Fehler
- Kopplungsinduktivität $M$ als Selbstinduktivität $L$ behandeln.
- Das Vorzeichen der gegenseitigen Induktion ignorieren; es hängt von Wicklungsrichtung und Stromkonvention ab.
