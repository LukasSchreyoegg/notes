---
fach: Lineare Algebra
semester: 1
kapitel: "Zusammenhänge"
aliases: [Zusammenhang LA, roter Faden Lineare Algebra]
tags: [lineare-algebra, zusammenhang]
---
# Wie hängen die Themen der linearen Algebra zusammen?

Die lineare Algebra untersucht Vektorräume und die Abbildungen zwischen ihnen. Matrizen machen diese Abbildungen rechenbar; Rang, Kern, Determinante und Eigenwerte zeigen verschiedene Eigenschaften derselben linearen Struktur.

## Der rote Faden

```mermaid
flowchart LR
  V["Vektorräume und Basen"] --> M["Matrizen und lineare Systeme"]
  V --> L["Lineare Abbildungen"]
  M --> L
  L --> K["Kern, Bild und Rang"]
  K --> D["Inverse und Determinante"]
  D --> E["Eigenwerte und Normalformen"]
  E --> S["Skalarprodukt und Spektralsatz"]
  S --> P["Hauptachsen und Definitheit"]
```

## 01 · Matrizen und lineare Gleichungssysteme

[[Matrixprodukt]] beschreibt das Hintereinanderausführen linearer Abbildungen. Ein [[Lineares Gleichungssystem]] fragt, welche Eingabe auf eine vorgegebene Ausgabe führt. Das [[Gauß-Verfahren]] bringt die Gleichungen in eine Form, aus der Lösungen und Pivotrichtungen sichtbar werden; der [[Rang]] zählt die unabhängigen Bedingungen und erreichbaren Richtungen.

**Verbindung:** Die Zahl der Lösungen ist keine isolierte Rechenfrage. Sie hängt davon ab, ob Spalten unabhängig sind, ob der Rang voll ist und ob ein Kern übrig bleibt.

## 02 · Vektorräume: Welche Objekte darf man linear kombinieren?

Eine [[Gruppe]] beschreibt abstrakt eine Menge mit einer verträglichen Verknüpfung. [[Permutation]]en ordnen endlich viele Positionen um; ihr [[Signum]] liefert das Vorzeichen, das später in der Determinante auftaucht.

Ein [[Vektorraum]] ergänzt Addition um Skalarmultiplikation. Ein [[Unterraum]] ist ein darin abgeschlossener Teilraum; das [[Erzeugnis]] sammelt alle Linearkombinationen einer Menge. [[Lineare Unabhängigkeit]] erkennt, ob eine Richtung überflüssig ist. Eine [[Basis und Dimension|Basis]] ist ein vollständiges unabhängiges Koordinatensystem; ihre Größe ist die Dimension.

## 03 · Lineare Abbildungen: Was bleibt erhalten und was geht verloren?

Eine [[Lineare Abbildung]] erhält Addition und Skalarmultiplikation. Ihr [[Kern]] enthält die ausgelöschten Richtungen, ihr [[Bild]] die erreichbaren Ausgaben. Der [[Dimensionssatz]] bilanziert beide: Dimension des Kerns plus Dimension des Bildes gleich Dimension des Eingaberaums.

Eine [[Inverse Matrix]] existiert genau dann, wenn keine Richtung verloren geht und jede Ausgabe erreichbar ist. Die [[Darstellungsmatrix]] schreibt eine Abbildung in gewählten Basen als Matrix; der [[Basiswechsel]] ändert diese Koordinatenbeschreibung und lässt die Abbildung selbst gleich.

## 04 · Determinante: Wann wird Volumen zusammengedrückt?

Die [[Determinante]] ist ein vorzeichenbehafteter Volumenfaktor und erkennt, ob eine quadratische Abbildung invertierbar ist. [[Determinante berechnen|Berechnungsverfahren]] nutzen Zeilenumformungen, Entwicklung oder die Leibniz-Formel. Darin verbinden [[Permutation]]en und [[Signum]] die Kombinatorik mit dem Vorzeichen der Volumenänderung.

## 05 · Eigenwerte: Welche Richtungen bleiben unter der Abbildung erhalten?

Ein [[Eigenwert]] misst die Streckung einer Eigenrichtung. Das [[Charakteristisches Polynom|charakteristische Polynom]] findet mögliche Eigenwerte; die [[Diagonalisierbarkeit]] prüft, ob genügend Eigenvektoren eine Basis bilden.

Wenn Eigenvektoren fehlen, kann eine Matrix oft noch [[Trigonalisierung|trigonalisert]] oder in [[Jordansche Normalform|Jordanform]] gebracht werden. Die [[Matrixexponential|Matrixexponentialfunktion]] nutzt Eigenwerte und Normalformen, um lineare zeitliche Entwicklung wie $\dot x=Ax$ zu lösen.

## 06 · Skalarprodukt: Wie kommen Länge und Geometrie in die Algebra?

Ein [[Skalarprodukt]] definiert Längen, Winkel und Orthogonalität. Das [[Gram-Schmidt-Verfahren]] macht aus einer Basis eine orthonormale Basis; eine [[Orthogonale Matrix]] beschreibt einen Basiswechsel, der Längen und Winkel erhält.

Der [[Spektralsatz]] garantiert für reelle symmetrische Matrizen eine orthogonale Eigenbasis. Die [[Hauptachsentransformation]] richtet Koordinaten entlang dieser Eigenrichtungen aus; [[Definitheit]] entscheidet dann über das Vorzeichen einer quadratischen Form in jeder Hauptachse.

## Die Verbindungen, die sich gegenseitig erklären

- **System, Rang und Lösung:** Gauß-Verfahren, Rang, Kern, Bild und Dimensionssatz geben dieselbe Lösungsstruktur eines linearen Systems von verschiedenen Seiten wieder.
- **Inverse, Determinante und Eigenwert null:** Eine quadratische Matrix ist invertierbar genau dann, wenn Rang voll, Kern trivial und Determinante ungleich null ist. $0$ ist genau dann kein Eigenwert. Details: [[Zusammenhang Invertierbarkeit]].
- **Basis und Diagonalisierung:** Eigenvektoren bilden eine Basis, wenn die Matrix diagonalisierbar ist. Basiswechsel zeigt die Matrix in dieser Eigenbasis als Diagonalmatrix. Details: [[Zusammenhang Diagonalisierbarkeit]].
- **Skalarprodukt und Eigenwerte:** Symmetrie plus Skalarprodukt liefert orthogonale Eigenrichtungen; damit werden quadratische Formen und Hauptachsen verständlich.
- **Alle Äquivalenzen auf einen Blick:** [[Zusammenhang Eigenschaften und Äquivalenzen]] bündelt die wichtigsten Aussagen zu Vektorräumen, Abbildungen, Determinanten, Eigenwerten und Skalarprodukten.

## Fachüberblick

[[Lineare Algebra - Überblick]] enthält Kapitelstruktur und Leitfragen.

