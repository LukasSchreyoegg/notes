---
fach: Experimentalphysik
semester: 2
kapitel: "05 - Zeitabhängige Felder"
aliases: [Induktion, Induktionsgesetz, Lenzsche Regel, Faraday, Faraday's law]
tags: [experimentalphysik, elektrodynamik]
---
# Faradaysches Induktionsgesetz (Faraday's law)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/induction/faraday/)

Ändert sich der magnetische Fluss durch eine Leiterschleife, entsteht in ihr eine Spannung. Egal, warum er sich ändert: Feld, Fläche oder Winkel.

![[Induktion_drei_Wege.svg]]

## Was man sieht
- **Magnet in Spule:** Magnet hinein → Zeiger schlägt aus. Heraus → Ausschlag in die andere Richtung. Magnet ruht → nichts.
- **Drehbare Schleife im Magnetfeld:** Bei Gleichstrom im Elektromagneten nur beim Drehen ein Ausschlag, bei Wechselstrom auch ohne Drehen.
- **Waltenhofensches Pendel:** Eine Aluplatte wird zwischen Magnetpolen stark gebremst, eine geschlitzte kaum.
- **Magnet im Kupferrohr:** fällt wie in Sirup. Ein unmagnetischer Eisenring fällt normal.

## Modell
**Faradaysches Gesetz:**
$$U_\text{ind} = \oint_{\partial A} \vec E \cdot d\vec s = -\frac{d\Phi_m}{dt}, \qquad \Phi_m = \int_A \vec B \cdot d\vec A$$

- $\Phi_m$: magnetischer Fluss, „wie viel Feld durch die Fläche geht“
- $\dfrac{d\Phi_m}{dt}$: Es zählt nur die *Änderung*. Ein großer, aber konstanter Fluss induziert nichts.
- $\oint \vec E \cdot d\vec s$: Die Spannung entsteht durch ein elektrisches Feld, das im Kreis läuft.
- $-$: Lenzsche Regel (unten)
- $N$ Windungen: $U_\text{ind} = -N\,\dfrac{d\Phi_m}{dt}$

**Differentiell** (für ruhende Flächen):
$$\nabla \times \vec E = -\frac{\partial \vec B}{\partial t}$$

**Lenzsche Regel:** Der induzierte Strom ist so gerichtet, dass er seiner Ursache entgegenwirkt.

**Drei Wege, den Fluss zu ändern**

| was sich ändert | Fluss | induzierte Spannung | Beispiel |
|---|---|---|---|
| Feld $B(t)$ | $\Phi_m = B(t)\, A$ | $-A\,\dot B$ | Magnet in Spule, Transformator |
| Fläche $A(t)$ | $\Phi_m = B\, L\, x(t)$ | $-B L v$ | Bügel auf Schienen |
| Winkel $\omega t$ | $\Phi_m = BA\cos\omega t$ | $BA\omega\sin\omega t$ | Generator |

## Erklärung
**Bewegter Leiter: Das ist die Lorentzkraft.**
Ein Stab der Länge $L$ bewegt sich mit $v$ durch $B$. Die Ladungen verschieben sich, bis das entstehende Feld die Lorentzkraft ausgleicht:
$$
\begin{aligned}
qE &= qvB \\
U &= E\,L = B L v \\
L\,v &= \frac{dA}{dt} \quad\Rightarrow\quad \lvert U\rvert = B\,\frac{dA}{dt} = \left\lvert\frac{d\Phi_m}{dt}\right\rvert
\end{aligned}
$$

**Ruhende Schleife: Es gibt ein neues E-Feld.**
Ein Ring um eine lange Spule, selbst außerhalb ihres Feldes. Ändert sich der Spulenstrom, fließt im Ring Strom, obwohl sich nichts bewegt. Also muss ein elektrisches Feld entstehen, das im Kreis läuft. Für dieses Feld ist $\oint \vec E \cdot d\vec s \neq 0$, es hat also kein Potential (Wirbelfeld).

**Das Minuszeichen ist Energieerhaltung.**
Mit Plus würde der induzierte Strom die Änderung verstärken, die ihn erzeugt. Ein Stoß gegen den Magneten würde sich selbst beschleunigen, Energie aus dem Nichts.

**Differentielle Form über Stokes:**
$$
\begin{aligned}
\oint_{\partial A} \vec E \cdot d\vec s &= \int_A (\nabla \times \vec E) \cdot d\vec A && \text{Stokes} \\
\int_A (\nabla \times \vec E) \cdot d\vec A &= -\int_A \frac{\partial \vec B}{\partial t} \cdot d\vec A && \text{für jede Fläche } A \\
\nabla \times \vec E &= -\frac{\partial \vec B}{\partial t}
\end{aligned}
$$
In der Elektrostatik war $\nabla \times \vec E = 0$. Ein sich änderndes $\vec B$ erzeugt jetzt ein E-Wirbelfeld.

## Intuition
Ein Leiterkreis „wehrt sich“ gegen jede Änderung des Flusses durch ihn, so wie eine Masse sich gegen Änderung ihrer Geschwindigkeit wehrt. Daraus wird später die [[Selbstinduktion]], die sich in Schaltungen wie eine Trägheit verhält.

Wirbelstrombremse, Kupferrohr, Waltenhofen-Pendel: überall fließen Kreisströme, deren Magnetfeld die Bewegung bremst. Schlitze unterbrechen die großen Kreisströme, deshalb bremst die geschlitzte Platte kaum.

## Beispiel
**Aufgabe:** Ein Metallbügel (Masse $m = 50\,\text{g}$, Länge $L = 0{,}2\,\text{m}$) gleitet reibungsfrei auf zwei Schienen, die links über $R = 0{,}1\,\Omega$ verbunden sind. Senkrecht steht $B = 0{,}5\,\text{T}$. Der Bügel startet mit $v_0 = 2\,\text{m/s}$. Bestimme $v(t)$.

**1. Fluss:** Fläche zwischen Widerstand und Bügel, $A = L\,x$:
$$\Phi_m = B L x$$

**2. Induzierte Spannung und Strom:**
$$
\begin{aligned}
U_\text{ind} &= -\frac{d\Phi_m}{dt} = -BL\dot x = -BLv \\
I &= \frac{\lvert U_\text{ind}\rvert}{R} = \frac{BLv}{R}
\end{aligned}
$$

**3. Kraft auf den Bügel** (Lenz: bremst):
$$F = -I L B = -\frac{B^2 L^2}{R}\, v$$

**4. Newton:**
$$
\begin{aligned}
m\dot v &= -\frac{B^2 L^2}{R}\, v \\
\dot v &= -\frac{1}{\tau}\, v, \qquad \tau = \frac{mR}{B^2 L^2} \\
v(t) &= v_0\, e^{-t/\tau}
\end{aligned}
$$

**5. Zahlen:**
$$\tau = \frac{0{,}05 \cdot 0{,}1}{0{,}5^2 \cdot 0{,}2^2}\,\text{s} = 0{,}5\,\text{s}, \qquad U_0 = BLv_0 = 0{,}2\,\text{V}, \qquad I_0 = 2\,\text{A}$$

**6. Probe über die Energie:** Die ganze Bewegungsenergie muss im Widerstand landen.
$$\int_0^\infty I^2 R\, dt = \frac{B^2 L^2 v_0^2}{R}\int_0^\infty e^{-2t/\tau}\, dt = \frac{B^2 L^2 v_0^2}{R}\cdot\frac{\tau}{2} = \frac12 m v_0^2$$
✓

## Typische Fehler
- $\Phi_m$ statt $d\Phi_m/dt$ verwenden: Konstanter Fluss induziert nichts.
- Windungszahl $N$ vergessen.
- Vorzeichen: Die Richtung von $d\vec A$ legt den positiven Umlaufsinn fest (rechte Hand). Im Zweifel die Richtung mit der Lenzschen Regel prüfen.
