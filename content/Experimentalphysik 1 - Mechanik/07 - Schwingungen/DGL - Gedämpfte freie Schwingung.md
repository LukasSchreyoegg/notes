---
fach: Experimentalphysik
semester: 1
aliases: [gedämpfte Schwingung, Schwingfall, Kriechfall, aperiodischer Grenzfall, unterkritisch, überkritisch, damped free oscillation]
tags: [experimentalphysik, schwingungen, dgl]
---
# DGL: Gedämpfte freie Schwingung


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/oscillator/)

Reibung proportional zur Geschwindigkeit bremst die Feder, zum Beispiel eine Masse in Flüssigkeit. Je nach Stärke schwingt sie aus, kriecht zurück oder kehrt am schnellsten ohne Überschwingen in die Ruhelage zurück.

## Die DGL
$$\ddot x + 2\gamma\,\dot x + \omega_0^2\, x = 0, \qquad \omega_0^2 = \frac{k}{m}, \quad 2\gamma = \frac{b}{m}$$

- $2\gamma\,\dot x$: Reibungskraft $F_R = -b\dot x$ pro Masse
- $\gamma$: Dämpfungskonstante, $1/\gamma$ = Abklingzeit
- $\omega_0$: Eigenfrequenz *ohne* Dämpfung

## Ergebnis
Mit $x(0) = x_0$ und $\dot x(0) = v_0$:

| Fall | wann | $x(t)$ |
|---|---|---|
| unterkritisch (Schwingfall) | $\gamma < \omega_0$ | $e^{-\gamma t}\left[x_0\cos\omega_d t + \dfrac{v_0 + \gamma x_0}{\omega_d}\sin\omega_d t\right]$ |
| kritisch (aperiodischer Grenzfall) | $\gamma = \omega_0$ | $e^{-\gamma t}\left[x_0 + (v_0 + \gamma x_0)\, t\right]$ |
| überkritisch (Kriechfall) | $\gamma > \omega_0$ | $e^{-\gamma t}\left[A\, e^{\alpha t} + B\, e^{-\alpha t}\right]$ |

$$\omega_d = \sqrt{\omega_0^2 - \gamma^2}, \qquad \alpha = \sqrt{\gamma^2 - \omega_0^2}, \qquad A = \frac{v_0 + (\gamma + \alpha)\,x_0}{2\alpha}, \quad B = \frac{(\alpha - \gamma)\,x_0 - v_0}{2\alpha}$$

$\omega_d$ ist die tatsächliche Schwingungsfrequenz. **Welcher Fall?** $\gamma$ mit $\omega_0$ vergleichen, also $b$ mit $2\sqrt{km}$.

![[DGL_gedaempft_frei.svg]]

## Durchrechnung
**DGL aufstellen** ($F_R = -b\dot x$, $F_S = -kx$)
$$
\begin{aligned}
ma &= -bv - kx \\
m\ddot x &= -b\dot x - kx \\
0 &= m\ddot x + b\dot x + kx \\
0 &= \ddot x + \tfrac{b}{m}\,\dot x + \tfrac{k}{m}\, x \\
0 &= \ddot x + 2\gamma\,\dot x + \omega_0^2\, x && 2\gamma = \tfrac{b}{m},\ \ \omega_0^2 = \tfrac{k}{m}
\end{aligned}
$$

**Ansatz** $x(t) = c\, e^{\lambda t}$
$$
\begin{aligned}
0 &= c\lambda^2 e^{\lambda t} + 2\gamma c\lambda\, e^{\lambda t} + \omega_0^2\, c\, e^{\lambda t} \\
0 &= c\, e^{\lambda t}\left(\lambda^2 + 2\gamma\lambda + \omega_0^2\right) && c\, e^{\lambda t} \neq 0 \\
0 &= \lambda^2 + 2\gamma\lambda + \omega_0^2 \\
\lambda &= \frac{-2\gamma \pm \sqrt{4\gamma^2 - 4\omega_0^2}}{2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}
\end{aligned}
$$
Das Vorzeichen unter der Wurzel entscheidet den Fall.

---

**1. Fall: unterkritisch** ($\gamma < \omega_0$, unter der Wurzel negativ)
$$
\begin{aligned}
\omega_d^2 &= \omega_0^2 - \gamma^2 \\
\lambda &= -\gamma \pm \sqrt{-\omega_d^2} = -\gamma \pm i\omega_d \\
x(t) &= c_1 e^{(-\gamma + i\omega_d)t} + c_2 e^{(-\gamma - i\omega_d)t} \\
&= e^{-\gamma t}\left(c_1 e^{i\omega_d t} + c_2 e^{-i\omega_d t}\right) \\
x(t) &= e^{-\gamma t}\left(A\cos\omega_d t + B\sin\omega_d t\right) && \text{Euler, wie ungedämpft} \\
\dot x(t) &= e^{-\gamma t}\Big(-\gamma\left(A\cos\omega_d t + B\sin\omega_d t\right) + \omega_d\left(-A\sin\omega_d t + B\cos\omega_d t\right)\Big) && \text{Produktregel}
\end{aligned}
$$
Anfangsbedingungen:
$$
\begin{aligned}
x(0) &= A = x_0 \\
\dot x(0) &= -\gamma A + B\omega_d = -\gamma x_0 + B\omega_d = v_0 \quad\Rightarrow\quad B = \frac{v_0 + \gamma x_0}{\omega_d} \\[6pt]
x(t) &= e^{-\gamma t}\left(x_0\cos\omega_d t + \frac{v_0 + \gamma x_0}{\omega_d}\sin\omega_d t\right)
\end{aligned}
$$

---

**2. Fall: kritisch** ($\gamma = \omega_0$, Wurzel $= 0$)
$$
\begin{aligned}
\lambda &= -\gamma && \text{doppelt, liefert nur } e^{-\gamma t} \\
x(t) &= e^{-\gamma t}\left(A + Bt\right) && \text{zweite Lösung: } t\,e^{-\gamma t}
\end{aligned}
$$
Probe, dass $t\,e^{-\gamma t}$ wirklich löst:
$$
\begin{aligned}
x &= t\,e^{-\gamma t}, \quad \dot x = (1 - \gamma t)\, e^{-\gamma t}, \quad \ddot x = (-2\gamma + \gamma^2 t)\, e^{-\gamma t} \\
\ddot x + 2\gamma\dot x + \gamma^2 x &= e^{-\gamma t}\left(-2\gamma + \gamma^2 t + 2\gamma - 2\gamma^2 t + \gamma^2 t\right) = 0
\end{aligned}
$$
✓

Anfangsbedingungen:
$$
\begin{aligned}
\dot x(t) &= e^{-\gamma t}\left(B - \gamma(A + Bt)\right) \\
x(0) &= A = x_0 \\
\dot x(0) &= B - \gamma x_0 = v_0 \quad\Rightarrow\quad B = v_0 + \gamma x_0 \\[6pt]
x(t) &= e^{-\gamma t}\left(x_0 + (v_0 + \gamma x_0)\,t\right)
\end{aligned}
$$

---

**3. Fall: überkritisch** ($\gamma > \omega_0$, unter der Wurzel positiv)
$$
\begin{aligned}
\alpha &= \sqrt{\gamma^2 - \omega_0^2} && \alpha < \gamma \\
\lambda &= -\gamma \pm \alpha && \text{beide negativ} \\
x(t) &= A\, e^{(-\gamma + \alpha)t} + B\, e^{(-\gamma - \alpha)t} = e^{-\gamma t}\left(A\, e^{\alpha t} + B\, e^{-\alpha t}\right) \\
\dot x(t) &= (\alpha - \gamma)\, A\, e^{(-\gamma + \alpha)t} - (\alpha + \gamma)\, B\, e^{(-\gamma - \alpha)t}
\end{aligned}
$$
Anfangsbedingungen:
$$
\begin{aligned}
x(0) &= A + B = x_0 \quad\Rightarrow\quad B = x_0 - A \\
\dot x(0) &= (\alpha - \gamma)A - (\alpha + \gamma)B = v_0 \\
&= (\alpha - \gamma)A - (\alpha + \gamma)(x_0 - A) = 2\alpha A - (\alpha + \gamma)\, x_0 = v_0 \\
A &= \frac{v_0 + (\alpha + \gamma)\,x_0}{2\alpha}, \qquad B = x_0 - A = \frac{(\alpha - \gamma)\,x_0 - v_0}{2\alpha}
\end{aligned}
$$

## Was man daran abliest
- **Abklingzeit:** Nach $t = 1/\gamma$ ist die Amplitude auf $1/e$ gefallen.
- **Langsamer:** $\omega_d < \omega_0$, gedämpft schwingt es etwas langsamer.
- **Mehr Dämpfung ≠ schneller in Ruhe:** Im überkritischen Fall bestimmt der langsame Term $e^{-(\gamma - \alpha)t}$ alles. Am schnellsten ist der kritische Fall (Bild).
- **Logarithmisches Dekrement:** Zwei Maxima gleicher Richtung liegen $T = 2\pi/\omega_d$ auseinander:
$$\Lambda = \ln\frac{x_n}{x_{n+1}} = \ln\frac{e^{-\gamma t}}{e^{-\gamma(t + T)}} = \gamma T$$

## Typische Fehler
- $\gamma = b/m$ statt $b/(2m)$. Das verdoppelt die Dämpfung.
- Kritischer Fall ohne $t\,e^{-\gamma t}$: nur eine Konstante, zwei Anfangsbedingungen passen nicht.
- Periode mit $\omega_0$ statt $\omega_d$ ausrechnen.
