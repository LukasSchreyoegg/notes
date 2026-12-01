---
fach: Experimentalphysik
semester: 2
kapitel: "05 - Zeitabhängige Felder"
aliases: [Maxwell-Ergänzung, displacement current]
tags: [experimentalphysik, elektrodynamik, felder]
---
# Verschiebungsstrom (displacement current)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/em-waves/displacement-current/)

Zwischen den Platten eines ladenden Kondensators fließen keine freien Ladungen durch das Dielektrikum. Trotzdem ändert sich dort das elektrische Feld; Maxwell behandelt diese Änderung in der Ampère-Gleichung wie einen Strombeitrag.

## Definition im Vakuum
Die Verschiebungsstromdichte ist

$$
\vec j_D=\varepsilon_0\frac{\partial\vec E}{\partial t}.
$$

Durch eine Fläche $A$ ergibt sich $I_D=\varepsilon_0\,d\Phi_E/dt$, wobei $\Phi_E=\int_A\vec E\cdot d\vec A$.

## Warum nötig?
Wähle für denselben Umlauf zwei Flächen: eine durch den Draht und eine zwischen den Kondensatorplatten. Durch die erste fließt Leitungsstrom; durch die zweite kein Ladungsträgerstrom. Der Verschiebungsstrom macht den magnetischen Umlauf für beide Flächen gleich.

Beim idealen Kondensator gilt während des Ladens $I_D=I$.

## Beispiel
Ein Kondensator wird mit konstantem Strom $I=2\,\mathrm{mA}$ geladen. Dann ist der Verschiebungsstrom zwischen den Platten ebenfalls $2\,\mathrm{mA}$, obwohl dort keine Leitung durch das Isoliermaterial stattfindet.

## Verbindung
Der Term ergänzt das [[Ampèresches Gesetz]] zu einer Maxwell-Gleichung: [[Maxwell-Gleichungen]]. Er erklärt, wie veränderliche elektrische Felder Magnetfelder erzeugen.

## Typische Fehler
- Verschiebungsstrom als Elektronenfluss durch den Kondensator interpretieren.
- Den Begriff mit elektrischer Verschiebung $\vec D$ gleichsetzen.
