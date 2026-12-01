---
fach: Theoretische Physik
semester: 2
kapitel: "07 - Hamilton-Mechanik"
aliases: [canonical transformation, kanonischer Variablenwechsel]
tags: [theoretische-physik, mechanik, hamilton]
---
# Kanonische Transformation (canonical transformation)

Eine kanonische Transformation wechselt die Koordinaten im Phasenraum so, dass die Hamilton-Gleichungen ihre Form behalten. Damit kann man Variablen wählen, in denen die Bewegung einfacher wird.

## Erkennungsmerkmale
Ein Variablenwechsel $(q,p)\mapsto(Q,P)$ ist kanonisch, wenn er die kanonische Struktur erhält. Äquivalent gelten die fundamentalen [[Poisson-Klammer|Poisson-Klammern]]
$$
\{Q_i,Q_j\}=0,\qquad \{P_i,P_j\}=0,\qquad \{Q_i,P_j\}=\delta_{ij}.
$$
Eine praktische Konstruktion benutzt eine erzeugende Funktion. Für $F_2(q,P)$ gilt
$$
p_i=\frac{\partial F_2}{\partial q_i},\qquad Q_i=\frac{\partial F_2}{\partial P_i}.
$$

## Beispiel: Ursprung verschieben
Mit $F_2(q,P)=(q+a)P$ erhält man $p=P$ und $Q=q+a$. Das ist eine kanonische Verschiebung des Ortsursprungs.

## Wozu?
Man sucht oft neue Variablen, in denen möglichst viele Größen konstant sind. Die [[Hamilton-Jacobi-Gleichung]] nutzt eine spezielle kanonische Transformation, die die Dynamik auf konstante neue Impulse reduziert.

**Typischer Fehler:** Annehmen, jede getrennte Umbenennung von $q$ und $p$ sei kanonisch. Ein beliebiger Variablenwechsel erhält die Poisson-Klammern nicht automatisch.
