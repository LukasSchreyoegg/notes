---
fach: Experimentalphysik
semester: 1
kapitel: "06 - Starrer Körper"
aliases: [Rollen ohne Gleiten, rolling motion]
tags: [experimentalphysik, mechanik, rotation]
---
# Rollbewegung (rolling motion)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/rolling/)

Beim Rollen ohne Gleiten kombiniert ein Körper Translation und Rotation. Der Berührpunkt mit dem Boden ist relativ zum Boden momentan in Ruhe.

## Rollbedingung
Für Radius $R$, Schwerpunktgeschwindigkeit $v_{\mathrm S}$ und Winkelgeschwindigkeit $\omega$:

$$
v_{\mathrm S}=R\omega,\qquad a_{\mathrm S}=R\alpha.
$$

Die Reibung ist dabei meist Haftreibung. Sie kann ein Rollen ohne Gleiten ermöglichen, ohne am Berührpunkt Arbeit zu verrichten.

## Energie

$$
E_{\mathrm{kin}}=\tfrac12Mv_{\mathrm S}^2+\tfrac12I_{\mathrm S}\omega^2.
$$

Bei einer rollenden Kugel ist also ein Teil der Bewegungsenergie Rotation.

## Beispiel: Vollkugel auf einer schiefen Ebene
Für eine Vollkugel ist $I_S=\frac25MR^2$. Mit Rollbedingung ergibt die Kräfte- und Drehmomentbilanz

$$
a_{\mathrm S}=\frac{g\sin\theta}{1+I_S/(MR^2)}=\frac57g\sin\theta.
$$

Sie beschleunigt daher langsamer als ein reibungsfrei gleitender Körper ($g\sin\theta$), weil Energie in Rotation geht.

## Verbindung
Die Rotationsenergie hängt vom [[Trägheitsmoment und Steinerscher Satz]] ab. Die Kontaktkraft und ihr Drehmoment werden mit [[Drehmoment]] bilanziert.

## Typische Fehler
- $v=R\omega$ bei rutschendem Kontakt anwenden.
- Rotationsenergie in der Energiebilanz weglassen.
- Haftreibung automatisch als Energieverlust behandeln.
