---
fach: Theoretische Physik
semester: 2
kapitel: "02 - Newtonsche Dynamik"
aliases: [systems of particles, Mehrteilchensystem]
tags: [theoretische-physik, mechanik]
---
# Systeme von Massenpunkten (systems of particles)

Bei vielen Teilchen trennt man die Bewegung des Gesamtsystems von der Bewegung innerhalb des Systems. Das macht besonders die Impulsbilanz übersichtlich.

## Schwerpunktbewegung
Für Teilchen mit Massen $m_i$ und Positionen $\vec r_i$ ist
$$
M=\sum_i m_i,\qquad
\vec R=\frac{1}{M}\sum_i m_i\vec r_i.
$$
Summiert man die Bewegungsgleichungen, heben sich innere Kräfte paarweise auf, wenn sie das Wechselwirkungsprinzip erfüllen. Dann gilt
$$
M\ddot{\vec R}=\vec F_{\rm ext},\qquad
\frac{d\vec P}{dt}=\vec F_{\rm ext}.
$$
Ohne äußere Kraft bewegt sich der Schwerpunkt gleichförmig; der Gesamtimpuls bleibt erhalten.

## Beispiel: Feuerwerk
Nach der Explosion wirken starke innere Kräfte zwischen den Fragmenten. Sie ändern deren Relativbewegung, aber nicht die Schwerpunktbahn, solange äußere Kräfte während der kurzen Explosion vernachlässigbar sind.

Die Trennung in Schwerpunkt- und Relativkoordinaten ist der Kern der [[Reduktion des Zweikörperproblems]]. Bei konservativen Kräften lässt sich außerdem die Gesamtenergie in Schwerpunkt- und innere Energie zerlegen.

**Typischer Fehler:** Innere Kräfte in der Gesamtbilanz mitzählen, obwohl sie sich bei paarweiser Wechselwirkung aufheben.
