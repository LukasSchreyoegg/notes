---
fach: Theoretische Physik
semester: 2
aliases: [Newton-Lagrange-Hamilton, drei Formulierungen der Mechanik]
tags: [theoretische-physik, mechanik, zusammenhang]
---
# Wie hängen Newton, Lagrange und Hamilton zusammen?

Newton, Lagrange und Hamilton beschreiben dieselbe klassische Bewegung mit unterschiedlichen Zustandsgrößen und Gleichungen. Die Wahl der Formulierung richtet sich danach, welche Darstellung das Problem am einfachsten macht.

## Drei Blickwinkel auf denselben Oszillator
Für eine Masse $m$ an einer Feder mit Konstante $k$ gilt:

| Formulierung | Zustandsbeschreibung | Gleichungen | Bild im Kopf |
|---|---|---|---|
| Newton | Ort $x$ und Beschleunigung | $m\ddot x=-kx$ | Kräftebilanz |
| Lagrange | Koordinate $x$ und $L=T-U$ | $\frac{d}{dt}\frac{\partial L}{\partial\dot x}=\frac{\partial L}{\partial x}$ | Energieausdrücke und passende Koordinaten |
| Hamilton | Paar $(q,p)$ und $H$ | $\dot q=H_p,\ \dot p=-H_q$ | Bahn im Phasenraum |

Konkret ist $L=\tfrac12m\dot x^2-\tfrac12kx^2$. Mit $p=m\dot x$ wird daraus $H=p^2/(2m)+kx^2/2$. Alle drei Wege liefern $\ddot x+(k/m)x=0$.

## Warum gibt es mehrere Wege?
- **Newton** ist direkt, wenn Kräfte und Beschleunigungen leicht zu bestimmen sind.
- **Lagrange** ist praktisch bei Zwangsbedingungen und gekrümmten Koordinaten, weil man passende Freiheitsgrade wählen kann.
- **Hamilton** macht Energieflächen, Symmetrien und die Struktur im [[Phasenraum]] sichtbar.

Der [[Lagrange-Formalismus]] führt über Impulse und Legendre-Transformation zum [[Hamilton-Formalismus]]. In allen Darstellungen bleiben die physikalischen Vorhersagen gleich, sofern dieselben Kräfte, Zwangsbedingungen und Anfangsdaten beschrieben werden.

**Typischer Fehler:** Formulierungen als konkurrierende Theorien ansehen. Sie sind unterschiedliche mathematische Beschreibungen derselben klassischen Mechanik.
