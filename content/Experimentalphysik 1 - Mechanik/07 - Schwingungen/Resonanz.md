---
fach: Experimentalphysik
semester: 1
kapitel: "07 - Schwingungen"
aliases: [Resonanz, resonance]
tags: [experimentalphysik, mechanik, schwingungen]
---
# Resonanz (resonance)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/oscillator/)

Wird ein schwingungsfähiges System periodisch angeregt, wird die Antwort besonders groß, wenn Anregungs- und Eigenfrequenz nahe beieinanderliegen. Dämpfung begrenzt die Amplitude.

## Modell
Für die gedämpfte, erzwungene Schwingung

$$
\ddot x+2\gamma\dot x+\omega_0^2x=f_0\cos(\omega t)
$$

schwingt der eingeschwungene Zustand mit der Anregungsfrequenz $\omega$ und Amplitude

$$
A(\omega)=\frac{f_0}{\sqrt{(\omega_0^2-\omega^2)^2+(2\gamma\omega)^2}}.
$$

Bei kleiner Dämpfung liegt das Amplitudenmaximum nahe $\omega_0$. Bei starker Dämpfung wird der Resonanzpeak flach.

## Beispiel
Sei $m=1\,\mathrm{kg}$, $k=100\,\mathrm{N/m}$, $b=1\,\mathrm{kg/s}$ und $F_0=1\,\mathrm N$. Dann $\omega_0=10\,\mathrm{s^{-1}}$, $2\gamma=b/m=1\,\mathrm{s^{-1}}$, $f_0=F_0/m=1\,\mathrm{m/s^2}$.

Bei $\omega=\omega_0$:

$$
A=\frac{1}{2\gamma\omega_0}=0{,}10\,\mathrm m.
$$

Bei $\omega=8\,\mathrm{s^{-1}}$ ist $A=1/\sqrt{36^2+8^2}=0{,}027\,\mathrm m$. Die Anregung nahe der Eigenfrequenz erzeugt also eine deutlich größere Antwort.

## Was man daran abliest
Die stationäre Antwort folgt der Anregung, nicht der freien Eigenfrequenz. Der Energieeintrag pro Periode ist im Resonanzbereich besonders wirksam; Dämpfung führt Energie ab.

## Verbindung
Die DGL und Phasenlage sind im Detail bei [[DGL - Gedämpfte erzwungene Schwingung]] beschrieben. Die Eigenfrequenz kommt vom [[Harmonischer Oszillator]].

## Typische Fehler
- Resonanz mit unendlicher Amplitude gleichsetzen; reale Dämpfung begrenzt sie.
- Bei gedämpfter Anregung automatisch das Maximum genau bei $\omega_0$ ansetzen.
- Die Eigenfrequenz $\omega_0$ mit der tatsächlichen Schwingungsfrequenz einer erzwungenen Antwort verwechseln.
