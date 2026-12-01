---
fach: Theoretische Physik
semester: 2
kapitel: "04 - Zweikörperproblem"
aliases: [effective potential, Zentrifugalbarriere]
tags: [theoretische-physik, mechanik]
---
# Effektives Potential (effective potential)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/orbits/kepler/)

Bei einer Zentralkraft bleibt der Drehimpuls erhalten. Dadurch lässt sich die radiale Bewegung wie eine eindimensionale Bewegung auffassen, wenn man den Drehimpulsanteil als Teil eines effektiven Potentials behandelt.

## Radiale Energie
Für reduzierte Masse $\mu$ und Drehimpulsbetrag $L$ gilt
$$
E=\frac12\mu\dot r^2+U_{\rm eff}(r),\qquad
U_{\rm eff}(r)=U(r)+\frac{L^2}{2\mu r^2}.
$$
Der zweite Term ist die Zentrifugalbarriere. Er wird groß, wenn $r$ klein wird und $L\ne0$ ist.

## Was verrät der Graph?
- Erlaubt sind Radien mit $E\ge U_{\rm eff}(r)$.
- Umkehrpunkte erfüllen $E=U_{\rm eff}(r)$.
- Kreisbahnen liegen an stationären Punkten: $U'_{\rm eff}(r_0)=0$.
- Ein Minimum bedeutet stabile Kreisbahn; ein Maximum instabile.

**Beispiel: Keplerpotential.** Für $U=-\kappa/r$ hat $U_{\rm eff}=-\kappa/r+L^2/(2\mu r^2)$. Bei $L\ne0$ geht der zweite Term für $r\to0$ schneller gegen $+\infty$ als das Keplerpotential gegen $-\infty$; ein Sturz ins Zentrum wird durch die Drehimpulsbarriere verhindert.

Die Energieform ist die radiale Version der [[Eindimensionale Bewegung im Potential|Bewegung im Potential]]. Der Zusammenhang zwischen radialer und Winkelbewegung ergibt die Bahn im [[Kepler-Problem]].

**Typischer Fehler:** Den Zentrifugalterm als echte zusätzliche Wechselwirkung behandeln; er stammt aus der Trennung der Winkelbewegung.
