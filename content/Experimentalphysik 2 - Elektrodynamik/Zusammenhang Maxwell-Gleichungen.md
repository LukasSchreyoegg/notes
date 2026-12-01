---
fach: Experimentalphysik
semester: 2
aliases: [Zusammenhang der Maxwell-Gleichungen, Maxwell equations overview]
tags: [experimentalphysik, elektrodynamik, zusammenhang]
---
# Was die Maxwell-Gleichungen zusammenhält

Die Maxwell-Gleichungen beschreiben zwei Arten von Feldbeziehungen: Ladungen und Ströme sind Quellen, und zeitliche Änderungen eines Felds erzeugen Wirbel des anderen Felds.

## Vier Aussagen
| Gleichung | Bedeutung |
|---|---|
| $\nabla\cdot\vec E=\rho/\varepsilon_0$ | elektrische Ladung ist Quelle des elektrischen Felds |
| $\nabla\cdot\vec B=0$ | es gibt keine magnetischen Monopole; Feldlinien schließen sich |
| $\nabla\times\vec E=-\partial_t\vec B$ | veränderliches Magnetfeld erzeugt ein Wirbel-E-Feld |
| $\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\partial_t\vec E$ | Ströme und veränderliches E-Feld erzeugen ein Wirbel-B-Feld |

## Warum die Maxwell-Ergänzung nötig ist
Beim Laden eines Kondensators fließt Leitungsstrom im Draht, aber kein freier Ladungsstrom durch den Spalt. Dort ändert sich dennoch das elektrische Feld. Der [[Verschiebungsstrom]] ergänzt die Ampère-Gleichung, sodass das Magnetfeld unabhängig von der gewählten Fläche gleich bleibt.

## Die Kopplung macht Wellen möglich
Im ladungs- und stromfreien Vakuum verbinden sich die beiden Wirbelgleichungen zu Wellengleichungen. Die Felder tragen einander mit $c=1/\sqrt{\mu_0\varepsilon_0}$ weiter: [[EM-Wellen aus den Maxwell-Gleichungen]].

## Die Elektrostatik ist ein Grenzfall
Bei zeitlich konstanten Feldern verschwindet $\partial_t\vec B$; dann ist $\nabla\times\vec E=0$, und ein Potential ist möglich. Ändert sich der magnetische Fluss, gilt das nicht mehr: [[Faradaysches Induktionsgesetz]].

## Typischer Fehler
Die vier Gleichungen als unabhängige Formelsammlung behandeln. Gemeinsam sichern sie Ladungserhaltung und beschreiben, wie Felder Quellen und Änderungen miteinander verknüpfen.
