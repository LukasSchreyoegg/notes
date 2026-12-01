---
fach: Theoretische Physik
semester: 2
aliases: [symmetry and conservation laws, Noether-Zusammenhang]
tags: [theoretische-physik, mechanik, zusammenhang]
---
# Welche Symmetrie führt zu welcher Erhaltungsgröße?

Wenn sich die Wirkung unter einer stetigen Transformation nicht ändert, folgt daraus eine Erhaltungsgröße. Diese Verbindung erklärt viele Erhaltungssätze aus einer gemeinsamen Idee.

## Symmetrie-Tabelle
| Symmetrie der Beschreibung | Erhaltungsgröße | Bild im Kopf |
|---|---|---|
| Zeitverschiebung | Energie | Derselbe Ablauf hängt nicht davon ab, wann er startet. |
| Raumverschiebung | Impuls | Kein Ort ist ausgezeichnet. |
| räumliche Drehung | Drehimpuls | Keine Richtung ist ausgezeichnet. |
| Verschiebung einer zyklischen Koordinate | zugehöriger kanonischer Impuls | Die Bewegung hängt nicht von dieser Koordinate ab. |

Das ist der Inhalt des [[Noether-Theorem|Noether-Theorems]]. Für eine zyklische Koordinate wird es unmittelbar zur [[Zyklische Koordinaten|Impulserhaltung]].

## Beispiel: Zentralpotential
Ist $U=U(r)$, ändert eine Drehung die physikalische Situation nicht. Der Drehimpuls bleibt erhalten. In Polarkoordinaten taucht das als fehlende explizite Abhängigkeit von $\varphi$ in $L$ auf; deshalb ist $p_\varphi=mr^2\dot\varphi$ konstant.

## Typische Anwendung
1. Suche nach einer kontinuierlichen Verschiebung oder Drehung, die die Wirkung erhält.
2. Bestimme, welche Koordinate dadurch zyklisch wird.
3. Berechne den zugehörigen kanonischen Impuls.
4. Nutze die Erhaltungsgröße, um die Bewegungsgleichungen zu vereinfachen.

Bei expliziter Zeitabhängigkeit ist Energieerhaltung nicht automatisch gegeben. Entscheidend ist die Symmetrie der gesamten Dynamik, nicht nur ein einzelner Term des Potentials.
