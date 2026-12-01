---
fach: Theoretische Physik
semester: 2
kapitel: "02 - Newtonsche Dynamik"
aliases: [one-dimensional motion in a potential, Bewegung im Potential]
tags: [theoretische-physik, mechanik]
---
# Eindimensionale Bewegung im Potential (one-dimensional motion in a potential)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/energy-momentum/energy-landscape/)

In einer Dimension lässt sich die Bewegung unter einer konservativen Kraft vollständig aus der Energie und der Kurve $U(x)$ verstehen. Es gilt $F(x)=-U'(x)$.

## Energie und erlaubte Bereiche
$$
E=\frac12m\dot x^2+U(x),\qquad
\dot x=\pm\sqrt{\frac{2}{m}\bigl(E-U(x)\bigr)}.
$$
Klassisch erreichbar sind nur Punkte mit $E\ge U(x)$. Die Umkehrpunkte erfüllen $E=U(x)$, dort ist momentan $\dot x=0$.

**Beispiel: harmonischer Oszillator.** Für $U(x)=\tfrac12kx^2$ und Energie $E$ liegen die Umkehrpunkte bei $x=\pm A$, wobei $A=\sqrt{2E/k}$. Zwischen ihnen wechselt die Bewegung periodisch die Richtung.

## Gleichgewicht und Stabilität
Ein Gleichgewicht $x_0$ erfüllt $U'(x_0)=0$. Ist $U''(x_0)>0$, liegt ein lokales Minimum vor und kleine Auslenkungen schwingen näherungsweise mit $\omega=\sqrt{U''(x_0)/m}$. Ein Maximum ist instabil.

Für gebundene Bewegung bleibt $x$ in einem endlichen Bereich zwischen Umkehrpunkten. Die Energieperspektive ergänzt die direkte Newton-Gleichung und führt beim Zweikörperproblem zum [[Effektives Potential]].

**Typischer Fehler:** $E<U(x)$ als erlaubten Bereich lesen. Dann wäre $\dot x^2<0$.
