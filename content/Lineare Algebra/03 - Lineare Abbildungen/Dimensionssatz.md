---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [Rang-Nullitätssatz, rank–nullity theorem]
tags: [lineare-algebra, dimensionssatz]
---
# Dimensionssatz (rank–nullity theorem)

Der Dimensionssatz sagt: Die Eingabedimension zerfällt in verlorene Richtungen des [[Kern|Kerns]] und tatsächlich erreichbare Richtungen des [[Bild|Bildes]].

## Aussage
Für eine lineare Abbildung $\varphi:V\to W$ mit endlichdimensionalem $V$ gilt
$$
\dim V=\dim\operatorname{Kern}(\varphi)+\dim\operatorname{Bild}(\varphi).
$$

- $\operatorname{Kern}(\varphi)$ enthält die Eingaben, die auf null fallen.
- $\operatorname{Bild}(\varphi)$ enthält die erreichbaren Ausgaben.

**In drei Schritten:** Zerlege eine Basis von $V$ in Kernrichtungen und zusätzliche Richtungen; die zusätzlichen Richtungen liefern eine Basis des Bildes; ihre Anzahlen addieren sich zu $\dim V$.

## Warum stimmt das?
**Der Trick:** Wähle eine Basis des Kerns und ergänze sie um Vektoren, deren Bilder eine Basis des Bildes bilden. Zusammen sind diese Vektoren eine Basis von $V$.

## Voraussetzungen – was ohne sie schiefgeht

| Voraussetzung | Ohne sie |
|---|---|
| $\varphi$ ist linear | Kern und Bild müssen keine Unterräume sein |
| $V$ ist endlichdimensional | Die endliche Dimensionsgleichung ist nicht anwendbar |

## Intuition
Jede unabhängige Eingaberichtung wird entweder ausgelöscht oder trägt eine neue erreichbare Richtung bei.

## Beispiel
Für $\varphi:\mathbb R^3\to\mathbb R^2$, $\varphi(x,y,z)=(x,y)$, ist der Kern die $z$-Achse und das Bild die ganze Ebene. Damit
$$
\dim\operatorname{Kern}(\varphi)+\dim\operatorname{Bild}(\varphi)=1+2=3.
$$
Für quadratische Matrizen verbindet der Satz Rang und Invertierbarkeit ([[Inverse Matrix]]).

## Typische Fehler
- Den Kern im Zielraum oder das Bild im Definitionsraum verorten.
- Den Rang als Dimension des Kerns lesen: $\dim\operatorname{Bild}(\varphi)=\operatorname{rg}(\varphi)$.
