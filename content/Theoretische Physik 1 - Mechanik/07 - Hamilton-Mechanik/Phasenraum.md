---
fach: Theoretische Physik
semester: 2
kapitel: "07 - Hamilton-Mechanik"
aliases: [phase space, Zustandsraum]
tags: [theoretische-physik, mechanik, hamilton]
---
# Phasenraum (phase space)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/analytical-mechanics/phase-space/)

Der Phasenraum enthält nicht nur die Position, sondern auch den Impuls. Ein Punkt darin legt den momentanen Zustand eines mechanischen Systems vollständig fest.

## Koordinaten und Bewegung
Für $n$ Freiheitsgrade hat der Phasenraum die Koordinaten
$$
(q_1,\ldots,q_n,p_1,\ldots,p_n)
$$
und damit Dimension $2n$. Die [[Hamilton-Formalismus|Hamilton-Gleichungen]] erzeugen eine Kurve im Phasenraum, die Phasenraumtrajektorie.

**Beispiel: Oszillator.** Für $H=p^2/(2m)+kx^2/2=E$ gilt
$$
\frac{p^2}{2mE}+\frac{x^2}{2E/k}=1.
$$
Bei fester Energie ist die Trajektorie eine Ellipse. Die Bewegung läuft auf ihr entlang, nicht quer durch die Energieschale.

## Warum ist das Bild nützlich?
Ein einzelner Ort $q$ sagt nicht, ob das Teilchen nach links oder rechts läuft. Der Impuls unterscheidet diese Zustände. Erhaltungsgrößen beschränken die möglichen Trajektorien auf Flächen oder Kurven.

Der Hamilton-Fluss erhält Phasenraumvolumen; das ist der [[Satz von Liouville]]. Die algebraische Sprache für Zeitentwicklung ist die [[Poisson-Klammer]].

**Typischer Fehler:** Die Zahl der Phasenraumdimensionen mit der Zahl der Freiheitsgrade verwechseln.
