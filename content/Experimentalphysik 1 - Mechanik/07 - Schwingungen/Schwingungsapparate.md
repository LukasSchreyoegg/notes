---
fach: Experimentalphysik
semester: 1
aliases: [Schwingungssysteme, Pendel, Federpendel, Fadenpendel, Physikalisches Pendel, Wippe, U-Rohr, Torsionspendel]
tags: [experimentalphysik, schwingungen, apparate]
---
# Schwingungsapparate


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/pendulum/)

Jede Schwingungsaufgabe läuft gleich: träge Größe aufschreiben, Rückstellkraft finden, kleine Winkel nähern, auf Standardform bringen und $\omega_0$ ablesen.

![[Schwingungsapparate.svg]]

## Das Schema
1. **Koordinate wählen:** $x(t)$ oder $\theta(t)$.
2. **Translation oder Rotation?** → $m\ddot x$ oder $I\ddot\theta$. Träge ist immer das *ganze* bewegte System, $I$ immer um die Drehachse.
3. **Rückstellung finden:**
   - Feder: $-kx$
   - Gewicht mit Hebelarm: $-mgd\sin\theta$
   - Flüssigkeit: Gewicht der Höhendifferenz
4. **Kleine Winkel:** $\sin\theta \approx \theta$ (gut bis etwa $10°$) → lineare DGL.
5. **Reibung und Antrieb** dazuschreiben, falls vorhanden.
6. **Durch die träge Größe teilen** → Standardform → $\omega_0$, $\gamma$, $f_0$ ablesen → passende DGL-Notiz.

$$\omega_0^2 = \frac{\text{Rückstellfaktor}}{\text{träge Größe}}$$

## Standardform

| | Translation | Rotation |
|---|---|---|
| Gleichung | $m\ddot x + b\dot x + kx = F_0\cos\omega t$ | $I\ddot\theta + c\dot\theta + D\theta = M_0\cos\omega t$ |
| $2\gamma$ | $b/m$ | $c/I$ |
| $\omega_0^2$ | $k/m$ | $D/I$ |
| $f_0$ | $F_0/m$ | $M_0/I$ |

$$\ddot x + 2\gamma\,\dot x + \omega_0^2\, x = f_0\cos\omega t$$

Weiter mit [[DGL - Ungedämpfte freie Schwingung|ungedämpft frei]], [[DGL - Gedämpfte freie Schwingung|gedämpft frei]], [[DGL - Ungedämpfte erzwungene Schwingung|ungedämpft erzwungen]] oder [[DGL - Gedämpfte erzwungene Schwingung|gedämpft erzwungen]].

## Die Apparate
### Federpendel
$$
\begin{aligned}
m\ddot x &= -kx \\
\ddot x + \tfrac{k}{m}\, x &= 0 \\
\omega_0 &= \sqrt{\tfrac{k}{m}}
\end{aligned}
$$

**Vertikal:** Die Schwerkraft ist eine konstante Kraft und verschiebt nur die Ruhelage.
$$
\begin{aligned}
m\ddot x &= mg - kx \\
0 &= mg - kx_0 \quad\Rightarrow\quad x_0 = \frac{mg}{k} && \text{Ruhelage} \\
y &= x - x_0 \\
m\ddot y &= mg - k(y + x_0) = -ky && \text{gleiches } \omega_0
\end{aligned}
$$

### Fadenpendel
Rotation um den Aufhängepunkt, $I = ml^2$, Hebelarm $l$:
$$
\begin{aligned}
M &= -mgl\sin\theta \\
ml^2\,\ddot\theta &= -mgl\sin\theta \approx -mgl\,\theta && \sin\theta \approx \theta \\
\ddot\theta + \tfrac{g}{l}\,\theta &= 0 \\
\omega_0 &= \sqrt{\tfrac{g}{l}}, \qquad T = 2\pi\sqrt{\tfrac{l}{g}}
\end{aligned}
$$
Die Masse kürzt sich: Sie steckt in der Rückstellung *und* in der Trägheit.

### Physikalisches Pendel
Starrer Körper, Drehachse $A$, Schwerpunkt $S$ im Abstand $d$:
$$
\begin{aligned}
M &= -mgd\sin\theta \\
I_A\,\ddot\theta + mgd\,\theta &= 0 \\
\omega_0 &= \sqrt{\frac{mgd}{I_A}}, \qquad I_A = I_S + md^2 && \text{Steiner}
\end{aligned}
$$
- Punktmasse am Faden: $I_A = ml^2$, $d = l$ → wieder $\sqrt{g/l}$.
- Stab, am Ende aufgehängt: $I_A = \tfrac13 mL^2$, $d = \tfrac{L}{2}$ → $\omega_0 = \sqrt{\tfrac{3g}{2L}}$.

### Wippe
Ein Brett (Länge $L$) dreht sich um eine Achse $A$. Die Fragen, die alles entscheiden:
- Wo ist die Drehachse?
- Wo ist der Schwerpunkt?
- Gibt es einen Abstand $d$ zwischen beiden?

Liegt $S$ im Abstand $d$ **unter** der Achse, ist die Wippe ein physikalisches Pendel:
$$
\begin{aligned}
M &= -mgd\sin\theta \approx -mgd\,\theta \\
I_A &= \tfrac{1}{12}mL^2 + md^2 \\
\omega_0 &= \sqrt{\frac{mgd}{I_A}} = \sqrt{\frac{gd}{\tfrac{1}{12}L^2 + d^2}}
\end{aligned}
$$
- $d = 0$ (Achse im Schwerpunkt): kein Rückstellmoment, die Wippe bleibt in jeder Lage stehen.
- $S$ **über** der Achse: Das Moment treibt weg statt zurück, es gibt keine Schwingung.

### U-Rohr
Flüssigkeitssäule der Länge $L$, Querschnitt $A$, Dichte $\rho$. Steigt eine Seite um $h$, sinkt die andere um $h$:
$$
\begin{aligned}
m &= \rho A L && \text{die ganze Säule ist träge} \\
F &= -\rho A\,(2h)\, g && \text{Gewicht der Höhendifferenz } 2h \\
\rho A L\,\ddot h &= -2\rho A g\, h \\
\ddot h + \tfrac{2g}{L}\, h &= 0 \\
\omega_0 &= \sqrt{\tfrac{2g}{L}}
\end{aligned}
$$

### Torsionspendel (Drehschwingung)
Draht mit Winkelrichtgröße $D$, Scheibe mit Trägheitsmoment $I$:
$$
\begin{aligned}
M &= -D\theta \\
I\ddot\theta + D\theta &= 0 \\
\omega_0 &= \sqrt{\tfrac{D}{I}} \quad\Rightarrow\quad I = \frac{D\,T^2}{4\pi^2} && \text{so misst man } I
\end{aligned}
$$

## Übersicht

| System | träge | Rückstellung | $\omega_0$ |
|---|---|---|---|
| Federpendel | $m$ | $F = -kx$ | $\sqrt{k/m}$ |
| Fadenpendel | $ml^2$ | $M = -mgl\sin\theta$ | $\sqrt{g/l}$ |
| Physikalisches Pendel | $I_A$ | $M = -mgd\sin\theta$ | $\sqrt{mgd/I_A}$ |
| Wippe | $I_A$ | $M = -mgd\sin\theta$ | $\sqrt{mgd/I_A}$ |
| U-Rohr | $\rho A L$ | $F = -2\rho A g h$ | $\sqrt{2g/L}$ |
| Torsionspendel | $I$ | $M = -D\theta$ | $\sqrt{D/I}$ |

## Typische Fehler
- Nur den Teil als träge zählen, der sich sichtbar bewegt. Beim U-Rohr ist es die ganze Säule $\rho AL$.
- $I$ um den Schwerpunkt statt um die Drehachse nehmen. Steiner nicht vergessen.
- Beim U-Rohr $h$ statt $2h$ als Höhendifferenz.
- $\sin\theta \approx \theta$ mit $\theta$ in Grad statt im Bogenmaß.
