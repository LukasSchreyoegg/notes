---
fach: Theoretische Physik
semester: 2
kapitel: "06 - Kleine Schwingungen"
aliases: [small oscillations, lineare Schwingungen um Gleichgewicht]
tags: [theoretische-physik, mechanik, schwingungen]
---
# Kleine Schwingungen (small oscillations)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/coupled-pendulums/)

Viele Systeme sind nicht exakt harmonisch. Nahe einem stabilen Gleichgewicht lassen sie sich aber linearisieren und verhalten sich näherungsweise wie gekoppelte harmonische Oszillatoren.

## Näherung um das Gleichgewicht
Sei $\boldsymbol q_0$ ein Gleichgewicht und $\boldsymbol\eta=\boldsymbol q-\boldsymbol q_0$ eine kleine Auslenkung. Für ein konservatives System entwickelt man die Energie bis zur zweiten Ordnung:
$$
T\approx\frac12\dot{\boldsymbol\eta}^{T}M\dot{\boldsymbol\eta},\qquad
U\approx U(\boldsymbol q_0)+\frac12\boldsymbol\eta^{T}K\boldsymbol\eta.
$$
$M$ ist die Massenmatrix, $K$ die Hesse-Matrix des Potentials am Gleichgewicht. Die linearen Bewegungsgleichungen sind
$$
M\ddot{\boldsymbol\eta}+K\boldsymbol\eta=0.
$$

## Warum harmonisch?
Ein Minimum hat verschwindende erste Ableitungen. Der quadratische Term ist die erste nichtverschwindende Änderung des Potentials; seine Kraft ist linear in der Auslenkung. Terme dritter und höherer Ordnung werden bei kleinen Schwingungen zunächst vernachlässigt.

**Ein Freiheitsgrad:** Ist $U''(x_0)>0$, dann gilt $\ddot\eta+\omega^2\eta=0$ mit $\omega^2=U''(x_0)/m$.

Für mehrere Koordinaten sucht man gekoppelte Eigenbewegungen, die [[Normalmoden]] heißen. Die Näherung versagt bei großen Auslenkungen oder wenn das Gleichgewicht nicht stabil ist.

**Typischer Fehler:** Am Gleichgewicht nur $U'(q_0)=0$ prüfen. Für stabile kleine Schwingungen braucht man zusätzlich eine positive quadratische Form.
