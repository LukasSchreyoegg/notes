---
fach: Experimentalphysik
semester: 1
aliases: [ungedämpfte Schwingung, freie Schwingung, undamped free oscillation]
tags: [experimentalphysik, schwingungen, dgl]
---
# DGL: Ungedämpfte freie Schwingung


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/oscillator/)

Keine Reibung, kein Antrieb, nur die Rückstellkraft. Die Masse schwingt für immer mit derselben Amplitude.

## Die DGL
$$\ddot x + \omega_0^2\, x = 0, \qquad \omega_0 = \sqrt{\frac{k}{m}}$$

- $\ddot x$: Beschleunigung
- $\omega_0^2\, x$: Rückstellkraft pro Masse
- $= 0$: keine äußere Kraft → *frei* (homogene DGL)

## Ergebnis
Mit $x(0) = x_0$ und $\dot x(0) = v_0$:
$$x(t) = x_0 \cos\omega_0 t + \frac{v_0}{\omega_0}\sin\omega_0 t = A\cos(\omega_0 t + \varphi)$$
$$A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega_0}\right)^2}, \qquad v_\text{max} = A\omega_0, \qquad a_\text{max} = A\omega_0^2, \qquad E = \tfrac12 kA^2$$

![[DGL_ungedaempft_frei.svg]]

## Durchrechnung
**DGL aufstellen**
$$
\begin{aligned}
ma &= -kx \\
m\ddot x &= -kx \\
0 &= m\ddot x + kx \\
0 &= \ddot x + \tfrac{k}{m}\, x \\
0 &= \ddot x + \omega_0^2\, x && \omega_0^2 = \tfrac{k}{m}
\end{aligned}
$$

**Ansatz** $x(t) = c\, e^{\lambda t}$
$$
\begin{aligned}
0 &= c\lambda^2 e^{\lambda t} + \omega_0^2\, c\, e^{\lambda t} \\
0 &= c\, e^{\lambda t}\left(\lambda^2 + \omega_0^2\right) && c\, e^{\lambda t} \neq 0 \\
0 &= \lambda^2 + \omega_0^2 \\
\lambda &= \pm i\omega_0
\end{aligned}
$$

**Allgemeine Lösung**
$$
\begin{aligned}
x(t) &= c_1 e^{i\omega_0 t} + c_2 e^{-i\omega_0 t} \\
&= c_1(\cos\omega_0 t + i\sin\omega_0 t) + c_2(\cos\omega_0 t - i\sin\omega_0 t) && \text{Euler} \\
&= \underbrace{(c_1 + c_2)}_{A}\cos\omega_0 t + \underbrace{i(c_1 - c_2)}_{B}\sin\omega_0 t \\
x(t) &= A\cos\omega_0 t + B\sin\omega_0 t \\
\dot x(t) &= -A\omega_0\sin\omega_0 t + B\omega_0\cos\omega_0 t
\end{aligned}
$$

**Anfangsbedingungen**
$$
\begin{aligned}
x(0) &= A = x_0 \\
\dot x(0) &= B\omega_0 = v_0 \quad\Rightarrow\quad B = \frac{v_0}{\omega_0} \\[6pt]
x(t) &= x_0\cos\omega_0 t + \frac{v_0}{\omega_0}\sin\omega_0 t
\end{aligned}
$$

**Amplitude und Phase** (falls gefragt)
$$
\begin{aligned}
A\cos(\omega_0 t + \varphi) &= A\cos\varphi\,\cos\omega_0 t - A\sin\varphi\,\sin\omega_0 t \\
A\cos\varphi &= x_0, \qquad -A\sin\varphi = \frac{v_0}{\omega_0} && \text{Koeffizientenvergleich} \\
A^2 &= x_0^2 + \frac{v_0^2}{\omega_0^2} && \text{quadrieren, addieren} \\
\tan\varphi &= -\frac{v_0}{\omega_0 x_0} && \text{dividieren}
\end{aligned}
$$

**Probe**
$$\ddot x = -\omega_0^2\left(x_0\cos\omega_0 t + \tfrac{v_0}{\omega_0}\sin\omega_0 t\right) = -\omega_0^2\, x$$
✓

## Was man daran abliest
- Die Amplitude bleibt konstant: Energie $E = \tfrac12 kx^2 + \tfrac12 mv^2 = \tfrac12 kA^2$ geht nicht verloren.
- **Konstante Kraft** (z. B. Schwerkraft): $m\ddot x = mg - kx$ verschiebt nur die Ruhelage auf $x_0 = mg/k$. Um sie schwingt es mit demselben $\omega_0$.

## Typische Fehler
- $\varphi$ blind mit $\arctan$ ausrechnen. Den Quadranten über das Vorzeichen von $\cos\varphi = x_0/A$ prüfen.
- Nur eine Konstante. Eine DGL 2. Ordnung braucht immer zwei, sonst passen nicht beide Anfangsbedingungen.
