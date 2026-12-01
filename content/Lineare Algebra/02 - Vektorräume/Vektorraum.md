---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [Vektorraum, linearer Raum, vector space]
tags: [lineare-algebra, vektorraum]
---
# Vektorraum (vector space)

Ein Vektorraum ist ein Raum, in dem man Vektoren addieren und mit Skalaren strecken kann, ohne die Rechenregeln der linearen Algebra zu verlieren.

## Definition
Sei $K$ ein Körper. Eine Menge $V$ ist ein $K$-Vektorraum, wenn $(V,+)$ eine abelsche Gruppe ist und für alle $a,b\in K$, $v,w\in V$ gilt:
$$
a(v+w)=av+aw,\quad
(a+b)v=av+bv,\quad
a(bv)=(ab)v,\quad
1v=v.
$$

- Die additive Gruppe liefert Nullvektor, Gegenvektor und Assoziativität.
- Die beiden Distributivgesetze verbinden Addition mit Skalarmultiplikation.
- $a(bv)=(ab)v$ und $1v=v$ sichern die üblichen Regeln fürs Strecken.

## Erklärung
**Was kann ein Vektor sein?**
Nicht nur ein Pfeil: Auch Polynome, Matrizen oder Funktionen können Vektoren sein. Entscheidend sind die Rechenregeln.

**Der Körper zählt.**
$\mathbb C$ ist ein Vektorraum über $\mathbb R$, aber seine Dimension hängt vom gewählten Körper ab.

## Intuition
Vektoren lassen sich zu Linearkombinationen zusammensetzen. Ein Unterraum ist ein Teil, der unter diesen Operationen geschlossen bleibt ([[Unterraum]]).

## Beispiel
Die Polynome vom Grad höchstens zwei bilden über $\mathbb R$ einen Vektorraum. Addition und Strecken verändern den Grad nicht über zwei. Eine Basis ist $\{1,x,x^2\}$, also hat der Raum Dimension drei ([[Basis und Dimension]]).

## Typische Fehler
- Nur Addition und Strecken aufzählen, ohne die Axiome zu prüfen.
- Den Körper der Skalare weglassen.
