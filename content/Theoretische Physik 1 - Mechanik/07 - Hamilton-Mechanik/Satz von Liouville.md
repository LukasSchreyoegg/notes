---
fach: Theoretische Physik
semester: 2
kapitel: "07 - Hamilton-Mechanik"
aliases: [Liouville theorem, Liouville-Satz]
tags: [theoretische-physik, mechanik, hamilton]
---
# Satz von Liouville (Liouville's theorem)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/analytical-mechanics/phase-space/)

Hamiltonsche Bewegung kann Phasenraumgebiete verformen, aber ihr Volumen nicht zusammendrücken oder aufblähen. Ein Ensemble von Anfangszuständen behält daher sein Phasenraumvolumen.

## Warum bleibt das Volumen erhalten?
Im Phasenraum ist das Geschwindigkeitsfeld $(\dot q_i,\dot p_i)=(H_{p_i},-H_{q_i})$. Seine Divergenz verschwindet:
$$
\sum_i\left(\frac{\partial\dot q_i}{\partial q_i}+\frac{\partial\dot p_i}{\partial p_i}\right)
=\sum_i\left(\frac{\partial^2H}{\partial q_i\partial p_i}-\frac{\partial^2H}{\partial p_i\partial q_i}\right)=0.
$$
Der Fluss ist also inkompressibel. Die Aussage gilt für glatte Hamilton-Dynamik.

## Dichte eines Ensembles
Eine Phasenraumdichte $\rho$ wird entlang des Flusses mittransportiert:
$$
\frac{\partial\rho}{\partial t}+\{\rho,H\}=0.
$$
Entlang jeder Trajektorie bleibt der Dichtewert konstant.

**Intuition:** Wie bei einer inkompressiblen Flüssigkeit kann ein Klecks gestreckt und gefaltet werden, behält aber sein Volumen.

Der Satz ist eine strukturelle Eigenschaft der [[Hamilton-Formalismus|Hamilton-Gleichungen]] im [[Phasenraum]], nicht einfach eine Folge der Energieerhaltung.

**Typischer Fehler:** Aus Volumenerhaltung schließen, jede einzelne Koordinate oder jede Länge bliebe konstant. Nur das gesamte Phasenraumvolumen ist geschützt.
