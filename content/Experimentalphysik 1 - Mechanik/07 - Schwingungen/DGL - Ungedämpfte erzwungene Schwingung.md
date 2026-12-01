---
fach: Experimentalphysik
semester: 1
aliases: [ungedämpfte erzwungene Schwingung, ungedämpft getrieben, Schwebung, Resonanzkatastrophe, undamped driven oscillation]
tags: [experimentalphysik, schwingungen, dgl]
---
# DGL: Ungedämpfte erzwungene Schwingung


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/oscillator/)

Eine periodische Kraft treibt eine reibungsfreie Feder an. Neben der Resonanz entsteht eine Schwebung, in Resonanz wächst die Amplitude ohne Grenze.

## Die DGL
$$\ddot x + \omega_0^2\, x = f_0\cos\omega t, \qquad \omega_0^2 = \frac{k}{m}, \quad f_0 = \frac{F_0}{m}$$

- $f_0\cos\omega t$: äußere Kraft pro Masse mit Erregerfrequenz $\omega$
- rechte Seite $\neq 0$ → inhomogen: $x = x_h + x_p$

## Ergebnis
Mit $x(0) = x_0$ und $\dot x(0) = v_0$:

| Fall | $x(t)$ |
|---|---|
| $\omega \neq \omega_0$ | $\left(x_0 - C\right)\cos\omega_0 t + \dfrac{v_0}{\omega_0}\sin\omega_0 t + C\cos\omega t, \quad C = \dfrac{f_0}{\omega_0^2 - \omega^2}$ |
| $\omega = \omega_0$ (Resonanz) | $x_0\cos\omega_0 t + \dfrac{v_0}{\omega_0}\sin\omega_0 t + \dfrac{f_0}{2\omega_0}\, t\sin\omega_0 t$ |

Aus der Ruhe ($x_0 = v_0 = 0$) wird daraus die Schwebung $C(\cos\omega t - \cos\omega_0 t)$ bzw. $\frac{f_0}{2\omega_0}\, t\sin\omega_0 t$.

![[DGL_ungedaempft_erzwungen.svg]]

## Durchrechnung
**DGL aufstellen**
$$
\begin{aligned}
m\ddot x &= -kx + F_0\cos\omega t \\
\ddot x + \omega_0^2\, x &= f_0\cos\omega t && \omega_0^2 = \tfrac{k}{m},\ \ f_0 = \tfrac{F_0}{m} \\
x(t) &= x_h(t) + x_p(t)
\end{aligned}
$$

**Homogene Lösung** $\ddot x_h + \omega_0^2 x_h = 0$ (wie [[DGL - Ungedämpfte freie Schwingung|ungedämpft frei]]):
$$x_h(t) = A\cos\omega_0 t + B\sin\omega_0 t$$

**Partikuläre Lösung** ($\omega \neq \omega_0$), Ansatz vom Typ der rechten Seite:
$$
\begin{aligned}
x_p(t) &= C\cos\omega t && \text{kein } \dot x \text{ in der DGL} \Rightarrow \cos \text{ reicht} \\
\ddot x_p(t) &= -\omega^2 C\cos\omega t \\
-\omega^2 C\cos\omega t + \omega_0^2\, C\cos\omega t &= f_0\cos\omega t && :\cos\omega t \\
C\left(\omega_0^2 - \omega^2\right) &= f_0 \\
C &= \frac{f_0}{\omega_0^2 - \omega^2}
\end{aligned}
$$

**Anfangsbedingungen** (auf die *ganze* Lösung $x_h + x_p$ anwenden):
$$
\begin{aligned}
x(t) &= A\cos\omega_0 t + B\sin\omega_0 t + C\cos\omega t \\
\dot x(t) &= -A\omega_0\sin\omega_0 t + B\omega_0\cos\omega_0 t - C\omega\sin\omega t \\
x(0) &= A + C = x_0 \quad\Rightarrow\quad A = x_0 - C \\
\dot x(0) &= B\omega_0 = v_0 \quad\Rightarrow\quad B = \frac{v_0}{\omega_0} \\[6pt]
x(t) &= \left(x_0 - C\right)\cos\omega_0 t + \frac{v_0}{\omega_0}\sin\omega_0 t + C\cos\omega t
\end{aligned}
$$

**Schwebung** (aus der Ruhe, $x_0 = v_0 = 0$):
$$
\begin{aligned}
x(t) &= C\left(\cos\omega t - \cos\omega_0 t\right) \\
&= 2C\,\sin\frac{(\omega_0 - \omega)\,t}{2}\,\sin\frac{(\omega_0 + \omega)\,t}{2} && \cos a - \cos b = -2\sin\tfrac{a+b}{2}\sin\tfrac{a-b}{2}
\end{aligned}
$$
Langsame Einhüllende mal schnelle Schwingung.

---

**Resonanz** ($\omega = \omega_0$)
Der Ansatz $C\cos\omega_0 t$ löst schon die homogene DGL:
$$-\omega_0^2 C\cos\omega_0 t + \omega_0^2 C\cos\omega_0 t = 0 \neq f_0\cos\omega_0 t$$
Die rechte Seite hat dieselbe Form wie eine homogene Lösung → Ansatz mit Faktor $t$:
$$
\begin{aligned}
x_p &= t\left(a\cos\omega_0 t + b\sin\omega_0 t\right) \\
\dot x_p &= \left(a\cos\omega_0 t + b\sin\omega_0 t\right) + t\,\omega_0\left(-a\sin\omega_0 t + b\cos\omega_0 t\right) \\
\ddot x_p &= 2\omega_0\left(-a\sin\omega_0 t + b\cos\omega_0 t\right) - t\,\omega_0^2\left(a\cos\omega_0 t + b\sin\omega_0 t\right) \\
\ddot x_p + \omega_0^2\, x_p &= 2\omega_0\left(-a\sin\omega_0 t + b\cos\omega_0 t\right) = f_0\cos\omega_0 t \\
\sin: \quad -2\omega_0 a &= 0 \quad\Rightarrow\quad a = 0 \\
\cos: \quad 2\omega_0 b &= f_0 \quad\Rightarrow\quad b = \frac{f_0}{2\omega_0} \\[6pt]
x_p(t) &= \frac{f_0}{2\omega_0}\, t\sin\omega_0 t
\end{aligned}
$$
$x_p(0) = 0$ und $\dot x_p(0) = 0$, also bleibt $A = x_0$, $B = v_0/\omega_0$.

**Probe über den Grenzwert:** Für $\omega \to \omega_0$ ist $\sin\frac{(\omega_0 - \omega)t}{2} \approx \frac{(\omega_0 - \omega)t}{2}$:
$$2C\,\frac{(\omega_0 - \omega)\,t}{2}\,\sin\omega_0 t = \frac{f_0}{\omega_0 + \omega}\, t\sin\omega_0 t \;\to\; \frac{f_0}{2\omega_0}\, t\sin\omega_0 t$$
✓

## Was man daran abliest
- $\omega < \omega_0$: $C > 0$, die Masse schwingt im Takt der Kraft. $\omega > \omega_0$: $C < 0$, gegenphasig.
- Je näher $\omega$ an $\omega_0$, desto größer und langsamer die Schwebung.
- In Resonanz führt der Antrieb jede Periode Energie zu, die nirgends abfließt → Amplitude wächst linear.
- Ohne Reibung klingt $x_h$ nie ab, es gibt keinen eingeschwungenen Zustand → [[DGL - Gedämpfte erzwungene Schwingung|gedämpfter Fall]].

## Typische Fehler
- Die Anfangsbedingungen nur in $x_h$ einsetzen und $x_p$ danach addieren. Dann ist $x(0) = x_0 + C \neq x_0$.
- Bei $\omega = \omega_0$ den normalen Ansatz nehmen → Widerspruch $0 = f_0$.
