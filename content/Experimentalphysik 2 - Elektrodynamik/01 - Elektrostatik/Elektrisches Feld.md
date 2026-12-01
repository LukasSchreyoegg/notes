---
fach: Experimentalphysik
semester: 2
kapitel: "01 - Elektrostatik"
aliases: [elektrische Feldstärke, electric field]
tags: [experimentalphysik, elektrodynamik, elektrostatik]
---
# Elektrisches Feld (electric field)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/electrostatics/field-lines/)

Das elektrische Feld beschreibt, welche Kraft eine kleine positive Probeladung an einem Ort erfahren würde. So wird die Wirkung vieler Ladungen als Feld statt als einzelne Kraftbilanz dargestellt.

## Definition

$$
\vec E=\frac{\vec F}{q},\qquad \vec F=q\vec E.
$$

Einheit: $\mathrm{N/C}=\mathrm{V/m}$. Für eine Punktladung $Q$:

$$
\vec E(\vec r)=\frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}\,\hat{\vec r}.
$$

Bei $Q>0$ zeigt das Feld nach außen, bei $Q<0$ nach innen.

## Superposition
Für mehrere Ladungen addieren sich die Feldvektoren:

$$
\vec E_{\mathrm{ges}}=\sum_i\vec E_i.
$$

Die Kraft auf eine Ladung $q$ folgt danach mit $\vec F=q\vec E$; bei negativer Ladung wirkt sie entgegen dem Feld.

## Beispiel
Eine positive Punktladung $Q=2{,}0\,\mu\mathrm C$ erzeugt im Abstand $r=0{,}30\,\mathrm m$:

$$
E=\frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}\approx2{,}0\cdot10^5\,\mathrm{N/C}.
$$

Eine Elektronenladung dort erfährt die Kraft in Gegenrichtung zum Feld.

## Zusammenhang
Das Feld wird durch Ladungsverteilungen erzeugt; für symmetrische Verteilungen hilft das [[Gaußsches Gesetz]]. Aus dem Potential erhält man $\vec E=-\nabla\varphi$: [[Elektrostatisches Potential]].

## Typische Fehler
- Die Richtung für positive Probeladung angeben und dann negative Ladung vergessen.
- Feldstärke und Kraft gleichsetzen; nur bei $q=1\,\mathrm C$ sind Zahlenwerte gleich.
