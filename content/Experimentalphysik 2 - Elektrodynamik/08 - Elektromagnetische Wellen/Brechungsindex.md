---
fach: Experimentalphysik
semester: 2
kapitel: "08 - Elektromagnetische Wellen"
aliases: [Brechzahl, refractive index]
tags: [experimentalphysik, elektrodynamik, wellen]
---
# Brechungsindex (refractive index)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/optics-visualizations/fresnel-brewster/)

Der Brechungsindex sagt, wie stark sich die Phasengeschwindigkeit einer elektromagnetischen Welle im Material gegenüber dem Vakuum verringert.

## Definition

$$
n=\frac{c}{v_{\mathrm{ph}}}.
$$

Für ein nichtmagnetisches, transparentes Medium ist näherungsweise $n\approx\sqrt{\varepsilon_r}$. Der Brechungsindex kann von der Frequenz abhängen (Dispersion).

## Übergang zwischen Medien
Die Frequenz bleibt an einer ruhenden Grenzfläche gleich; Geschwindigkeit und Wellenlänge ändern sich:

$$
\lambda=\frac{v_{\mathrm{ph}}}{f}=\frac{c}{nf}.
$$

Snellsches Gesetz:

$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$

Beim Übergang ins optisch dichtere Medium ($n$ größer) wird der Strahl zum Lot hin gebrochen. Bei $n_1>n_2$ tritt ab $\theta_c=\arcsin(n_2/n_1)$ Totalreflexion auf.

## Beispiel
In Glas mit $n=1{,}5$ bewegt sich Licht mit $v=c/n=2{,}0\cdot10^8\,\mathrm{m/s}$. Ein Lichtstrahl mit $\lambda_0=600\,\mathrm{nm}$ im Vakuum hat im Glas $\lambda=400\,\mathrm{nm}$; die Frequenz bleibt gleich.

## Verbindung
Der Brechungsindex bestimmt die Phasengeschwindigkeit und kann Dispersion erzeugen: [[Phasen- und Gruppengeschwindigkeit]]. Die Felder im Medium folgen den Maxwell-Gleichungen: [[Maxwell-Gleichungen]].

## Typische Fehler
- Frequenz beim Eintritt ins Medium ändern; sie wird durch die Quelle festgelegt.
- $n$ mit einer Geschwindigkeit verwechseln; es ist einheitenlos.
