---
fach: Theoretische Physik
semester: 2
kapitel: "04 - Zweikörperproblem"
aliases: [scattering, differential cross section, Streutheorie]
tags: [theoretische-physik, mechanik]
---
# Streuung und Wirkungsquerschnitt (scattering and cross section)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/orbits/scattering/)

Bei einer Streuung fliegt ein Teilchen an einem Streuzentrum vorbei und wird abgelenkt. Der Wirkungsquerschnitt übersetzt die Bahngeometrie in die messbare Häufigkeit gestreuter Teilchen.

## Stoßparameter und Ablenkwinkel
Der Stoßparameter $b$ ist der senkrechte Abstand der einlaufenden Bahn vom Zentrum, wenn noch keine Ablenkung stattfindet. Das Potential bestimmt, wie $b$ auf den Streuwinkel $\theta$ abgebildet wird.

Für ein rotationssymmetrisches Streuproblem entspricht der einlaufende Ring zwischen $b$ und $b+db$ der gestreuten Raumwinkelschale:
$$
d\sigma=2\pi b\,|db|,\qquad d\Omega=2\pi\sin\theta\,|d\theta|,
$$
also
$$
\frac{d\sigma}{d\Omega}=\frac{b}{\sin\theta}\left|\frac{db}{d\theta}\right|.
$$
Wenn mehrere Stoßparameter zum gleichen Winkel führen, werden die Beiträge addiert.

## Bedeutung
Der differentielle Wirkungsquerschnitt hat die Einheit einer Fläche pro Raumwinkel und beschreibt, wie stark in eine bestimmte Richtung gestreut wird. Der totale Wirkungsquerschnitt ist das Integral über alle Streuwinkel.

Die Bahn $b\mapsto\theta$ erhält man aus der Energie- und Drehimpulsbilanz, häufig mithilfe des [[Effektives Potential]]. Für ein anziehendes $1/r$-Potential führt dies zur Rutherford-Streuung.

**Typischer Fehler:** Den Betrag beim Ableiten vergessen oder den Faktor $\sin\theta$ aus dem Raumwinkelelement weglassen.
