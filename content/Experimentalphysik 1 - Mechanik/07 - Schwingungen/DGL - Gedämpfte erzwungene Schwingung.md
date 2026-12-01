---
fach: Experimentalphysik
semester: 1
aliases: [erzwungene Schwingung, gedämpft getrieben, Resonanzkurve, Resonanz, damped driven oscillation]
tags: [experimentalphysik, schwingungen, dgl]
---
# DGL: Gedämpfte erzwungene Schwingung


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/oscillator/)

Antrieb plus Reibung. Nach dem Einschwingen schwingt das System mit der Erregerfrequenz $\omega$. Amplitude und Phase hängen von $\omega$ ab: die Resonanzkurve.

## Die DGL
$$\ddot x + 2\gamma\,\dot x + \omega_0^2\, x = f_0\cos\omega t, \qquad \omega_0^2 = \frac{k}{m}, \quad 2\gamma = \frac{b}{m}, \quad f_0 = \frac{F_0}{m}$$

## Ergebnis
$$x(t) = \underbrace{x_h(t)}_{\text{klingt mit } e^{-\gamma t} \text{ ab}} + \underbrace{a\cos\omega t + b\sin\omega t}_{x_p:\ \text{eingeschwungen}}$$
$$a = \frac{f_0\,(\omega_0^2 - \omega^2)}{N}, \qquad b = \frac{f_0\, 2\gamma\omega}{N}, \qquad N = (\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2$$
$$x_p = A(\omega)\cos(\omega t + \delta), \qquad A(\omega) = \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2}}, \qquad \tan\delta = -\frac{2\gamma\omega}{\omega_0^2 - \omega^2}$$

Amplitudenmaximum bei $\omega_R = \sqrt{\omega_0^2 - 2\gamma^2}$. Für $t \gg 1/\gamma$ bleibt nur $x_p$, in Aufgaben ist meist nur er gefragt.

![[DGL_gedaempft_erzwungen.svg]]

## Durchrechnung
**DGL aufstellen**
$$
\begin{aligned}
m\ddot x &= -b\dot x - kx + F_0\cos\omega t \\
\ddot x + 2\gamma\,\dot x + \omega_0^2\, x &= f_0\cos\omega t \\
x(t) &= x_h(t) + x_p(t)
\end{aligned}
$$

**Homogene Lösung** (wie [[DGL - Gedämpfte freie Schwingung|gedämpft frei]], hier unterkritisch):
$$
\begin{aligned}
x_h &= c\, e^{\lambda t} \\
0 &= \lambda^2 + 2\gamma\lambda + \omega_0^2 \\
\lambda &= -\gamma \pm i\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \gamma^2} \\
x_h(t) &= e^{-\gamma t}\left(A\cos\omega_d t + B\sin\omega_d t\right)
\end{aligned}
$$

**Partikuläre Lösung**, Ansatz mit der Erregerfrequenz (wegen $\dot x$ braucht man $\cos$ *und* $\sin$):
$$
\begin{aligned}
x_p &= a\cos\omega t + b\sin\omega t \\
\dot x_p &= -a\omega\sin\omega t + b\omega\cos\omega t \\
\ddot x_p &= -a\omega^2\cos\omega t - b\omega^2\sin\omega t
\end{aligned}
$$
Einsetzen:
$$\left(-a\omega^2\cos\omega t - b\omega^2\sin\omega t\right) + 2\gamma\left(-a\omega\sin\omega t + b\omega\cos\omega t\right) + \omega_0^2\left(a\cos\omega t + b\sin\omega t\right) = f_0\cos\omega t$$
Nach $\cos$ und $\sin$ sortieren, Koeffizienten vergleichen:
$$
\begin{aligned}
\cos: \quad -a\omega^2 + 2\gamma b\omega + \omega_0^2 a &= f_0 &&\Rightarrow\quad (\omega_0^2 - \omega^2)\,a + 2\gamma\omega\, b = f_0 \\
\sin: \quad -b\omega^2 - 2\gamma a\omega + \omega_0^2 b &= 0 &&\Rightarrow\quad (\omega_0^2 - \omega^2)\,b - 2\gamma\omega\, a = 0
\end{aligned}
$$
Lösen (für $\omega \neq \omega_0$):
$$
\begin{aligned}
b &= \frac{2\gamma\omega}{\omega_0^2 - \omega^2}\, a && \text{aus } \sin \\
a\left(\omega_0^2 - \omega^2 + \frac{(2\gamma\omega)^2}{\omega_0^2 - \omega^2}\right) &= f_0 && \text{in } \cos \text{ einsetzen} \\
a &= \frac{f_0\,(\omega_0^2 - \omega^2)}{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2} \\
b &= \frac{f_0\, 2\gamma\omega}{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2}
\end{aligned}
$$
(Bei $\omega = \omega_0$ direkt: $a = 0$, $b = \frac{f_0}{2\gamma\omega_0}$.)

**Amplitude und Phase**
$$
\begin{aligned}
A\cos(\omega t + \delta) &= A\cos\delta\,\cos\omega t - A\sin\delta\,\sin\omega t \quad\Rightarrow\quad a = A\cos\delta, \ \ b = -A\sin\delta \\
A^2 &= a^2 + b^2 = \frac{f_0^2\left[(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2\right]}{\left[(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2\right]^2} = \frac{f_0^2}{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2} \\
A(\omega) &= \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2}} \\
\tan\delta &= -\frac{b}{a} = -\frac{2\gamma\omega}{\omega_0^2 - \omega^2}
\end{aligned}
$$
$b > 0$ immer → $\sin\delta < 0$ → $\delta$ zwischen $-\pi$ und $0$: Die Masse hinkt der Kraft hinterher.

**Resonanzfrequenz** ($A$ maximal ⇔ Nenner minimal), mit $u = \omega^2$:
$$
\begin{aligned}
N(u) &= (\omega_0^2 - u)^2 + 4\gamma^2 u \\
\frac{dN}{du} &= -2(\omega_0^2 - u) + 4\gamma^2 = 0 \\
u &= \omega_0^2 - 2\gamma^2 \quad\Rightarrow\quad \omega_R = \sqrt{\omega_0^2 - 2\gamma^2}
\end{aligned}
$$

**Anfangsbedingungen** (falls verlangt), auf $x = x_h + x_p$:
$$
\begin{aligned}
x(0) &= A + a = x_0 \quad\Rightarrow\quad A = x_0 - a \\
\dot x(0) &= -\gamma A + \omega_d B + \omega b = v_0 \quad\Rightarrow\quad B = \frac{v_0 - \omega b + \gamma\,(x_0 - a)}{\omega_d}
\end{aligned}
$$

Komplex gerechnet (Ansatz $\hat A e^{i\omega t}$, wie in der Vorlesung) kommt dasselbe heraus: $\hat A = \dfrac{f_0}{\omega_0^2 - \omega^2 + 2i\gamma\omega}$, $A = \lvert\hat A\rvert$, $\delta = \arg\hat A$.

## Was man daran abliest

| Bereich | dominiert | $A$ | $\delta$ |
|---|---|---|---|
| $\omega \ll \omega_0$ | Feder | $\approx f_0/\omega_0^2 = F_0/k$ | $\approx 0$ |
| $\omega = \omega_0$ | Reibung | $f_0/(2\gamma\omega_0) = F_0/(b\,\omega_0)$ | $-\pi/2$ |
| $\omega \gg \omega_0$ | Trägheit | $\approx f_0/\omega^2 \to 0$ | $\approx -\pi$ |

- In Resonanz heben sich Feder und Trägheit genau auf. Nur die Reibung begrenzt die Amplitude.
- Güte $Q = \dfrac{\omega_0}{2\gamma}$: je größer, desto höher und schmaler die Resonanzkurve.

## Typische Fehler
- $\omega_R = \sqrt{\omega_0^2 - 2\gamma^2}$ (Amplitudenmaximum) mit $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$ (freie gedämpfte Schwingung) verwechseln.
- In $x_h$ mit $\omega_0$ statt $\omega_d$ schwingen lassen.
- $\delta$ blind mit $\arctan$: liefert nur Werte zwischen $-\pi/2$ und $\pi/2$. Für $\omega > \omega_0$ liegt $\delta$ zwischen $-\pi$ und $-\pi/2$.
