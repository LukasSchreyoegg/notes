---
fach: Experimentalphysik
semester: 1
aliases: [harmonische Schwingung, Federpendel, Fadenpendel, harmonic oscillator]
tags: [experimentalphysik, mechanik, schwingungen]
---
# Harmonischer Oszillator (harmonic oscillator)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/oscillator/)

Ein Körper, den eine Kraft proportional zur Auslenkung zurückzieht, schwingt sinusförmig. Fast jede kleine Schwingung in der Physik ist so ein Oszillator.

![[Harmonischer_Oszillator.svg]]

## Was man sieht
- **Kreis und Feder** (Hörsaalversuch): Eine Kugel läuft gleichförmig auf einer Kreisscheibe, daneben schwingt eine Masse an einer Feder. Die Schatten an der Wand laufen exakt gleich (linkes Bild).
- **Zwei Fadenpendel, Längen 1 : 4:** Das kurze schwingt zweimal, während das lange einmal schwingt. Die Masse spielt keine Rolle.
- **Doppelte Auslenkung, gleiche Periode:** Die Schwingungsdauer hängt nicht von der Amplitude ab.

## Modell
**Bewegungsgleichung** (Feder: Hooke + Newton):
$$m\ddot x = -kx \quad\Longleftrightarrow\quad \ddot x = -\omega_0^2\, x, \qquad \omega_0 = \sqrt{\frac{k}{m}}$$

- $-kx$: Die Kraft zeigt immer zur Ruhelage, umso stärker, je weiter weg.
- $\ddot x = -\omega_0^2 x$: Beschleunigung proportional zur Auslenkung und entgegengesetzt. Genau das heißt *harmonisch*.

**Lösung:**
$$x(t) = A\cos(\omega_0 t + \varphi), \qquad T = \frac{2\pi}{\omega_0}, \qquad f = \frac{\omega_0}{2\pi}$$
$A$ und $\varphi$ folgen aus den Anfangsbedingungen $x(0)$ und $\dot x(0)$.

**Die Herleitung in drei Schritten:**
1. **Kräfte aufstellen:** $F = -kx$ und $F = m\ddot x$.
2. **Ansatz:** Gesucht ist eine Funktion, deren zweite Ableitung sie selbst mal einer negativen Zahl ist → $\cos$ und $\sin$.
3. **Einsetzen:** $\ddot x = -\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$. Vergleich mit $\ddot x = -\frac{k}{m}x$ gibt $\omega^2 = \frac{k}{m}$.

Alle Fälle komplett durchgerechnet: [[DGL - Ungedämpfte freie Schwingung|ungedämpft frei]], [[DGL - Gedämpfte freie Schwingung|gedämpft frei]], [[DGL - Ungedämpfte erzwungene Schwingung|ungedämpft erzwungen]], [[DGL - Gedämpfte erzwungene Schwingung|gedämpft erzwungen]].

## Erklärung
**Was $\omega_0$ bedeutet.**
$\omega_0^2 = \frac{k}{m}$ = rücktreibende Kraft pro Masse und pro Meter Auslenkung. Starke Feder → schnell, schwere Masse → langsam.

**Warum die Periode nicht von $A$ abhängt.**
Doppelte Auslenkung → doppelte Kraft → doppelte Beschleunigung. Der doppelte Weg wird in derselben Zeit geschafft.

**Warum das Pendel die Masse nicht kennt.**
$m$ steckt in der Rückstellkraft $mg\sin\theta$ (schwere Masse) und in der Trägheit (träge Masse). Sie kürzt sich: $\omega_0 = \sqrt{g/l}$.
Gilt nur für kleine Winkel ($\sin\theta \approx \theta$), bis $15°$ unter $1\,\%$ Fehler.

**Die Energie pendelt.**
$E = \tfrac12 m\dot x^2 + \tfrac12 kx^2 = \tfrac12 kA^2$ bleibt konstant (rechtes Bild). Am Umkehrpunkt ist alles potentielle, in der Ruhelage alles kinetische Energie.
Mit Reibung nimmt $E$ ab → [[DGL - Gedämpfte freie Schwingung|gedämpfte Schwingung]].

**Gleiche Gleichung, andere Systeme**

| System                      | rücktreibend         | träge               | $\omega_0$    |
| --------------------------- | -------------------- | ------------------- | ------------- |
| Federpendel                 | Federkonstante $k$   | Masse $m$           | $\sqrt{k/m}$  |
| Fadenpendel (kleine Winkel) | $mg/l$               | Masse $m$           | $\sqrt{g/l}$  |
| Drehschwingung              | Winkelrichtgröße $D$ | Trägheitsmoment $J$ | $\sqrt{D/J}$  |
| LC-Schwingkreis             | $1/C$                | Induktivität $L$    | $1/\sqrt{LC}$ |

## Intuition
**Warum schwingt fast alles harmonisch?**
Nahe an seinem Minimum sieht jedes Potential aus wie eine Parabel ([[Taylorentwicklung]]):
$$V(x) \approx V(x_0) + \tfrac12 V''(x_0)\,(x - x_0)^2$$
Der lineare Term fehlt, weil im Minimum $V'(x_0) = 0$ ist. Übrig bleibt eine Feder mit $k = V''(x_0)$.

Atome im Kristall, Moleküle, eine schwingende Brücke: Kleine Auslenkungen um ein Gleichgewicht sind immer ein harmonischer Oszillator. In Theo 1 wird daraus [[Kleine Schwingungen]].

## Beispiel
**Aufgabe:** Eine Masse $m = 100\,\text{g}$ liegt auf einem reibungsfreien Tisch an einer Feder mit $k = 40\,\text{N/m}$. Bei $t = 0$ ist sie $5\,\text{cm}$ ausgelenkt und bewegt sich mit $1\,\text{m/s}$ weiter nach außen. Bestimme $x(t)$, die Amplitude und die maximale Geschwindigkeit.

**1. Kräfte:** In Bewegungsrichtung wirkt nur die Federkraft $F = -kx$.

**2. Newton** $F = ma$:
$$m\ddot x = -kx \quad\Rightarrow\quad \ddot x + \frac{k}{m}\, x = 0$$

**3. Lösung raten (Ansatz):** $x(t) = A\cos(\omega t + \varphi)$
- $\dot x = -A\omega\sin(\omega t + \varphi)$
- $\ddot x = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x$

**4. Einsetzen:** $-\omega^2 x + \frac{k}{m}\, x = 0$ für alle $t$, also $\omega^2 = \frac{k}{m}$:
$$\omega = \sqrt{\frac{40\,\text{N/m}}{0{,}1\,\text{kg}}} = 20\,\text{s}^{-1}, \qquad T = \frac{2\pi}{\omega} \approx 0{,}31\,\text{s}$$

**5. Anfangsbedingungen:**
$$x(0) = A\cos\varphi = 0{,}05\,\text{m}, \qquad \dot x(0) = -A\omega\sin\varphi = 1\,\text{m/s} \;\Rightarrow\; A\sin\varphi = -0{,}05\,\text{m}$$
- Quadrieren und addieren: $A^2 = 0{,}05^2 + 0{,}05^2$ → $A = 0{,}05\sqrt{2}\,\text{m} \approx 7{,}1\,\text{cm}$
- Dividieren: $\tan\varphi = -1$, und weil $\cos\varphi > 0$: $\varphi = -\frac{\pi}{4}$

**6. Ergebnis:**
$$x(t) = 7{,}1\,\text{cm} \cdot \cos\!\left(20\,\text{s}^{-1}\, t - \frac{\pi}{4}\right), \qquad v_\text{max} = A\omega \approx 1{,}4\,\text{m/s}$$

**7. Probe über die Energie:**
$$\tfrac12 k x_0^2 + \tfrac12 m v_0^2 = 0{,}05\,\text{J} + 0{,}05\,\text{J} = 0{,}1\,\text{J} = \tfrac12 k A^2$$
✓

## Typische Fehler
- $\omega$ (rad/s) und $f$ (Hz) verwechseln: Faktor $2\pi$.
- $\omega_0 = \sqrt{g/l}$ bei großen Winkeln benutzen. Bei $90°$ ist die Periode schon $18\,\%$ länger.
- Vertikales Federpendel: Die Schwerkraft verschiebt nur die Ruhelage um $mg/k$. $\omega_0 = \sqrt{k/m}$ bleibt.
