---
fach: Theoretische Physik
semester: 2
kapitel: "09 - Spezielle Relativitätstheorie"
aliases: [Minkowski spacetime, four-vectors, Vierervektor]
tags: [theoretische-physik, relativitaet]
---
# Minkowski-Raum und Vierervektoren (Minkowski spacetime and four-vectors)

In der speziellen Relativität sind Raum und Zeit Teile einer gemeinsamen Raumzeit. Vierervektoren fassen Größen so zusammen, dass Lorentz-Transformationen ihre Beziehung zwischen Bezugssystemen erhalten.

## Raumzeitintervall
Wir verwenden die Signatur $(-,+,+,+)$ und schreiben
$$
x^\mu=(ct,\vec x),\qquad
ds^2=\eta_{\mu\nu}dx^\mu dx^\nu=-c^2dt^2+d\vec x^{,2}.
$$
Das Intervall ist unter Lorentz-Transformationen invariant. Für Licht ist $ds^2=0$, für massive Teilchen ist $ds^2<0$ entlang der Weltlinie.

## Vierervektoren
Ein Vierervektor $A^\mu$ besitzt eine Zeitkomponente und drei Raumkomponenten, die sich gemeinsam transformieren. Seine Minkowski-Norm $A_\mu A^\mu$ ist invariant. Die Eigenzeit $d\tau$ eines massiven Teilchens erfüllt $c^2d\tau^2=-ds^2$.

**Intuition:** Beobachter einigen sich nicht auf getrennte Zeit- und Raumabstände, aber auf das Raumzeitintervall. Die Lichtkegelstruktur ordnet Ereignisse nach möglichen kausalen Verbindungen.

Die Energie und der Impuls bilden zusammen den [[Viererimpuls]]. In Experimentalphysik beschreibt das [[Minkowski-Diagramm]] dieselbe Geometrie zeichnerisch.

**Typischer Fehler:** Die Metriksignatur wechseln, ohne Vorzeichen in Normen und Energie-Impuls-Relation anzupassen.
